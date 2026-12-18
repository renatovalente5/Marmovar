/**
 * DADOS DA EMPRESA — fonte única de verdade.
 * Edite este ficheiro para atualizar contactos, morada, redes sociais, etc.
 * Todo o site lê a partir daqui.
 *
 * ⚠️ PLACEHOLDERS A CONFIRMAR PELO CLIENTE (procure por "TODO(cliente)"):
 *   - telefone, telemóvel/WhatsApp, e-mail, horário
 *   - capital social (valor exato), conservatória e nº de matrícula
 *   - área geográfica exata de atuação
 * Os valores abaixo marcados são EXEMPLOS para o layout ficar completo.
 * Substitua-os pelos reais ANTES de publicar/divulgar o site.
 */

export interface Morada {
  rua: string;
  codigoPostal: string;
  localidade: string;
  freguesia: string;
  concelho: string;
  distrito: string;
  pais: string;
}

export interface Empresa {
  nomeComercial: string;
  nomeLegal: string;
  nipc: string;
  formaJuridica: string;
  capitalSocial: string;
  conservatoria: string;
  matricula: string;
  cae: string;
  morada: Morada;
  /** Telefone fixo/principal em formato internacional para tel: (apenas dígitos e +). */
  telefone: string;
  telefoneDisplay: string;
  telefoneTipo: 'fixo' | 'movel';
  /** Número de WhatsApp (formato internacional, só dígitos para wa.me). */
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  horario: { dias: string; horas: string }[];
  areaAtuacao: string;
  social: {
    instagram?: string;
    facebook?: string;
    google?: string;
  };
  /** false enquanto os contactos forem placeholders. */
  contactosConfirmados: boolean;
}

export const empresa: Empresa = {
  nomeComercial: 'Marmovar',
  nomeLegal: 'Marmovar Concept, Lda',
  nipc: '517933624',
  formaJuridica: 'Sociedade por Quotas',
  // TODO(cliente): confirmar valor exato do capital social.
  capitalSocial: '10 000,00 €',
  // TODO(cliente): confirmar nome da conservatória e nº de matrícula (em regra coincide com o NIPC).
  conservatoria: 'Conservatória do Registo Comercial de Ovar',
  matricula: '517933624',
  cae: '43330 — Revestimento de pavimentos e de paredes',
  morada: {
    rua: 'Rua Monsenhor Miguel Oliveira, n.º 2324, R/C B',
    codigoPostal: '3880-796',
    localidade: 'São João de Ovar',
    freguesia: 'União das Freguesias de Ovar, São João, Arada e São Vicente de Pereira Jusã',
    concelho: 'Ovar',
    distrito: 'Aveiro',
    pais: 'Portugal',
  },
  // TODO(cliente): número de telefone real. Exemplo (Aveiro = 234) apenas para layout.
  telefone: '+351234000000',
  telefoneDisplay: '+351 234 000 000',
  telefoneTipo: 'fixo',
  // TODO(cliente): número de WhatsApp real (telemóvel). Exemplo apenas para layout.
  whatsapp: '351910000000',
  whatsappDisplay: '+351 910 000 000',
  // TODO(cliente): e-mail real (e garantir que a caixa existe antes de divulgar).
  email: 'geral@marmovar.pt',
  // TODO(cliente): horário real de atendimento.
  horario: [
    { dias: 'Segunda a sexta', horas: '09:00 – 18:00' },
    { dias: 'Sábado', horas: 'Sob marcação' },
    { dias: 'Domingo e feriados', horas: 'Encerrado' },
  ],
  // TODO(cliente): confirmar área de atuação (Ovar, distrito de Aveiro, região Norte/Centro, internacional?).
  areaAtuacao: 'Ovar, distrito de Aveiro e região envolvente',
  social: {
    instagram: 'https://www.instagram.com/marmovar_concept_lda/',
    facebook: 'https://www.facebook.com/61559493314053/',
    google: 'https://share.google/hZjwQZxHiwCbYbjMX',
  },
  contactosConfirmados: false,
};

/** Morada numa só linha (para schema, footer, etc.). */
export const moradaUmaLinha = `${empresa.morada.rua}, ${empresa.morada.codigoPostal} ${empresa.morada.localidade}, ${empresa.morada.pais}`;

/** Link para abrir a localização no Google Maps (sem embed → sem cookies). */
export const mapaLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${empresa.nomeLegal} ${empresa.morada.rua} ${empresa.morada.codigoPostal} ${empresa.morada.concelho}`,
)}`;

/** Mensagem pré-preenchida para pedido de orçamento. */
export const orcamentoMensagem =
  'Olá Marmovar, gostaria de pedir um orçamento para um trabalho em pedra natural.';

/** Link mailto pré-preenchido para "Pedir orçamento". */
export const orcamentoMailto = `mailto:${empresa.email}?subject=${encodeURIComponent(
  'Pedido de orçamento',
)}&body=${encodeURIComponent(orcamentoMensagem + '\n\n— Nome:\n— Localidade:\n— Descrição do trabalho:\n')}`;

/** Link WhatsApp pré-preenchido. */
export const whatsappLink = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(orcamentoMensagem)}`;

/** Link tel:. */
export const telLink = `tel:${empresa.telefone}`;

/** Nota de custo de chamada (DL 59/2021) consoante o tipo de número. */
export const notaCustoChamada =
  empresa.telefoneTipo === 'movel'
    ? 'Chamada para a rede móvel nacional'
    : 'Chamada para a rede fixa nacional';

/**
 * Nota de custo de chamada (DL 59/2021) do número do WhatsApp, que também se vê nos Contactos. O tipo sai do
 * próprio número (91/92/93/96 = móvel, 2xx = fixo), e não de um campo à parte que se pudesse desacertar; um
 * número que não seja português pára a construção, em vez de ficar sem nota.
 */
export const notaCustoWhatsapp = (() => {
  const nacional = empresa.whatsapp.replace(/\D/g, '').replace(/^351(?=\d{9}$)/, '');
  if (/^9[1236]\d{7}$/.test(nacional)) return 'Chamada para a rede móvel nacional';
  if (/^2\d{8}$/.test(nacional)) return 'Chamada para a rede fixa nacional';
  throw new Error(
    `O número do WhatsApp (${empresa.whatsapp}) não é um número português reconhecido: sem ele não há nota do custo da chamada.`,
  );
})();
