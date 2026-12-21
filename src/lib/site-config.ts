/**
 * W.DEV — Configuração central da marca e copy da Home
 * ------------------------------------------------------
 * Princípios: não vender tecnologia, vender solução.
 * Frases curtas. Sem jargão. Sem promessas de resultado. Sem dados inventados.
 */

/** TODO (William): substitua pela URL real quando o site for publicado. */
export const SITE_URL = "https://wdev.com.br";

export const siteConfig = {
  name: "W.DEV",
  founder: "William",
  tagline: "Sites profissionais para pequenos negócios.",
  location: "Varginha — MG",
  coverage: "Atendimento em todo o Brasil",
  url: SITE_URL,

  whatsapp: {
    /**
     * TODO (William): substitua pelo número real do WhatsApp Business.
     * Formato: código do país + DDD + número (só dígitos). Ex.: 5535999999999
     *
     * `enabled` controla se os CTAs de WhatsApp são exibidos como links ativos.
     * REGRA (Parte 06): nunca gerar link wa.me com número vazio. Se enabled
     * for false ou o número estiver vazio, `isWhatsAppActive()` retorna false
     * e a interface deve oferecer alternativa de contato (ex.: formulário).
     */
    number: "5535999999999",
    enabled: true,
    defaultMessage:
      "Olá! Conheci a W.DEV e gostaria de conversar sobre a criação de um site para o meu negócio.",
  },

  /**
   * Instagram ainda não existe. Estrutura pronta (Parte 06) — a interface só
   * exibe o link quando `enabled === true` e `url` estiver preenchida.
   * Nunca criar username fictício ou link quebrado.
   */
  instagram: {
    enabled: false,
    url: "",
  },

  /**
   * Agenda de projetos (Parte 05).
   * REGRA FUNDAMENTAL: a agenda organiza a capacidade de produção — ela NÃO é
   * estratégia de escassez artificial. Nunca inventar data.
   * Enquanto não houver data real, mantenha `value: ""`: a página /sobre
   * exibe automaticamente a mensagem neutra "Projetos mediante agendamento."
   * Quando houver agenda real, preencha `value` (ex.: "Setembro de 2026").
   */
  availability: {
    enabled: true,
    label: "Próxima disponibilidade",
    value: "",
  },

  /**
   * Google Analytics — PARTE 07 (§12).
   * NÃO inserir ID fictício. Quando o Measurement ID real existir
   * (ex.: "G-XXXXXXXXXX"), preencha o campo abaixo: o layout injeta
   * o script automaticamente apenas quando o ID estiver preenchido.
   * Enquanto vazio, nenhum script de rastreamento é carregado.
   */
  analytics: {
    googleAnalyticsId: "",
  },

  /**
   * Navegação com caminhos absolutos — funciona em todas as páginas.
   * Na Home, /#hash faz scroll suave para a seção; nas outras, navega e rola.
   */
  nav: [
    { label: "Início", href: "/" },
    { label: "Serviços", href: "/servicos" },
    { label: "Projetos", href: "/projetos" },
    { label: "Sobre", href: "/sobre" },
    { label: "Contato", href: "/contato" },
  ],
};

/** Monta o link do WhatsApp com mensagem pré-preenchida (URL codificada). */
export function waLink(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.whatsapp.defaultMessage);
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${text}`;
}

/**
 * Indica se o WhatsApp está ativo (enabled + número válido).
 * Usado para NUNCA exibir links wa.me quebrados quando o canal
 * ainda não estiver configurado (Parte 06, §28).
 */
export function isWhatsAppActive(): boolean {
  const digits = siteConfig.whatsapp.number.replace(/\D/g, "");
  return siteConfig.whatsapp.enabled === true && digits.length >= 10;
}

/* -------------------------------------------------------------------------- */
/*                                    HERO                                    */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Desenvolvimento web · Varginha, MG → todo o Brasil",
  titleA: "Seu negócio merece",
  titleB: "um site profissional.",
  subtitle:
    "A W.DEV cria sites e landing pages modernos, rápidos e responsivos para pequenos negócios que querem ter uma presença profissional na internet.",
  primaryCta: "Falar com a W.DEV",
  secondaryCta: "Ver projetos",
  secondaryHref: "#projetos",
  note: "Atendimento para todo o Brasil.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                  PROBLEMA                                  */
/* -------------------------------------------------------------------------- */

export const problem = {
  eyebrow: "A realidade",
  title: "Seu negócio já está na internet. Mas ele está bem apresentado?",
  body: "Hoje, seu cliente pode conhecer sua empresa pelo Instagram, encontrar você pelo Google ou receber seu contato pelo WhatsApp. Mas quando ele procura mais informações, um site profissional pode fazer toda a diferença.",
  situations: [
    "Meu negócio ainda não tem site.",
    "Tenho Instagram, mas não tenho um lugar oficial para apresentar minha empresa.",
    "Meu site antigo não funciona bem no celular.",
    "Meus clientes sempre perguntam as mesmas informações.",
    "Quero transmitir mais profissionalismo.",
  ],
  answer: "É aí que a W.DEV entra.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                   SOLUÇÃO                                  */
/* -------------------------------------------------------------------------- */

export const solution = {
  eyebrow: "A solução",
  title: "Um site pensado para o que o seu negócio realmente precisa.",
  paragraphs: [
    "Nem todo negócio precisa de uma plataforma complexa. Muitas vezes, uma estrutura simples, bem planejada e profissional é suficiente para apresentar seus serviços, produtos, informações e canais de contato.",
    "A W.DEV desenvolve sites sob medida para a realidade de cada negócio, evitando complicação desnecessária e focando no que realmente importa para quem vai acessar o site.",
  ],
  cta: "Quero criar meu site",
  ctaMessage: "Olá! Quero criar um site para o meu negócio.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                  SERVIÇOS                                  */
/* -------------------------------------------------------------------------- */

export const services = {
  eyebrow: "Serviços",
  title: "O que a W.DEV pode criar para você?",
  items: [
    {
      title: "Landing Pages",
      body: "Uma página objetiva para apresentar um serviço, produto, profissional ou campanha e direcionar o visitante para uma ação.",
      cta: "Saiba mais",
      href: "#planos",
    },
    {
      title: "Sites Institucionais",
      body: "Uma presença digital completa para apresentar sua empresa, serviços, portfólio, informações e formas de contato.",
      cta: "Saiba mais",
      href: "#planos",
    },
    {
      title: "Sites para Pequenos Negócios",
      body: "Soluções pensadas para comércios, profissionais e empresas que precisam de um site profissional sem complicação.",
      cta: "Saiba mais",
      href: "#planos",
    },
    {
      title: "Projetos Personalizados",
      body: "Quando seu projeto precisa de funcionalidades específicas, criamos uma solução de acordo com suas necessidades.",
      cta: "Conversar sobre meu projeto",
      href: "#contato-wa",
      message: "Olá! Quero conversar sobre um projeto personalizado.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                                  BENEFÍCIOS                                */
/* -------------------------------------------------------------------------- */

export const benefits = {
  eyebrow: "Benefícios",
  title: "Mais do que um site bonito. Uma presença digital profissional.",
  items: [
    {
      title: "Design profissional",
      body: "Seu negócio apresentado de maneira organizada, moderna e alinhada à sua identidade.",
    },
    {
      title: "Responsivo",
      body: "O site funciona em celulares, tablets e computadores.",
    },
    {
      title: "Performance",
      body: "Estrutura pensada para oferecer uma experiência rápida e eficiente.",
    },
    {
      title: "SEO",
      body: "Estrutura preparada seguindo boas práticas de otimização para mecanismos de busca.",
    },
    {
      title: "WhatsApp",
      body: "Facilite o contato do visitante com seu negócio.",
    },
    {
      title: "Conteúdo organizado",
      body: "As informações importantes ficam disponíveis em um lugar próprio e fácil de acessar.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                                  PROCESSO                                  */
/* -------------------------------------------------------------------------- */

export const processSteps = {
  eyebrow: "Como funciona",
  title: "Do primeiro contato ao site no ar.",
  steps: [
    {
      title: "Conversa",
      body: "Você conta sobre seu negócio, seus objetivos e o que precisa.",
    },
    {
      title: "Planejamento",
      body: "Definimos a estrutura, conteúdo, funcionalidades e direção visual do projeto.",
    },
    {
      title: "Desenvolvimento",
      body: "Transformamos o planejamento em um site responsivo, rápido e profissional.",
    },
    {
      title: "Publicação",
      body: "Após sua aprovação, colocamos o projeto no ar e fazemos os ajustes finais necessários.",
    },
  ],
  microcopy: "Sem reuniões intermináveis. Sem complicação técnica.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                  PORTFÓLIO                                 */
/* -------------------------------------------------------------------------- */

export const portfolio = {
  eyebrow: "Projetos",
  title: "Projetos desenvolvidos pela W.DEV",
  subtitle:
    "Cada projeto começa entendendo o negócio e termina com uma solução pensada para apresentar aquilo que realmente importa.",
  ownLabel: "Projeto próprio",
  note: "Projetos desenvolvidos para clientes serão publicados somente com autorização.",
  ctaLabel: "Ver todos os projetos",
  ctaHref: "/projetos",
  projects: [
    {
      title: "Projeto 01 — Landing page",
      status: "Em finalização",
      description: "Página objetiva para apresentar um serviço profissional.",
    },
    {
      title: "Projeto 02 — Site institucional",
      status: "Em finalização",
      description: "Presença digital completa para uma pequena empresa.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                            CONFIANÇA / TRANSPARÊNCIA                       */
/* -------------------------------------------------------------------------- */

export const trust = {
  eyebrow: "Transparência",
  title: "Uma marca nova. O compromisso continua sendo profissional.",
  paragraphs: [
    "A W.DEV está construindo seu portfólio e sua história projeto por projeto. Por isso, você não encontrará aqui depoimentos inventados ou números exagerados.",
    "Você encontrará uma proposta clara, projetos reais e um processo transparente para transformar sua ideia em um site profissional.",
  ],
  chips: ["Proposta clara", "Projetos reais", "Preços transparentes", "Processo organizado"],
} as const;

/* -------------------------------------------------------------------------- */
/*                                   PLANOS                                   */
/* -------------------------------------------------------------------------- */

export const plansSection = {
  eyebrow: "Planos e investimento",
  title: "Escolha o tamanho do projeto que seu negócio precisa.",
  subtitle:
    "Três opções para diferentes momentos e necessidades. Se nenhuma delas se encaixar no seu projeto, também podemos conversar sobre uma solução personalizada.",
  transparencyNotes: [
    "Os valores apresentados correspondem ao escopo descrito acima. Projetos com necessidades diferentes podem receber uma proposta personalizada.",
    "Domínio, serviços de terceiros, ferramentas pagas ou integrações que possuam custos externos serão informados antes da contratação.",
  ],
  domainNote:
    "Hospedagem conforme as condições do plano. O domínio é registrado em nome do cliente e seu custo de registro é pago pelo cliente. A W.DEV pode auxiliar na configuração e registro.",
  comparisonTitle: "Compare os planos",
} as const;

export type Plan = {
  id: string;
  position: string;
  name: string;
  description: string;
  priceLabel: string;
  priceNote: string;
  installment: string;
  deadline: string;
  deadlineNote?: string;
  includes: string[];
  extras?: string[];
  audience: string[];
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaMessage: string;
};

export const plans: Plan[] = [
  {
    id: "landing-page",
    position: "O Básico",
    name: "Landing Page",
    description: "Para quem precisa de uma presença digital objetiva e profissional.",
    priceLabel: "R$ 597",
    priceNote: "lançamento · 3 primeiros cases",
    installment: "Depois, R$ 897 a R$ 1.497 conforme o escopo · 50% de entrada no Pix",
    deadline: "Até 10 dias úteis",
    deadlineNote: "Após a entrada e o recebimento do material.",
    includes: [
      "Página única",
      "Hero",
      "Sobre",
      "Serviços",
      "Contato",
      "Botão de WhatsApp",
      "Formulário de contato",
      "Design responsivo",
    ],
    audience: [
      "Autônomos",
      "Profissionais liberais",
      "Pequenos serviços",
      "Profissionais que estão começando sua presença digital",
    ],
    ctaLabel: "Solicitar orçamento",
    ctaMessage: "Olá! Quero saber mais sobre o plano Landing Page.",
  },
  {
    id: "site-institucional",
    position: "O Mais Vendido",
    name: "Site Institucional",
    description:
      "Para empresas e negócios que precisam apresentar mais informações, serviços e credibilidade na internet.",
    priceLabel: "A partir de R$ 1.497",
    priceNote: "conforme o escopo, até R$ 2.497",
    installment: "50% de entrada no Pix e 50% na entrega",
    deadline: "10 a 15 dias úteis",
    deadlineNote: "Após a entrada e o recebimento do material.",
    includes: [
      "Até 5 páginas",
      "Home",
      "Sobre",
      "Serviços",
      "Portfólio",
      "Contato",
      "Formulário",
      "SEO básico",
      "Integração com Instagram",
      "Integração com WhatsApp",
      "Google Analytics",
    ],
    extras: ["+ 1 rodada extra de revisão", "+ Garantia de ajustes por 15 dias"],
    audience: [
      "Pequenas empresas",
      "Comércios",
      "Prestadores de serviços",
      "Negócios que precisam de uma presença digital mais completa",
    ],
    badge: "Mais escolhido",
    highlighted: true,
    ctaLabel: "Quero criar meu site",
    ctaMessage: "Olá! Quero saber mais sobre o plano Site Institucional.",
  },
  {
    id: "projeto-personalizado",
    position: "Premium",
    name: "Projeto Personalizado",
    description: "Para projetos que precisam de funcionalidades além de um site institucional tradicional.",
    priceLabel: "A partir de R$ 1.497",
    priceNote: "sob consulta, após avaliação de escopo",
    installment: "Escopo e condições definidos na conversa",
    deadline: "Definido após o escopo",
    deadlineNote: "Prazo e investimento definidos após a avaliação do escopo. Projetos complexos ou críticos são avaliados caso a caso.",
    includes: [
      "Catálogo simples",
      "Catálogo com filtros",
      "Integrações simples, quando viáveis",
      "Funcionalidades personalizadas simples",
      "Treinamento para utilização",
      "Estruturas específicas",
    ],
    audience: [
      "Empresas com necessidades específicas",
      "Lojas e catálogos",
      "Projetos que exigem desenvolvimento sob medida",
    ],
    ctaLabel: "Conversar sobre meu projeto",
    ctaMessage: "Olá! Quero conversar sobre um projeto personalizado.",
  },
];

/* -------------------------------------------------------------------------- */
/*                             COMPARAÇÃO DE PLANOS                           */
/* -------------------------------------------------------------------------- */

export type ComparisonValue = "yes" | "no" | "custom";

export const comparison = {
  columns: ["Recurso", "Landing Page", "Site Institucional", "Personalizado"],
  customLabel: "Conforme projeto",
  rows: [
    { feature: "Página única", values: ["yes", "no", "custom"] },
    { feature: "Até 5 páginas", values: ["no", "yes", "custom"] },
    { feature: "WhatsApp", values: ["yes", "yes", "yes"] },
    { feature: "Formulário", values: ["yes", "yes", "custom"] },
    { feature: "Responsivo", values: ["yes", "yes", "yes"] },
    { feature: "SEO básico", values: ["no", "yes", "custom"] },
    { feature: "Instagram", values: ["no", "yes", "custom"] },
    { feature: "Google Analytics", values: ["no", "yes", "custom"] },
    { feature: "Funcionalidades específicas", values: ["no", "no", "yes"] },
    { feature: "Treinamento", values: ["no", "no", "custom"] },
  ] as { feature: string; values: ComparisonValue[] }[],
};

/* -------------------------------------------------------------------------- */
/*                                    FAQ                                     */
/* -------------------------------------------------------------------------- */

export const faq = {
  eyebrow: "FAQ",
  title: "Perguntas frequentes",
  items: [
    {
      question: "Preciso entender de programação?",
      answer: "Não. Você explica o que precisa e a W.DEV cuida da parte técnica do projeto.",
    },
    {
      question: "Vocês atendem apenas Varginha?",
      answer:
        "Não. A W.DEV está em Varginha, Minas Gerais, mas atende clientes de todo o Brasil de forma remota.",
    },
    {
      question: "O domínio está incluso?",
      answer:
        "O custo do registro do domínio é pago pelo cliente. O domínio deve ficar registrado em nome do próprio cliente. A W.DEV pode auxiliar no processo de registro e configuração.",
    },
    {
      question: "Vocês fazem manutenção depois que o site fica pronto?",
      answer:
        "Podemos conversar sobre necessidades de manutenção e suporte após a publicação do projeto.",
    },
    {
      question: "Quanto tempo demora para criar um site?",
      answer:
        "Landing pages levam até 10 dias úteis. Sites institucionais normalmente levam de 10 a 15 dias úteis. Projetos personalizados têm prazo definido após a avaliação do escopo. O prazo começa após a entrada, na data de início previamente agendada e após o recebimento das informações e materiais necessários.",
    },
    {
      question: "Posso pedir alterações?",
      answer:
        "Sim. O projeto possui etapas de revisão definidas de acordo com o plano contratado. O escopo e as condições de revisão são apresentados antes da contratação.",
    },
    {
      question: "Vocês conseguem colocar meu site no Google?",
      answer:
        "O site pode ser desenvolvido seguindo boas práticas de SEO e preparado para indexação pelos mecanismos de busca. Porém, nenhum profissional sério deve garantir uma posição específica nos resultados do Google.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                                  CTA FINAL                                 */
/* -------------------------------------------------------------------------- */

export const finalCta = {
  eyebrow: "Contato",
  title: "Pronto para colocar seu negócio na internet?",
  body: "Conte um pouco sobre sua empresa, produto ou serviço. Vamos entender o que você precisa e descobrir qual solução faz mais sentido para o seu negócio.",
  primaryCta: "Falar com a W.DEV",
  secondaryCta: "Ver projetos",
  secondaryHref: "#projetos",
  note: "Atendimento para todo o Brasil.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                   FOOTER                                   */
/* -------------------------------------------------------------------------- */

export const footerData = {
  tagline: siteConfig.tagline,
  locationLine: `${siteConfig.location} | ${siteConfig.coverage}`,
  contactNote: "Atendimento direto pelo WhatsApp Business.",
  instagramNote: "Instagram — em breve",
  legal: [
    { label: "Política de Privacidade", available: true, href: "/privacidade" },
    { label: "Termos de Uso", available: false, href: "" },
  ],
  credit: "Este site foi desenvolvido pela própria W.DEV.",
} as const;
