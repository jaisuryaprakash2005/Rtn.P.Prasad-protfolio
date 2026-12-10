/**
 * POST /api/investor-enquiry
 *
 * Runs as a Cloudflare Pages Function in production (functions/api/investor-enquiry.ts)
 * and inside the Vite dev server locally (vite.config.ts). It uses only Web APIs
 * (Request, Response, fetch, crypto), so the same code runs in both.
 *
 * Nothing is stored here. A valid enquiry is delivered to whichever channels are configured:
 *   · email through Resend        RESEND_API_KEY + IR_NOTIFY_TO (+ IR_NOTIFY_FROM)
 *   · a webhook (CRM, Google Sheets via Apps Script, Zapier, Make…)   IR_WEBHOOK_URL (+ IR_WEBHOOK_SECRET)
 * The visitor is told it succeeded only if at least one channel accepted it.
 * With no channel configured the endpoint answers 503, and the form says so honestly.
 */
import { MIN_FILL_MS, parseEnquiry, type Enquiry, type EnquiryResponse } from '../src/lib/investor/enquiry';

export type EnquiryEnv = {
  RESEND_API_KEY?: string;
  /** Comma-separated recipients, e.g. "investors@i5housing.in, projects@i5housing.in". */
  IR_NOTIFY_TO?: string;
  /** Verified sender in Resend, e.g. "i5 Investor Relations <ir@i5housing.in>". */
  IR_NOTIFY_FROM?: string;
  IR_WEBHOOK_URL?: string;
  /** Sent as the X-Webhook-Secret header so the receiver can reject forged calls. */
  IR_WEBHOOK_SECRET?: string;
  /** Cloudflare Turnstile secret. When set, every submission must carry a valid token. */
  TURNSTILE_SECRET_KEY?: string;
  /** Comma-separated origins allowed to post, e.g. "https://i5groups.com". The site's own origin is always allowed. */
  IR_ALLOWED_ORIGINS?: string;
};

export type Delivery = { name: string; send: (enquiry: Enquiry, reference: string, meta: Meta) => Promise<void> };
type Meta = { receivedAt: string; country: string | null; userAgent: string | null };

const MAX_BODY = 16 * 1024;

const json = (status: number, body: EnquiryResponse) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });

const fail = (status: number, code: Extract<EnquiryResponse, { ok: false }>['code'], message: string, extra: Partial<Extract<EnquiryResponse, { ok: false }>> = {}) =>
  json(status, { ok: false, code, message, ...extra });

function makeReference() {
  const d = new Date();
  const ymd = `${String(d.getUTCFullYear()).slice(2)}${String(d.getUTCMonth() + 1).padStart(2, '0')}${String(d.getUTCDate()).padStart(2, '0')}`;
  const rand = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `IR-${ymd}-${rand}`;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function rows(e: Enquiry, reference: string, meta: Meta): [string, string][] {
  return [
    ['Reference', reference],
    ['Received', meta.receivedAt],
    ['Name', e.fullName],
    ['Email', e.email],
    ['Phone', e.phone],
    ['Category', e.categoryLabel],
    ['Country of residence', e.country || '—'],
    ['Areas of interest', e.interests.map((i) => i.label).join(', ') || '—'],
    ['Indicative budget', e.budget?.label ?? '—'],
    ['Message', e.message || '—'],
    ['Consent to contact', 'Yes'],
  ];
}

export function resendDelivery(env: EnquiryEnv): Delivery | null {
  if (!env.RESEND_API_KEY || !env.IR_NOTIFY_TO) return null;
  const to = env.IR_NOTIFY_TO.split(',').map((s) => s.trim()).filter(Boolean);
  return {
    name: 'email',
    async send(e, reference, meta) {
      const table = rows(e, reference, meta)
        .map(([k, v]) => `<tr><th align="left" style="padding:6px 12px;background:#F3EDE4;font:600 13px sans-serif;vertical-align:top">${esc(k)}</th><td style="padding:6px 12px;font:14px sans-serif;white-space:pre-wrap">${esc(v)}</td></tr>`)
        .join('');
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.IR_NOTIFY_FROM || 'i5 Investor Relations <onboarding@resend.dev>',
          to,
          reply_to: e.email,
          subject: `Investor enquiry · ${e.categoryLabel} · ${e.fullName} (${reference})`,
          html: `<div style="font-family:sans-serif"><h2 style="color:#A6192E;margin:0 0 12px">New investor enquiry</h2><table cellspacing="0" style="border-collapse:collapse;border:1px solid #e5dccf">${table}</table></div>`,
          text: rows(e, reference, meta).map(([k, v]) => `${k}: ${v}`).join('\n'),
        }),
      });
      if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    },
  };
}

export function webhookDelivery(env: EnquiryEnv): Delivery | null {
  if (!env.IR_WEBHOOK_URL) return null;
  return {
    name: 'webhook',
    async send(e, reference, meta) {
      const res = await fetch(env.IR_WEBHOOK_URL!, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(env.IR_WEBHOOK_SECRET ? { 'X-Webhook-Secret': env.IR_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify({ type: 'investor_enquiry', reference, ...meta, enquiry: e }),
      });
      if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
    },
  };
}

async function verifyTurnstile(secret: string, token: string | undefined, ip: string | null) {
  if (!token) return false;
  const form = new FormData();
  form.append('secret', secret);
  form.append('response', token);
  if (ip) form.append('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}

function originAllowed(request: Request, env: EnquiryEnv) {
  const origin = request.headers.get('Origin');
  if (!origin) return true; // same-origin navigations from some browsers omit it; JSON + CORS rules still apply
  const own = new URL(request.url).origin;
  const allowed = new Set([own, ...(env.IR_ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean)]);
  return allowed.has(origin);
}

export async function handleInvestorEnquiry(request: Request, env: EnquiryEnv, extra: Delivery[] = []): Promise<Response> {
  if (request.method !== 'POST') return fail(405, 'bad_request', 'Use POST to send an enquiry.');
  if (!originAllowed(request, env)) return fail(403, 'bad_request', 'This form can only be sent from the i5 website.');
  if (!(request.headers.get('Content-Type') ?? '').includes('application/json')) return fail(415, 'bad_request', 'The enquiry must be sent as JSON.');

  const text = await request.text();
  if (text.length > MAX_BODY) return fail(413, 'bad_request', 'The enquiry is too large. Please shorten your message.');
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(text);
  } catch {
    return fail(400, 'bad_request', 'The enquiry could not be read. Please try again.');
  }

  // spam checks: hidden honeypot field and a minimum time to fill the form
  if (typeof body.website === 'string' && body.website.trim() !== '') return fail(400, 'spam', 'Your enquiry could not be verified. Please try again, or contact us by phone or email.');
  const elapsed = Number(body.elapsedMs);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return fail(400, 'spam', 'That was quicker than we expected. Please review your details and send again.');

  const ip = request.headers.get('CF-Connecting-IP');
  if (env.TURNSTILE_SECRET_KEY && !(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, typeof body.turnstileToken === 'string' ? body.turnstileToken : undefined, ip))) {
    return fail(400, 'verification', 'The security check did not pass. Please complete it again and resend.');
  }

  const parsed = parseEnquiry(body);
  if (!parsed.ok) return fail(422, 'invalid', 'Some details need another look.', { fieldErrors: parsed.errors });

  const deliveries = [resendDelivery(env), webhookDelivery(env), ...extra].filter((d): d is Delivery => d !== null);
  if (!deliveries.length) {
    return fail(503, 'not_configured', 'Online enquiries are not switched on yet. Please call or email our team directly.');
  }

  const reference = makeReference();
  const meta: Meta = { receivedAt: new Date().toISOString(), country: request.headers.get('CF-IPCountry'), userAgent: request.headers.get('User-Agent') };
  const results = await Promise.allSettled(deliveries.map((d) => d.send(parsed.enquiry, reference, meta)));
  results.forEach((r, i) => r.status === 'rejected' && console.error(`[investor-enquiry] ${deliveries[i].name} delivery failed:`, r.reason));
  if (!results.some((r) => r.status === 'fulfilled')) {
    return fail(502, 'delivery_failed', 'We could not deliver your enquiry just now. Please try again in a moment, or call or email our team.');
  }
  return json(200, { ok: true, reference });
}
