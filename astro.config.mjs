import { defineConfig } from 'astro/config';

// Every URL from the current Squarespace site is kept as-is.
// trailingSlash 'ignore' means /parks and /parks/ both work, like today.
export default defineConfig({
  site: 'https://www.mca80238.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
