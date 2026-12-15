// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site publicado num Worker da Cloudflare só de ficheiros (marmovar-site), na raiz, desde 14 dez 2026.
// O endereço vem da variável SITE_URL (no CI, a variável do repositório; não se escreve aqui, o repositório é
// público). Se for atribuído um domínio próprio, basta pôr o domínio em SITE_URL (ver README).
const SITE = (process.env.SITE_URL || 'http://localhost:4321').replace(/\/$/, '');

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  image: {
    // Serviço sharp (incluído) — gera AVIF/WebP responsivos a partir de src/assets.
    responsiveStyles: true,
  },
});
