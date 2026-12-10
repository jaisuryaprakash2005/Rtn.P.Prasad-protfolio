import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleInvestorEnquiry, type Delivery, type EnquiryEnv } from './server/investorEnquiry';

/**
 * Serves POST /api/investor-enquiry during `npm run dev`, with the same handler the
 * Cloudflare Pages Function uses. Delivery settings come from .env.local (see .env.example).
 * IR_DEV_LOG=true adds a local-only channel that prints each enquiry in this terminal,
 * so the form can be tested end to end without email or webhook credentials.
 */
function investorApiDev(env: Record<string, string>): Plugin {
  const devLog: Delivery = {
    name: 'dev-log',
    async send(enquiry, reference) {
      console.log(`\n[investor-enquiry] ${reference}\n${JSON.stringify(enquiry, null, 2)}\n`);
    },
  };
  return {
    name: 'i5-investor-api-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/investor-enquiry', async (req, res) => {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
        const url = `http://${req.headers.host ?? 'localhost'}/api/investor-enquiry`;
        const request = new Request(url, { method: req.method, headers, body: req.method === 'POST' ? Buffer.concat(chunks) : undefined });
        const response = await handleInvestorEnquiry(request, env as EnquiryEnv, env.IR_DEV_LOG === 'true' ? [devLog] : []);
        res.statusCode = response.status;
        response.headers.forEach((v, k) => res.setHeader(k, v));
        res.end(await response.text());
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env } as Record<string, string>;
  return {
    plugins: [react(), tailwindcss(), investorApiDev(env)],
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: { motion: ['framer-motion'], react: ['react', 'react-dom'] },
        },
      },
    },
  };
});
