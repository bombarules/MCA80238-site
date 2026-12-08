// When the site is served from a sub-folder (e.g. bombarules.github.io/MCA80238-site/),
// rewrite every root-relative link and image ("/parks") in the built HTML to include that folder.
// With BASE_PATH="/" (the real domain) this does nothing.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

// Static pages in public/ (The Cube booking app) get the exact same header as the rest of the site:
// copy it from the built Cube page into their <!-- SITE-HEADER --> placeholder.
async function injectSiteHeader(root) {
  const src = await readFile(join(root, 'facilities/the-cube/index.html'), 'utf8');
  const start = src.indexOf('<div class="utility">');
  const end = src.indexOf('</header>', src.indexOf('<header class="site-header">')) + '</header>'.length;
  if (start < 0 || end < start) throw new Error('site header not found in facilities/the-cube');
  const header = src.slice(start, end);
  const marker = /<!-- SITE-HEADER[^>]*-->[\s\S]*?<!-- \/SITE-HEADER -->/;
  for await (const f of htmlFiles(root)) {
    const html = await readFile(f, 'utf8');
    if (marker.test(html)) await writeFile(f, html.replace(marker, `<!-- SITE-HEADER -->${header}<!-- /SITE-HEADER -->`));
  }
}

export default function basePath() {
  let base = '/';
  return {
    name: 'base-path',
    hooks: {
      'astro:config:done': ({ config }) => { base = config.base.replace(/\/$/, ''); },
      'astro:build:done': async ({ dir }) => {
        const root = fileURLToPath(dir);
        await injectSiteHeader(root);
        if (!base) return;
        const re = new RegExp(`(\\s(?:href|src|action)=["'])/(?!/)(?!${base.slice(1)}(?:/|["']))`, 'g');
        for await (const f of htmlFiles(root)) {
          const html = await readFile(f, 'utf8');
          const out = html.replace(re, `$1${base}/`).replace(/url\('\/(?!\/)/g, `url('${base}/`);
          if (out !== html) await writeFile(f, out);
        }
      },
    },
  };
}
