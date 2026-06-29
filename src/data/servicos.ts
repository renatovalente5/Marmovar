/**
 * SERVIÇOS — apenas os que estão evidenciados pela atividade real e pelas fotografias.
 * Não adicionar serviços que a empresa não execute (ex.: fachadas, escadas) sem confirmação.
 * `icone` corresponde a um ícone definido em src/components/Icone.astro.
 */
export interface Servico {
  slug: string;
  titulo: string;
  resumo: string;
  descricao: string;
  aplicacoes: string[];
  icone: 'bancada' | 'banho' | 'parede' | 'pavimento' | 'medida';
}

export const servicos: Servico[] = [
  {
    slug: 'bancadas-de-cozinha',
    titulo: 'Bancadas e ilhas de cozinha',
    resumo:
      'Bancadas, ilhas e penínsulas em pedra natural e compactos, com acabamentos à medida e juntas trabalhadas ao detalhe.',
    descricao:
      'Concebemos e aplicamos bancadas e ilhas de cozinha em granito, mármore, quartzo, quartzito e cerâmico. Tratamos o levantamento de medidas, o recorte para lava-loiças e placas, as arestas (incluindo o efeito de aresta contínua em “cascata”) e o assentamento, procurando o melhor aproveitamento do veio da pedra.',
    aplicacoes: ['Bancadas de cozinha', 'Ilhas e penínsulas', 'Aresta em “cascata”', 'Recortes para lava-loiças e placas'],
    icone: 'bancada',
  },
  {
    slug: 'casas-de-banho',
    titulo: 'Casas de banho',
    resumo:
      'Bancadas, lavatórios, bases de duche e revestimentos completos de paredes e pavimento em pedra natural.',
    descricao:
      'Damos forma a casas de banho em pedra, desde a bancada e o lavatório até ao revestimento integral de paredes e pavimento em placas de grande formato. Trabalhamos com mármore, quartzito e materiais cerâmicos, com atenção ao alinhamento dos veios e à estanquidade das zonas húmidas.',
    aplicacoes: ['Bancadas e lavatórios', 'Revestimento de paredes', 'Bases de duche', 'Pavimentos'],
    icone: 'banho',
  },
  {
    slug: 'revestimentos-de-paredes',
    titulo: 'Revestimentos de paredes',
    resumo:
      'Revestimento de paredes interiores em pedra e placas de grande formato, com juntas mínimas e veios contínuos.',
    descricao:
      'Aplicamos revestimentos de parede em pedra natural e placas de grande formato, em zonas de destaque como painéis, frentes de cozinha e paredes de casa de banho. O nosso foco é a continuidade do veio entre placas e o rigor das juntas, para um resultado contínuo e elegante.',
    aplicacoes: ['Painéis decorativos', 'Frentes de cozinha (“backsplash”)', 'Paredes de casa de banho', 'Placas de grande formato'],
    icone: 'parede',
  },
  {
    slug: 'pavimentos',
    titulo: 'Pavimentos',
    resumo:
      'Revestimento de pavimentos em pedra natural e cerâmico, com preparação de base e assentamento cuidado.',
    descricao:
      'O revestimento de pavimentos é a nossa atividade de base. Aplicamos pedra natural e materiais cerâmicos em pavimentos interiores, com preparação da base, definição de paginação e assentamento rigoroso, garantindo planeza e continuidade.',
    aplicacoes: ['Pavimentos interiores', 'Pedra natural e cerâmico', 'Definição de paginação', 'Preparação de base'],
    icone: 'pavimento',
  },
  {
    slug: 'solucoes-a-medida',
    titulo: 'Soluções à medida',
    resumo:
      'Peças e aplicações personalizadas em pedra — soleiras, peitoris, tampos e elementos sob medida.',
    descricao:
      'Para além das aplicações mais comuns, executamos peças à medida em pedra natural, como soleiras, peitoris, tampos de móvel e outros elementos personalizados. Cada peça é dimensionada a partir do levantamento no local e do material escolhido pelo cliente.',
    aplicacoes: ['Soleiras e peitoris', 'Tampos de móvel', 'Peças personalizadas', 'Acabamentos especiais'],
    icone: 'medida',
  },
];
