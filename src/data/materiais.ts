/**
 * MATERIAIS trabalhados pela Marmovar. Descrições gerais e factuais sobre cada pedra/material.
 * Evitar promessas absolutas — características reais variam consoante a variedade e o lote.
 */
export interface Material {
  slug: string;
  nome: string;
  resumo: string;
  aparencia: string;
  caracteristicas: string;
  aplicacoes: string;
  cuidados: string;
}

export const materiais: Material[] = [
  {
    slug: 'granito',
    nome: 'Granito',
    resumo: 'Rocha natural muito resistente, ideal para zonas de uso intenso.',
    aparencia:
      'Pedra de aspeto granulado, com cristais visíveis em tons que vão do cinza e preto ao bege, castanho e avermelhado.',
    caracteristicas:
      'É uma das pedras naturais mais duras e resistentes ao risco e ao calor. Boa estabilidade no uso diário.',
    aplicacoes: 'Bancadas de cozinha, pavimentos e zonas exteriores ou de uso intenso.',
    cuidados:
      'Limpeza com água e detergente neutro. A maioria das variedades beneficia de um tratamento hidrófugo periódico.',
  },
  {
    slug: 'marmore',
    nome: 'Mármore',
    resumo: 'Pedra nobre, de veios marcantes e enorme valor estético.',
    aparencia:
      'Fundo claro (frequentemente branco ou bege) atravessado por veios contrastantes — o caso clássico do Carrara e do Calacatta.',
    caracteristicas:
      'Material de grande beleza e sensação de exclusividade. É mais sensível a ácidos e ao risco do que o granito, pelo que pede uma utilização cuidada.',
    aplicacoes: 'Casas de banho, revestimentos de parede, painéis decorativos e zonas de destaque.',
    cuidados:
      'Evitar produtos ácidos (limão, vinagre) e limpar derrames de imediato. Recomenda-se tratamento selante.',
  },
  {
    slug: 'quartzo',
    nome: 'Quartzo',
    resumo: 'Aglomerado de quartzo, homogéneo e de baixa manutenção.',
    aparencia:
      'Material de fabrico (aglomerado de quartzo) com cor e padrão muito uniformes; existe em tons lisos e em imitações de mármore.',
    caracteristicas:
      'Superfície compacta e pouco porosa, resistente a manchas e fácil de manter. Padrão consistente entre placas.',
    aplicacoes: 'Bancadas de cozinha e casa de banho, onde se procura uniformidade e baixa manutenção.',
    cuidados:
      'Limpeza com água e detergente neutro. Não exige selante. Evitar exposição prolongada a calor extremo.',
  },
  {
    slug: 'ceramico',
    nome: 'Cerâmico',
    resumo: 'Placas cerâmicas de grande formato, versáteis e leves.',
    aparencia:
      'Placas de grês porcelânico de grande formato, com acabamentos que imitam pedra, mármore, cimento ou madeira.',
    caracteristicas:
      'Muito resistente ao risco, ao calor e às manchas, e com espessuras reduzidas que permitem grandes superfícies contínuas.',
    aplicacoes: 'Bancadas, revestimentos de parede e pavimento, interior e zonas húmidas.',
    cuidados: 'Manutenção simples com água e detergente neutro; superfície não porosa.',
  },
  {
    slug: 'quartzito',
    nome: 'Quartzito',
    resumo: 'Pedra natural de grande dureza e padrões espetaculares.',
    aparencia:
      'Pedra natural com movimentos e veios muito expressivos, em tons que vão do branco e cinza a azuis, verdes e pretos com reflexos dourados.',
    caracteristicas:
      'Bastante dura e resistente — combina o impacto visual de um mármore com uma resistência próxima do granito.',
    aplicacoes: 'Bancadas e ilhas de cozinha, painéis e revestimentos de destaque.',
    cuidados:
      'Limpeza com detergente neutro; recomenda-se tratamento hidrófugo periódico consoante a variedade.',
  },
];
