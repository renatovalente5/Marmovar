/** Estrutura de navegação principal. Editar aqui reflete em header e footer. */
export interface ItemNav {
  texto: string;
  href: string;
}

export const navPrincipal: ItemNav[] = [
  { texto: 'Início', href: '/' },
  { texto: 'Serviços', href: '/servicos/' },
  { texto: 'Materiais', href: '/materiais/' },
  { texto: 'Projetos', href: '/projetos/' },
  { texto: 'Sobre', href: '/sobre/' },
  { texto: 'Perguntas frequentes', href: '/faq/' },
  { texto: 'Contactos', href: '/contactos/' },
];

export const navLegal: ItemNav[] = [
  { texto: 'Política de Privacidade', href: '/privacidade/' },
  { texto: 'Termos e Aviso Legal', href: '/termos/' },
  { texto: 'Acessibilidade', href: '/acessibilidade/' },
];
