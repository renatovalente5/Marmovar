/**
 * Dados estruturados Schema.org. Usa APENAS dados confirmados.
 * Telefone/e-mail só entram quando empresa.contactosConfirmados === true
 * (para não publicar contactos provisórios em dados estruturados).
 */
import { empresa } from '../data/empresa';
import { absoluteUrl } from './url';

export function negocioSchema() {
  const m = empresa.morada;
  const base: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
    '@id': absoluteUrl('/') + '#marmovar',
    name: empresa.nomeComercial,
    legalName: empresa.nomeLegal,
    description:
      'Aplicação e colocação de pedra natural — granito, mármore, quartzo, cerâmico e quartzito. Bancadas, casas de banho, revestimentos e pavimentos.',
    url: absoluteUrl('/'),
    image: absoluteUrl('/og.jpg'),
    vatID: `PT${empresa.nipc}`,
    taxID: empresa.nipc,
    address: {
      '@type': 'PostalAddress',
      streetAddress: m.rua,
      postalCode: m.codigoPostal,
      addressLocality: m.localidade,
      addressRegion: m.distrito,
      addressCountry: 'PT',
    },
    areaServed: { '@type': 'AdministrativeArea', name: `${m.concelho}, ${m.distrito}` },
    knowsLanguage: 'pt-PT',
  };

  const sameAs = Object.values(empresa.social).filter(Boolean) as string[];
  if (sameAs.length) base.sameAs = sameAs;

  if (empresa.contactosConfirmados) {
    base.telephone = empresa.telefone;
    base.email = empresa.email;
  }
  return base;
}

export function paginaSchema(nome: string, path: string, descricao: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: nome,
    description: descricao,
    url: absoluteUrl(path),
    inLanguage: 'pt-PT',
    isPartOf: { '@type': 'WebSite', name: empresa.nomeComercial, url: absoluteUrl('/') },
  };
}

export function breadcrumbSchema(itens: { nome: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.nome,
      item: absoluteUrl(it.path),
    })),
  };
}

export function faqSchema(faq: { pergunta: string; resposta: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.pergunta,
      acceptedAnswer: { '@type': 'Answer', text: f.resposta },
    })),
  };
}
