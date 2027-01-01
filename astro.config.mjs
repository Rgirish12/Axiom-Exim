import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const siteUrl = process.env.SITE_URL;

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [
    ...(siteUrl
      ? [
          sitemap({
            i18n: {
              defaultLocale: 'en',
              locales: {
                en: 'en',
                mr: 'mr',
              },
            },
          }),
        ]
      : []),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'mr'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
