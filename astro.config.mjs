import { defineConfig } from 'astro/config';
import basePath from './integrations/base-path.mjs';

// Where the site is served. Defaults to the real domain.
// The GitHub Pages workflow sets SITE_URL and BASE_PATH for the github.io preview.
// When www.mca80238.com moves over: set the repo variables to SITE_URL=https://www.mca80238.com and BASE_PATH=/
const SITE_URL = process.env.SITE_URL || 'https://www.mca80238.com';
const BASE_PATH = process.env.BASE_PATH || '/';

// Every URL from the current Squarespace site is kept as-is.
export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [basePath()],
});
