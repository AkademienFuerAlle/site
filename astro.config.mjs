import { defineConfig } from 'astro/config';

const pages = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;

export default defineConfig({
  output: 'static',
  site: pages?.origin,
  base: pages?.pathname ?? '/',
  devToolbar: { enabled: false },
});
