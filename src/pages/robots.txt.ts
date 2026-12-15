import type { APIRoute } from 'astro';

// O robots.txt sai com o endereço do site (SITE_URL), para não o escrever no repositório (que é público).
export const GET: APIRoute = ({ site }) => {
  const origem = (site ?? new URL('http://localhost:4321')).toString().replace(/\/$/, '');
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origem}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
