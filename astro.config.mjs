// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const base = (process.env.PUBLIC_BASE_PATH || '/tiny-prompt').replace(/\/?$/, '/');
const siteUrl = process.env.PUBLIC_SITE_URL || 'https://s1kopath.github.io/tiny-prompt/';

export default defineConfig({
  site: siteUrl,
  base,
  output: 'static',
  trailingSlash: 'always',
  env: {
    schema: {
      PUBLIC_GITHUB_URL: envField.string({ context: 'client', access: 'public', default: 'https://github.com/s1kopath/tiny-prompt' }),
      PUBLIC_SITE_URL: envField.string({ context: 'client', access: 'public', default: siteUrl }),
    }
  },
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/404/') })],
});
