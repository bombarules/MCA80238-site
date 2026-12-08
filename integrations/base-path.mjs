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

export default function basePath() {
  let base = '/';
  return {
    name: 'base-path',
    hooks: {
      'astro:config:done': ({ config }) => { base = config.base.replace(/\/$/, ''); },
      'astro:build:done': async ({ dir }) => {
        if (!base) return;
        const root = fileURLToPath(dir);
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
