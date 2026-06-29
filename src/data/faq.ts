/**
 * PERGUNTAS FREQUENTES.
 * As respostas NÃO contêm prazos, preços ou garantias inventados — quando algo depende
 * do projeto, dizemo-lo claramente em vez de prometer um valor concreto.
 */
export interface PerguntaFrequente {
  pergunta: string;
  resposta: string;
}

export const faq: PerguntaFrequente[] = [
  {
    pergunta: 'Como peço um orçamento?',
    resposta:
      'Pode contactar-nos por telefone, e-mail ou WhatsApp, ou usar o botão “Pedir orçamento”. Quanto mais informação nos der sobre o trabalho (tipo de aplicação, medidas aproximadas, material pretendido e localização), mais rigorosa será a nossa resposta.',
  },
  {
    pergunta: 'Fazem medições no local?',
    resposta:
      'Sim. Sempre que o projeto o justifica, fazemos o levantamento de medidas no local para garantir o rigor do recorte e do assentamento. As condições do levantamento são combinadas no contacto inicial.',
  },
  {
    pergunta: 'Ajudam a escolher o material?',
    resposta:
      'Sim. Apresentamos as opções de granito, mármore, quartzo, cerâmico e quartzito, explicando as diferenças de aparência, resistência e manutenção, para o ajudar a escolher a solução mais adequada ao seu projeto e utilização.',
  },
  {
    pergunta: 'Qual é a vossa área de atuação?',
    resposta:
      'Trabalhamos em Ovar, no distrito de Aveiro e na região envolvente. Para saber se nos deslocamos até si, basta indicar-nos a localização do trabalho quando nos contactar.',
  },
  {
    pergunta: 'Quanto tempo demora um trabalho?',
    resposta:
      'Depende do tipo e da dimensão do trabalho, do material escolhido e da sua disponibilidade. Indicamos uma estimativa de prazo no orçamento, depois de conhecermos o projeto.',
  },
  {
    pergunta: 'Como se faz a manutenção da pedra?',
    resposta:
      'Na maioria dos casos, a limpeza faz-se com água e detergente neutro. Algumas pedras naturais beneficiam de tratamento hidrófugo periódico e o mármore pede cuidado com produtos ácidos. Na página de Materiais explicamos os cuidados de cada um.',
  },
  {
    pergunta: 'Executam peças personalizadas?',
    resposta:
      'Sim. Para além das aplicações mais comuns, executamos peças à medida — como soleiras, peitoris e tampos — dimensionadas a partir do levantamento no local e do material escolhido.',
  },
  {
    pergunta: 'Trabalham com materiais fornecidos pelo cliente?',
    resposta:
      'Fale connosco sobre o seu caso. Avaliamos a viabilidade técnica de cada situação antes de avançar, para garantir um resultado com qualidade.',
  },
];
