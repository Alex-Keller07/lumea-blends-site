import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Endereço oficial do site. Quando houver domínio próprio (ex.: lumeablends.com.br),
  // trocar aqui e no public/robots.txt.
  site: 'https://lumeablends.vercel.app',
  integrations: [sitemap()],
});
