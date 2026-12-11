/**
 * Cloudflare Worker entry (see wrangler.jsonc).
 * The site itself is served as static assets from dist/. Only /api/* reaches this code:
 * POST /api/investor-enquiry runs the same handler as the dev server and the Pages Function.
 * Delivery settings (RESEND_API_KEY, IR_NOTIFY_TO, …) are set in Cloudflare →
 * Workers & Pages → (worker) → Settings → Variables and secrets. See .env.example.
 */
import { handleInvestorEnquiry, type EnquiryEnv } from '../server/investorEnquiry';

type Env = EnquiryEnv & { ASSETS: { fetch(request: Request): Promise<Response> } };

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/investor-enquiry' || pathname === '/api/investor-enquiry/') {
      if (request.method !== 'POST') return json(405, { ok: false, code: 'bad_request', message: 'Use POST to send an enquiry.' }, { Allow: 'POST' });
      return handleInvestorEnquiry(request, env);
    }
    if (pathname.startsWith('/api/')) return json(404, { ok: false, code: 'bad_request', message: 'Not found.' });
    return env.ASSETS.fetch(request);
  },
};
