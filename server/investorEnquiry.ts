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
 * One enquiry per email address: Resend refuses a second email for the same address within
 * 24 hours (an idempotency key), and the form remembers addresses it has sent from.
 * A failed send is not remembered, so the visitor can simply try again.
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

/** Thrown by a channel that has already delivered an enquiry from this email address. */
export class DuplicateEnquiry extends Error {}

/** A stable key per email address, so the same address cannot trigger a second email. */
async function emailKey(email: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email.trim().toLowerCase()));
  return `investor-enquiry/${[...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

export type Delivery = { name: string; send: (enquiry: Enquiry, reference: string, meta: Meta) => Promise<void> };
export type Meta = { receivedAt: string; country: string | null; userAgent: string | null };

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

/** "11 Dec 2026, 4:05 pm IST": the time the team reads, not a UTC timestamp. */
function istTime(iso: string) {
  try {
    return `${new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(iso))} IST`;
  } catch {
    return iso;
  }
}

type Section = { title: string; rows: [label: string, value: string, href?: string][] };

/** The enquiry grouped the way the team works through it: who, what they want, what they said. */
function sections(e: Enquiry, reference: string, meta: Meta): Section[] {
  const tel = e.phone.replace(/\s+/g, '');
  return [
    {
      title: 'Investor details',
      rows: [
        ['Full name', e.fullName],
        ['Email', e.email, `mailto:${e.email}`],
        ['Phone', e.phone, `tel:${tel}`],
        ['Country of residence', e.country || 'Not given'],
      ],
    },
    {
      title: 'Investment interest',
      rows: [
        ['Investor category', e.categoryLabel],
        ['Areas of interest', e.interests.map((i) => i.label).join(', ') || 'Not given'],
        ['Indicative budget', e.budget?.label ?? 'Not given'],
      ],
    },
    { title: 'Message', rows: [['Message', e.message || 'No message was written.']] },
    {
      title: 'Submission',
      rows: [
        ['Reference', reference],
        ['Received', istTime(meta.receivedAt)],
        ['Consent to be contacted', 'Yes'],
        ...(meta.country ? ([['Sent from (country code)', meta.country]] as [string, string][]) : []),
      ],
    },
  ];
}

/** Builds the notification email: subject, a structured HTML layout and a plain-text copy. */
export function buildEnquiryEmail(e: Enquiry, reference: string, meta: Meta) {
  const list = sections(e, reference, meta);
  const tel = e.phone.replace(/\s+/g, '');
  const wa = `https://wa.me/${tel.replace(/^\+/, '')}`;
  const cell = 'padding:10px 16px;border-top:1px solid #efe6dc;font:14px/1.5 Arial,Helvetica,sans-serif;color:#2b211d;vertical-align:top';
  const block = (sec: Section) => {
    if (sec.title === 'Message') {
      return `<tr><td style="padding:22px 24px 0"><div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#9c7260;margin-bottom:8px">Message</div><div style="background:#fbf8f4;border-left:3px solid #c9a08c;border-radius:6px;padding:14px 16px;font:14px/1.6 Arial,Helvetica,sans-serif;color:#2b211d;white-space:pre-wrap">${esc(sec.rows[0][1])}</div></td></tr>`;
    }
    const body = sec.rows
      .map(([k, v, href]) => `<tr><td width="38%" style="${cell};color:#7a6a62;font-weight:600">${esc(k)}</td><td style="${cell}">${href ? `<a href="${esc(href)}" style="color:#8c6452;text-decoration:none;font-weight:600">${esc(v)}</a>` : esc(v)}</td></tr>`)
      .join('');
    return `<tr><td style="padding:22px 24px 0"><div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#9c7260;margin-bottom:8px">${esc(sec.title)}</div><table width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #efe6dc;border-radius:8px">${body}</table></td></tr>`;
  };
  const button = (href: string, label: string, bg: string) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:10px 18px;border-radius:999px;background:${bg};color:#ffffff;font:600 13px Arial,sans-serif;text-decoration:none">${esc(label)}</a>`;

  const html = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#f5efe8">
<table width="100%" cellspacing="0" cellpadding="0" style="background:#f5efe8;padding:24px 12px"><tr><td align="center">
<table width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #ecdfd7">
<tr><td style="background:#51413b;padding:22px 24px">
<div style="font:700 11px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;color:#e6c7b5">i5 Groups · Investor Relations</div>
<div style="font:700 22px Arial,sans-serif;color:#ffffff;margin-top:6px">New investor enquiry</div>
<div style="font:13px Arial,sans-serif;color:#e6d8cf;margin-top:6px">${esc(e.fullName)} · ${esc(e.categoryLabel)} · ${esc(istTime(meta.receivedAt))}</div>
</td></tr>
<tr><td style="padding:18px 24px 0">${button(`mailto:${e.email}?subject=${encodeURIComponent(`Your i5 Groups enquiry (${reference})`)}`, 'Reply by email', '#8c6452')}${button(`tel:${tel}`, 'Call', '#51413b')}${button(wa, 'WhatsApp', '#25d366')}</td></tr>
${list.map(block).join('\n')}
<tr><td style="padding:22px 24px 24px;font:12px/1.5 Arial,sans-serif;color:#9a8b83">Sent from the Investor Relations form on the i5 Groups website. Replying to this email answers the investor directly.</td></tr>
</table></td></tr></table></body></html>`;

  const text = [
    'NEW INVESTOR ENQUIRY',
    '',
    ...list.flatMap((sec) => [`== ${sec.title.toUpperCase()} ==`, ...sec.rows.map(([k, v]) => (sec.title === 'Message' ? v : `${k}: ${v}`)), '']),
    'Reply to this email to answer the investor directly.',
  ].join('\n');

  return { subject: `New investor enquiry: ${e.fullName} · ${e.categoryLabel} (${reference})`, html, text };
}

export function resendDelivery(env: EnquiryEnv): Delivery | null {
  if (!env.RESEND_API_KEY || !env.IR_NOTIFY_TO) return null;
  const to = env.IR_NOTIFY_TO.split(',').map((s) => s.trim()).filter(Boolean);
  return {
    name: 'email',
    async send(e, reference, meta) {
      const { subject, html, text } = buildEnquiryEmail(e, reference, meta);
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': await emailKey(e.email) },
        body: JSON.stringify({
          from: env.IR_NOTIFY_FROM || 'i5 Investor Relations <onboarding@resend.dev>',
          to,
          reply_to: e.email,
          subject,
          html,
          text,
        }),
      });
      // 409: this address already sent an enquiry within Resend's 24-hour idempotency window
      if (res.status === 409) throw new DuplicateEnquiry('already sent');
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
  if (!results.some((r) => r.status === 'fulfilled') && results.some((r) => r.status === 'rejected' && r.reason instanceof DuplicateEnquiry)) {
    return fail(409, 'duplicate', 'We have already received an enquiry from this email address. Our Investor Relations team will be in touch with you soon.');
  }
  results.forEach((r, i) => r.status === 'rejected' && console.error(`[investor-enquiry] ${deliveries[i].name} delivery failed:`, r.reason));
  if (!results.some((r) => r.status === 'fulfilled')) {
    return fail(502, 'delivery_failed', 'We could not deliver your enquiry just now. Please try again in a moment, or call or email our team.');
  }
  return json(200, { ok: true, reference });
}
