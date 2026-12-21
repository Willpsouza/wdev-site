/**
 * W.DEV — Conteúdo da página Contato (/contato) — Parte 06
 * ---------------------------------------------------------
 * Objetivo: receber o potencial cliente → entender minimamente o projeto
 * → facilitar o contato → permitir uma triagem inicial → respeitar a agenda.
 *
 * REGRAS FUNDAMENTAIS:
 * - O formulário NÃO é uma barreira: o WhatsApp continua acessível direto.
 * - Nada é enviado para um servidor hoje: o envio é concluído pelo WhatsApp
 *   e a página nunca finge que um backend recebeu os dados.
 * - A agenda é organização operacional — NUNCA escassez artificial
 *   ("últimas vagas", "corra", contadores etc. são proibidos).
 * - Não prometer entrega/prazo com base nas seleções do formulário.
 * - Sem banco de leads. O rascunho do formulário fica só no navegador
 *   do visitante (localStorage), expira em 7 dias e é apagado no envio.
 */

/* -------------------------------------------------------------------------- */
/*                              HERO (§2)                                     */
/* -------------------------------------------------------------------------- */

export const contatoHero = {
  eyebrow: "Contato · Orçamento",
  titleA: "Vamos tirar seu projeto",
  titleB: "do papel.",
  subtitle:
    "Conte um pouco sobre o que você precisa. A W.DEV entende o projeto, verifica a disponibilidade da agenda e apresenta a melhor forma de desenvolver sua presença digital.",
  primaryCta: "Falar pelo WhatsApp",
  primaryMessage: "Olá! Gostaria de conversar sobre um projeto para o meu negócio.",
  secondaryCta: "Solicitar orçamento",
  microcopy: "Atendimento remoto para todo o Brasil · Varginha — MG",
} as const;

/* -------------------------------------------------------------------------- */
/*                     DUAS FORMAS DE CONTATO (§3)                            */
/* -------------------------------------------------------------------------- */

export const contactOptions = {
  eyebrow: "Por onde você prefere começar?",
  whatsappCard: {
    title: "Quero conversar",
    text: "Se você prefere explicar sua ideia diretamente, fale com a W.DEV pelo WhatsApp.",
    cta: "Abrir WhatsApp",
    message: "Olá! Gostaria de conversar sobre um projeto para o meu negócio.",
    unavailableTitle: "WhatsApp em configuração",
    unavailableText:
      "O canal direto ainda está sendo preparado. Por enquanto, use o formulário abaixo para enviar sua solicitação.",
  },
  formCard: {
    title: "Solicitar orçamento",
    text: "Se você prefere enviar algumas informações sobre o seu projeto antes, preencha o formulário. Isso ajuda a W.DEV a entender sua necessidade antes da conversa.",
    cta: "Preencher formulário",
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                        FORMULÁRIO — SEÇÃO (§4)                             */
/* -------------------------------------------------------------------------- */

export const orcamento = {
  eyebrow: "Solicitação de orçamento",
  title: "Conte sobre o seu projeto",
  text: "Você não precisa saber explicar tudo tecnicamente. Conte o que sua empresa faz, o que você precisa e qual objetivo gostaria de alcançar. O restante podemos conversar juntos.",

  /** §21 — nota de privacidade exibida junto ao formulário. */
  privacyNote:
    "Seus dados serão utilizados apenas para responder à sua solicitação de contato e orçamento, de acordo com a Política de Privacidade da W.DEV.",

  /** §15 — consentimento. Nunca pré-marcado. */
  consent: {
    text: "Li e concordo com o uso das informações enviadas para que a W.DEV possa entrar em contato sobre esta solicitação.",
    linkLabel: "Política de Privacidade",
  },

  /** §16 — estados do botão. */
  submit: {
    idle: "Enviar solicitação",
    sending: "Enviando...",
    done: "Solicitação enviada",
  },

  /** §20 — resumo antes do envio. */
  review: {
    title: "Confira suas informações",
    text: "Veja se está tudo certo antes de enviar. Você poderá editar qualquer informação antes de concluir.",
    waButton: "Enviar pelo WhatsApp",
    editButton: "Voltar e editar",
    notInformed: "Não informado",
  },

  /** §18 — após o envio pelo WhatsApp. Mensagem obrigatória, sem fingir backend. */
  done: {
    title: "Solicitação enviada",
    message:
      "Para garantir que sua solicitação chegue até nós, continue pelo WhatsApp. A mensagem já foi preparada com as suas informações.",
    reopen: "Abrir WhatsApp novamente",
    edit: "Voltar e editar",
    note: "Este site não armazena os dados enviados pelo formulário.",
  },

  /** §19 — primeira linha da mensagem estruturada. */
  whatsappIntro: "Olá! Gostaria de solicitar um orçamento para meu projeto.",
} as const;

/* -------------------------------------------------------------------------- */
/*                          CAMPOS DO FORMULÁRIO (§5–§14)                     */
/* -------------------------------------------------------------------------- */

export const fields = {
  nome: {
    label: "Seu nome",
    placeholder: "Como podemos chamar você?",
  },
  whatsapp: {
    label: "Seu WhatsApp",
    placeholder: "(00) 00000-0000",
    hint: "Com DDD. Ex.: (35) 99999-9999.",
  },
  negocio: {
    label: "Nome da empresa ou negócio",
    placeholder: "Ex.: Studio Bella",
  },
  segmento: {
    label: "Qual é o seu segmento?",
    placeholder: "Selecione uma opção",
    outroLabel: "Descreva o seu segmento",
    outroPlaceholder: "Ex.: fotografia, marcenaria, consultoria...",
  },
  projeto: {
    label: "Que tipo de projeto você procura?",
  },
  objetivo: {
    label: "Qual é o principal objetivo do site?",
    hint: "Você pode escolher mais de uma opção.",
  },
  funcionalidades: {
    label: "Você precisa de alguma funcionalidade específica?",
    outroLabel: "Descreva a funcionalidade ou a ferramenta",
    outroPlaceholder: "Ex.: integração com sistema de delivery...",
  },
  dominio: {
    label: "Você já possui um domínio?",
    simFieldLabel: "Qual é o domínio?",
    simFieldPlaceholder: "Ex.: minhaloja.com.br (opcional)",
  },
  identidade: {
    label: "Você já possui identidade visual?",
  },
  prazo: {
    label: "Quando você gostaria de colocar o projeto no ar?",
  },
  investimento: {
    label: "Você já possui uma faixa de investimento em mente?",
  },
  detalhes: {
    label: "Conte um pouco mais sobre o projeto",
    placeholder:
      "O que sua empresa faz? O que você gostaria que o site tivesse? Existe algum site que você gosta como referência?",
  },
  referencia: {
    label: "Tem algum site que você gosta?",
    placeholder: "Cole o endereço aqui, se quiser.",
  },
} as const;

/* -------------------------------------------------------------------------- */
/*                          OPÇÕES DOS CAMPOS (§5–§12)                        */
/* -------------------------------------------------------------------------- */

/** §5 — segmento. "Outro" abre campo adicional. */
export const segmentoOptions = [
  "Comércio",
  "Prestação de serviços",
  "Profissional liberal",
  "Profissional autônomo",
  "Saúde e bem-estar",
  "Alimentação",
  "Educação",
  "Tecnologia",
  "Outro",
] as const;

/** §6 — tipo de projeto. Obrigatório. */
export const projetoOptions = [
  {
    value: "Landing Page",
    description: "Uma página focada em apresentar um negócio, serviço, produto ou campanha.",
  },
  {
    value: "Site Institucional",
    description:
      "Um site completo para apresentar empresa, serviços, informações e formas de contato.",
  },
  {
    value: "Projeto Personalizado",
    description: "Uma solução com funcionalidades ou estrutura específica.",
  },
  {
    value: "Ainda não sei",
    description: "Quero explicar minha necessidade e receber uma orientação.",
  },
] as const;

/** §7 — objetivo. Múltipla escolha. */
export const objetivoOptions = [
  "Apresentar minha empresa",
  "Divulgar meus serviços",
  "Divulgar produtos",
  "Receber contatos pelo WhatsApp",
  "Gerar pedidos/orçamentos",
  "Divulgar meu trabalho",
  "Criar presença profissional na internet",
  "Outro",
] as const;

/** §8 — funcionalidades. Múltipla escolha. */
export const funcionalidadeOptions = [
  "Formulário de contato",
  "WhatsApp",
  "Instagram",
  "Catálogo de produtos",
  "Galeria de imagens",
  "Blog",
  "Agendamento",
  "Área administrativa",
  "E-commerce",
  "Integração com outra ferramenta",
  "Ainda não sei",
  "Outro",
] as const;

/** §8 — microcopy exibida quando "Agendamento" é selecionado. */
export const agendamentoMicrocopy =
  "Sistemas de agendamento são avaliados conforme a necessidade e podem fazer parte de um projeto personalizado.";

/** §9 — domínio. */
export const dominioOptions = ["Sim", "Não", "Não sei o que é domínio"] as const;
export const dominioOrientacao =
  "A W.DEV pode orientar você sobre o registro do domínio. O domínio é registrado em nome do cliente.";

/** §10 — identidade visual. Sem prometer criação de identidade. */
export const identidadeOptions = [
  "Sim, tenho logo e identidade visual",
  "Tenho apenas uma logo",
  "Ainda não",
  "Estou começando a marca agora",
] as const;

/** §11 — prazo desejado. Nunca prometer entrega com base nesta seleção. */
export const prazoOptions = [
  "O quanto antes",
  "Nas próximas semanas",
  "No próximo mês",
  "Nos próximos 2–3 meses",
  "Ainda estou planejando",
  "Não tenho uma data definida",
] as const;
export const prazoNota =
  "A data de início é definida conforme o escopo do projeto e a disponibilidade da agenda.";

/** §12 — faixa de investimento. Opcional; nunca bloqueia o envio. */
export const investimentoOptions = [
  "Até R$ 597",
  "R$ 597 – R$ 1.497",
  "R$ 1.497 – R$ 2.497",
  "Acima de R$ 2.497",
  "Ainda não sei",
] as const;
export const investimentoNota =
  "Essa informação ajuda a indicar uma solução compatível com o que você procura. Não é uma proposta comercial.";

/** §13 — limite da descrição. */
export const detalhesMax = 1000;

/* -------------------------------------------------------------------------- */
/*                        MENSAGENS DE ERRO (§37)                             */
/* -------------------------------------------------------------------------- */

export const errors = {
  nome: "Informe seu nome.",
  whatsappRequired: "Informe seu WhatsApp com DDD.",
  whatsappInvalid: "Informe um número válido com DDD. Ex.: (35) 99999-9999.",
  projeto: "Escolha o tipo de projeto.",
  detalhes: "Conte um pouco sobre o seu projeto.",
  segmentoOutro: "Descreva o seu segmento.",
  referencia: "Informe um endereço válido, incluindo https://.",
  consent: "Para enviar, é necessário concordar com o uso das informações.",
} as const;

/* -------------------------------------------------------------------------- */
/*              PROCESSO COMERCIAL (Parte 09, §11 — etapas 01–07)             */
/* -------------------------------------------------------------------------- */

/**
 * Processo comercial em 7 etapas (especificação Parte 09 §11) — a lógica
 * acompanha o pipeline interno documentado (LEAD → ... → ENTREGA), sem
 * criar fluxo paralelo. A destaque é a ideia central da Parte 09 §12
 * (qualidade em vez de volume, sem escassez artificial) e a nota reaproveita
 * a condição honesta do prazo já aprovada no site.
 */
export const contatoProcesso = {
  eyebrow: "Como funciona",
  title: "Um processo simples, do orçamento à publicação.",
  text: "Da primeira conversa ao site no ar, cada etapa tem um objetivo claro — e o desenvolvimento acontece mediante agendamento.",
  steps: [
    {
      position: "01",
      name: "Você conta o que precisa",
      description: "Você apresenta o negócio, serviço, produto ou projeto.",
    },
    {
      position: "02",
      name: "Entendemos o projeto",
      description: "A W.DEV analisa o objetivo e o que será necessário.",
    },
    {
      position: "03",
      name: "Você recebe a proposta",
      description: "O projeto é apresentado com escopo, prazo e investimento.",
    },
    {
      position: "04",
      name: "Agendamos o desenvolvimento",
      description:
        "Após aprovação, pagamento, briefing e materiais, o projeto entra na agenda.",
    },
    {
      position: "05",
      name: "Desenvolvemos",
      description: "O site é construído e validado.",
    },
    {
      position: "06",
      name: "Você revisa",
      description:
        "O cliente recebe o projeto para revisão conforme as condições do serviço contratado.",
    },
    {
      position: "07",
      name: "Publicamos",
      description: "Após aprovação final, o projeto é preparado para publicação.",
    },
  ],
  /** §12 — ideia central. Comunica organização e cuidado, nunca escassez. */
  highlight: "Cada projeto precisa ter espaço para ser desenvolvido com atenção.",
  /** Condição honesta do prazo (mesma frase já aprovada nos prazos da página). */
  note: "O prazo começa após a entrada, na data de início previamente agendada e após o recebimento das informações e materiais necessários.",
} as const;

/* -------------------------------------------------------------------------- */
/*                              AGENDA (§22)                                  */
/* -------------------------------------------------------------------------- */

export const contatoAgenda = {
  eyebrow: "Agenda de projetos",
  title: "E quando podemos começar?",
  text: "Os projetos da W.DEV são iniciados mediante agendamento. Depois de entender o escopo e aprovar o projeto, combinamos uma data de início conforme a disponibilidade da agenda.",
  ctaLabel: "Consultar disponibilidade",
  ctaMessage: "Olá! Gostaria de saber a próxima disponibilidade da W.DEV para iniciar um projeto.",
} as const;

/* -------------------------------------------------------------------------- */
/*                              PRAZOS (§23)                                  */
/* -------------------------------------------------------------------------- */

export const contatoPrazos = {
  eyebrow: "Prazos de referência",
  title: "Quanto tempo leva para o site ficar pronto?",
  items: [
    { name: "Landing Page", timeframe: "Até 10 dias úteis" },
    { name: "Site Institucional", timeframe: "10 a 15 dias úteis" },
    { name: "Projeto Personalizado", timeframe: "Definido após o escopo" },
  ],
  note: "O prazo começa após a entrada, na data de início previamente agendada e após o recebimento das informações e materiais necessários.",
} as const;

/* -------------------------------------------------------------------------- */
/*                             FAQ COMERCIAL (§24)                            */
/* -------------------------------------------------------------------------- */

export const contatoFaq = {
  eyebrow: "Dúvidas sobre orçamento",
  title: "Perguntas frequentes",
  items: [
    {
      question: "Quanto custa criar um site?",
      /** Contém link para /servicos#planos — montado no componente. */
      answerText:
        "A Landing Page está em lançamento por R$ 597 nos 3 primeiros cases; depois, fica entre R$ 897 e R$ 1.497 conforme o escopo. O Site Institucional parte de R$ 1.497 e o Projeto Personalizado é sob consulta, a partir de R$ 1.497 após avaliação de escopo.",
      hasPlanLink: true,
    },
    {
      question: "Preciso saber programar para contratar a W.DEV?",
      answer:
        "Não. Você explica o que precisa com suas palavras e a W.DEV ajuda a transformar essa necessidade em uma estrutura de projeto.",
    },
    {
      question: "Posso contratar apenas uma Landing Page?",
      answer:
        "Sim. A Landing Page é uma das opções oferecidas pela W.DEV e é indicada para projetos que precisam de uma presença digital objetiva em uma única página.",
    },
    {
      question: "Vocês atendem fora de Varginha?",
      answer:
        "Sim. A W.DEV está em Varginha, Minas Gerais, e atende projetos de forma remota em todo o Brasil.",
    },
    {
      question: "Posso solicitar um projeto com agendamento?",
      answer:
        "Sim. Projetos que envolvem sistemas de agendamento ou funcionalidades específicas são avaliados conforme o escopo e podem ser desenvolvidos como projetos personalizados.",
    },
    {
      question: "O formulário significa que meu projeto foi contratado?",
      answer:
        "Não. O formulário serve apenas para entender sua necessidade e iniciar a conversa. A contratação somente acontece após definição e aprovação do projeto.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                              CTA FINAL (§25)                               */
/* -------------------------------------------------------------------------- */

export const contatoFinalCta = {
  title: "Prefere falar diretamente?",
  text: "Sem problema. Se você já sabe o que precisa, pode falar diretamente pelo WhatsApp.",
  primaryCta: "Falar com a W.DEV",
  primaryMessage: "Olá! Já tenho uma ideia de projeto e gostaria de conversar com a W.DEV.",
  secondaryCta: "Ver os serviços",
  secondaryHref: "/servicos",
} as const;

/* -------------------------------------------------------------------------- */
/*                    POLÍTICA DE PRIVACIDADE (/privacidade, §21)             */
/* -------------------------------------------------------------------------- */

export const privacidade = {
  title: "Política de Privacidade",
  intro:
    "Esta página explica, em linguagem simples, como a W.DEV trata as informações que você envia por este site. O compromisso é com a transparência: nada aqui foi escrito para parecer uma política jurídica complicada.",
  sections: [
    {
      heading: "Quais informações são enviadas",
      body: "Somente as informações que você decide enviar: pelo formulário de orçamento (como nome, WhatsApp, nome do negócio, segmento, tipo de projeto, objetivo, funcionalidades, prazo, faixa de investimento, descrição do projeto e referências) ou por mensagem direta no WhatsApp. Você não é obrigado a preencher todos os campos — os opcionais estão identificados no formulário.",
    },
    {
      heading: "Como as informações são utilizadas",
      body: "Exclusivamente para responder à sua solicitação: entender o seu projeto, avaliar o escopo, verificar a disponibilidade da agenda e apresentar uma proposta. As informações não são usadas para listas de marketing, disparo de mensagens automáticas ou qualquer outra finalidade sem o seu consentimento.",
    },
    {
      heading: "Armazenamento",
      body: "Este site não possui banco de dados para armazenar solicitações: o envio do formulário é concluído pelo WhatsApp, e as informações ficam registradas na conversa que você inicia. Para você não perder o que já preencheu, um rascunho do formulário pode ficar salvo apenas no seu próprio navegador (localStorage), por até 7 dias; ele é apagado quando a solicitação é enviada e você pode apagá-lo a qualquer momento limpando os dados do site no navegador. Nenhuma informação pessoal é colocada nos endereços internos do site.",
    },
    {
      heading: "Compartilhamento",
      body: "As informações não são vendidas nem compartilhadas com terceiros. A conversa acontece pelo WhatsApp para que você possa responder pelo canal que já utiliza — o tratamento dessas mensagens segue também as políticas do próprio WhatsApp.",
    },
    {
      heading: "Cookies e rastreamento",
      body: "Atualmente, o site da W.DEV não utiliza ferramentas próprias de análise de tráfego ou rastreamento. Caso isso mude no futuro, esta política será atualizada antes de qualquer nova prática entrar em funcionamento.",
    },
    {
      heading: "Seus direitos (LGPD)",
      body: "De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode solicitar a qualquer momento o acesso, a correção ou a exclusão das informações que enviou, bem como revogar o consentimento. Basta entrar em contato pelos canais abaixo.",
    },
    {
      heading: "Atualizações desta política",
      body: "Esta política pode ser atualizada para refletir melhorias no site ou mudanças no tratamento de informações. A versão publicada nesta página é sempre a vigente.",
    },
  ],
  closing:
    "Documento resumido e escrito em linguagem simples, para que seja realmente útil — qualquer dúvida sobre o tratamento das suas informações pode ser enviada pelos canais de contato.",
  ctaLabel: "Falar com a W.DEV",
} as const;
