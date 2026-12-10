// QA: requests every external URL used by the site's data and reports anything that is not 2xx/3xx.
import { readFileSync } from 'node:fs';
import { loadData } from './load-data.mjs';

const data = await loadData();
const text = JSON.stringify(data) + readFileSync('index.html', 'utf8');
// The site's own URL is skipped: it only resolves after deployment.
const self = new URL(data.company.site.url).host;
const urls = [...new Set(text.match(/https?:\/\/[^\s"'`<>)\\]+/g) || [])].filter(
  (u) => !/schema\.org|sitemaps\.org|fonts\.(googleapis|gstatic)|w3\.org/.test(u) && !u.includes(self),
);
// Record ids (award, division, project) are not video ids even when they are 11 characters long.
const recordIds = new Set([
  ...data.awards.awards.map((a) => a.id),
  ...data.divisions.divisions.map((d) => d.id),
  ...[...data.projects.projects].map((p) => p.slug),
]);
const ytIds = [...new Set([...text.matchAll(/"(?:id|video|messageVideo)":"([\w-]{11})"/g)].map((m) => m[1]))].filter((id) => !recordIds.has(id));
urls.push(...ytIds.map((id) => `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}`));

const bad = [];
let i = 0;
async function worker() {
  while (i < urls.length) {
    const u = urls[i++];
    try {
      const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (link check)' }, signal: AbortSignal.timeout(20000) });
      if (r.status >= 400) bad.push(`${r.status}  ${u}`);
      r.body?.cancel();
    } catch (e) {
      bad.push(`ERR  ${u}  (${e.cause?.code || e.message})`);
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`Checked ${urls.length} URLs (${ytIds.length} YouTube videos via oEmbed).`);
if (bad.length) {
  console.log(`\n${bad.length} problem(s):\n` + bad.join('\n'));
  process.exitCode = 1;
} else console.log('All links OK.');
