// Bundles src/data/*.ts with esbuild (shipped with Vite) so Node scripts can read the same data the site uses.
import { build } from 'esbuild';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function loadData(root = process.cwd()) {
  const dir = mkdtempSync(join(tmpdir(), 'i5-data-'));
  const entry = join(dir, 'entry.ts');
  const files = ['company', 'divisions', 'projects', 'awards', 'testimonials', 'media', 'leadership', 'investors'];
  writeFileSync(entry, files.map((f) => `export * as ${f} from ${JSON.stringify(resolve(root, 'src/data', f + '.ts').replace(/\\/g, '/'))};`).join('\n'));
  const out = join(dir, 'data.mjs');
  await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent', define: { 'import.meta.env': '{}' } });
  const mod = await import(pathToFileURL(out).href);
  rmSync(dir, { recursive: true, force: true });
  return mod;
}
