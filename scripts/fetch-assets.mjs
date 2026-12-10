// Downloads every official photo the site uses into public/assets/ so it can be self-hosted.
// Run only after the company confirms usage rights. Then build with VITE_SELF_HOST_ASSETS=true.
//   node scripts/fetch-assets.mjs --dry   (list only)
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { loadData } from './load-data.mjs';

const dry = process.argv.includes('--dry');
const data = await loadData();
const text = JSON.stringify(data);
const re = /https:\/\/(www\.i5housing\.com|i5builders\.in)(\/(?:images|svg|assets)\/[^"\\]+\.(?:jpe?g|png|webp|avif|svg))/g;
const items = [...new Set([...text.matchAll(re)].map((m) => m[0]))].filter((u) => !u.includes('/brochure/'));
console.log(`${items.length} files`);
for (const url of items) {
  const u = new URL(url);
  const local = join('public', 'assets', u.hostname.includes('builders') ? 'i5builders' : 'i5housing', u.pathname);
  if (dry) {
    console.log(`${url} -> ${local}`);
    continue;
  }
  if (existsSync(local)) continue;
  const r = await fetch(url);
  if (!r.ok) {
    console.warn(`skip ${r.status} ${url}`);
    continue;
  }
  mkdirSync(dirname(local), { recursive: true });
  writeFileSync(local, Buffer.from(await r.arrayBuffer()));
  console.log(`saved ${local}`);
}
