import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zwosocial.com',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
});
