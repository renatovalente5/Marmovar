// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Site publicado em GitHub Pages: https://renatovalente5.github.io/Marmovar/
// Se for atribuído um domínio próprio, alterar `site` e remover `base` (ver README).
const SITE = 'https://renatovalente5.github.io';
const BASE = '/Marmovar';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  image: {
    // Serviço sharp (incluído) — gera AVIF/WebP responsivos a partir de src/assets.
    responsiveStyles: true,
  },
});
