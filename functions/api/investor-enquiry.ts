/**
 * Cloudflare Pages Function: POST /api/investor-enquiry
 * Configure delivery in Cloudflare → Pages → Settings → Variables and Secrets (see .env.example).
 */
import { handleInvestorEnquiry, type EnquiryEnv } from '../../server/investorEnquiry';

type Context = { request: Request; env: EnquiryEnv };

export const onRequestPost = (ctx: Context) => handleInvestorEnquiry(ctx.request, ctx.env);

export const onRequest = () =>
  new Response(JSON.stringify({ ok: false, code: 'bad_request', message: 'Use POST to send an enquiry.' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json; charset=utf-8', Allow: 'POST' },
  });
