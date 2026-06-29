/**
 * Helpers de URL cientes da `base` do site (necessário no GitHub Pages, base = /Marmovar).
 * Use sempre `href('/servicos/')` em vez de escrever caminhos absolutos à mão.
 */
const BASE = import.meta.env.BASE_URL; // ex.: "/Marmovar/"

/** Constrói um caminho interno respeitando a base. Aceita "/servicos/" ou "servicos/". */
export function href(path = '/'): string {
  const base = BASE.endsWith('/') ? BASE.slice(0, -1) : BASE;
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (clean === '/') return `${base}/`;
  return `${base}${clean}`;
}

/** URL absoluta (para canonical, OG, sitemap, schema). */
export function absoluteUrl(path = '/'): string {
  const site = import.meta.env.SITE ?? 'https://renatovalente5.github.io';
  return new URL(href(path), site).toString();
}
