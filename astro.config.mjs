import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 独自ドメインで公開するときは SITE_URL と BASE_PATH を上書きする
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kwaka1208.github.io',
  base: process.env.BASE_PATH ?? '/DojoMeeting',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
