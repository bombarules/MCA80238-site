// Confirms every URL from the old Squarespace menu, sitemap pages and facilities exists in the build.
// Run after `npm run build`:  npm run check-urls
import { existsSync, readFileSync } from 'node:fs';
const urls = readFileSync(new URL('./old-urls.txt', import.meta.url), 'utf8').split('\n').map((s) => s.trim()).filter((s) => s && !s.startsWith('#'));
const redirects = readFileSync(new URL('../public/_redirects', import.meta.url), 'utf8');
let missing = 0;
for (const u of urls) {
  const p = u === '/' ? 'dist/index.html' : `dist${u}/index.html`;
  if (existsSync(p)) continue;
  const prefix = u.split('/').slice(0, 2).join('/');
  const redirected = redirects.split('\n').some((l) => l.startsWith(u + ' ') || l.startsWith(prefix + '/* '));
  if (redirected) { console.log(`redirect  ${u}`); continue; }
  console.log(`MISSING   ${u}`); missing++;
}
console.log(`\n${urls.length} old URLs checked, ${missing} missing.`);
process.exit(missing ? 1 : 0);
