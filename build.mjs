// Static site builder: renders every page in src/pages to dist/<path>/index.html,
// copies assets, self-hosted fonts and the SheetJS reader. No framework needed.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderPage } from './src/layout.mjs';
import { pages } from './src/pages/index.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');

async function copyDir(src, dest, filter = () => true) {
  await fs.mkdir(dest, { recursive: true });
  for (const entry of await fs.readdir(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) await copyDir(s, d, filter);
    else if (filter(entry.name)) await fs.copyFile(s, d);
  }
}

async function copyFont(pkg, family, outName) {
  const base = path.join(root, 'node_modules', '@fontsource-variable', pkg);
  let css = await fs.readFile(path.join(base, 'wght.css'), 'utf8');
  css = css.replaceAll(`'${family} Variable'`, `'${family}'`);
  const outDir = path.join(dist, 'assets', 'fonts', outName);
  await copyDir(path.join(base, 'files'), path.join(outDir, 'files'), (n) => n.endsWith('-wght-normal.woff2'));
  await fs.writeFile(path.join(outDir, 'font.css'), css);
}

await fs.rm(dist, { recursive: true, force: true });
await fs.mkdir(dist, { recursive: true });
await copyDir(path.join(root, 'src', 'assets'), path.join(dist, 'assets'));
await copyFont('inter', 'Inter', 'inter');
await copyFont('inter-tight', 'Inter Tight', 'inter-tight');
await fs.mkdir(path.join(dist, 'assets', 'vendor'), { recursive: true });
await fs.copyFile(path.join(root, 'node_modules', 'xlsx', 'dist', 'xlsx.full.min.js'), path.join(dist, 'assets', 'vendor', 'xlsx.full.min.js'));
for (const f of ['pdf.min.mjs', 'pdf.worker.min.mjs']) {
  await fs.copyFile(path.join(root, 'node_modules', 'pdfjs-dist', 'build', f), path.join(dist, 'assets', 'vendor', f));
}

for (const page of pages) {
  const depth = page.path === '' ? 0 : page.path.split('/').length;
  const prefix = depth === 0 ? './' : '../'.repeat(depth);
  const html = renderPage(page, prefix);
  const outDir = path.join(dist, page.path);
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, 'index.html'), html);
  console.log('built /' + page.path);
}
await fs.writeFile(path.join(dist, '.nojekyll'), '');
console.log('done');
