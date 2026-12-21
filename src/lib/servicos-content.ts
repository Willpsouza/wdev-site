/**
 * W.DEV — Copy da página de Serviços (/servicos)
 * ----------------------------------------------
 * Parte 03 do briefing. Complementa a Home sem repeti-la.
 * Princípios: clareza para quem não é técnico, escopo explícito,
 * prazos e valores reais, zero promessas de resultado, zero dados inventados.
 */

export const servicosHero = {
  eyebrow: "Serviços · Desenvolvimento web",
  titleA: "Sites pensados para",
  titleB: "o seu negócio.",
  subtitle:
    "Da landing page ao projeto personalizado, a W.DEV cria soluções web profissionais, responsivas e objetivas para empresas e profissionais de todo o Brasil.",
  primaryCta: "Falar com a W.DEV",
  secondaryCta: "Ver planos",
  secondaryHref: "/#planos",
  microcopy: "Varginha — MG · Atendimento para todo o Brasil",
} as const;

export const servicosIntro = {
  title: "Você não precisa de mais tecnologia. Precisa da tecnologia certa.",
  paragraphs: [
    "Cada negócio possui uma necessidade diferente. Por isso, a W.DEV trabalha com projetos proporcionais ao objetivo de cada cliente.",
    "Se você precisa apenas apresentar seus serviços, uma landing page pode ser suficiente. Se precisa apresentar sua empresa de forma mais completa, um site institucional pode ser a melhor escolha. E se seu projeto exige funcionalidades específicas, podemos desenvolver uma solução personalizada.",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                        SERVIÇOS DETALHADOS (01, 02, 03)                    */
/* -------------------------------------------------------------------------- */

export type ServiceDetail = {
  id: string;
  number: string;
  name: string;
  description: string;
  idealForLabel: string;
  idealFor: string[];
  structureLabel: string;
  structureIntro?: string;
  structure: string[];
  includesLabel: string;
  includes: string[];
  priceLabel: string;
  priceNote: string;
  installment: string;
  deadline: string;
  deadlineNote?: string;
  bonusLabel?: string;
  bonus?: string[];
  notes?: string[];
  scopeNote?: string;
  ctaLabel: string;
  ctaMessage: string;
  highlighted?: boolean;
  badge?: string;
};

export const serviceDetails: ServiceDetail[] = [
  {
    id: "landing-page",
    number: "01",
    name: "Landing Page",
    description:
      "Uma página única, objetiva e profissional para apresentar seu negócio, produto ou serviço e facilitar o contato com seus clientes.",
    idealForLabel: "Ideal para",
    idealFor: [
      "Profissionais autônomos",
      "Profissionais liberais",
      "Prestadores de serviços",
      "Campanhas",
      "Produtos específicos",
      "Negócios que estão começando sua presença digital",
    ],
    structureLabel: "Estrutura",
    structure: [
      "Hero",
      "Apresentação",
      "Serviços ou benefícios",
      "Informações relevantes",
      "Chamada para ação",
      "Contato",
      "WhatsApp",
      "Formulário",
    ],
    includesLabel: "Inclui",
    includes: [
      "Página única",
      "Design responsivo",
      "Integração com WhatsApp",
      "Formulário de contato",
      "Estrutura visual personalizada",
      "Publicação do projeto",
    ],
    priceLabel: "R$ 597",
    priceNote: "lançamento · 3 primeiros cases",
    installment: "Depois, R$ 897 a R$ 1.497 conforme o escopo · 50% de entrada no Pix",
    deadline: "Até 10 dias úteis",
    deadlineNote: "Após a entrada e o recebimento do material.",
    notes: [
      "O custo de registro do domínio é pago pelo cliente e o domínio deve ser registrado em nome do próprio cliente.",
      "A hospedagem será definida de acordo com as condições apresentadas na proposta comercial.",
    ],
    ctaLabel: "Quero uma Landing Page",
    ctaMessage: "Olá! Quero saber mais sobre o plano Landing Page da W.DEV.",
  },
  {
    id: "site-institucional",
    number: "02",
    name: "Site Institucional",
    description:
      "Um espaço próprio para apresentar sua empresa, serviços, portfólio e informações importantes de maneira profissional.",
    idealForLabel: "Ideal para",
    idealFor: [
      "Pequenas empresas",
      "Comércios",
      "Empresas locais",
      "Prestadores de serviços",
      "Negócios que precisam apresentar mais informações",
    ],
    structureLabel: "Estrutura padrão",
    structureIntro:
      "Até 5 páginas. A estrutura pode ser adaptada conforme o projeto, respeitando o limite contratado.",
    structure: ["Home", "Sobre", "Serviços", "Portfólio", "Contato"],
    includesLabel: "Inclui",
    includes: [
      "Até 5 páginas",
      "Design responsivo",
      "Formulário",
      "WhatsApp",
      "Integração com Instagram",
      "Google Analytics",
      "SEO básico",
      "Estrutura personalizada",
      "Publicação do projeto",
    ],
    priceLabel: "A partir de R$ 1.497",
    priceNote: "conforme o escopo, até R$ 2.497",
    installment: "50% de entrada no Pix e 50% na entrega",
    deadline: "10 a 15 dias úteis",
    deadlineNote: "Após a entrada e o recebimento do material.",
    bonusLabel: "Bônus",
    bonus: ["1 rodada extra de revisão", "Garantia de ajustes por 15 dias"],
    highlighted: true,
    badge: "Oferta principal",
    ctaLabel: "Quero um Site Institucional",
    ctaMessage: "Olá! Quero saber mais sobre o plano Site Institucional da W.DEV.",
  },
  {
    id: "projeto-personalizado",
    number: "03",
    name: "Projeto Personalizado",
    description:
      "Quando seu projeto precisa de funcionalidades que vão além de uma landing page ou site institucional, criamos uma solução de acordo com o escopo necessário.",
    idealForLabel: "Pode incluir, conforme o escopo do projeto",
    idealFor: [
      "Catálogo de produtos",
      "Filtros",
      "Catálogo simples",
      "Integrações simples, quando viáveis",
      "Funcionalidades específicas",
      "Sistemas de apresentação",
      "Estruturas personalizadas",
      "Treinamento para utilização",
    ],
    structureLabel: "Como funciona",
    structureIntro:
      "O escopo é definido na conversa inicial. A partir dele, apresentamos prazo, investimento e condições antes de qualquer contratação.",
    structure: [],
    includesLabel: "Como todo projeto W.DEV",
    includes: ["Design responsivo", "Publicação do projeto", "Estrutura pensada para o seu objetivo"],
    priceLabel: "A partir de R$ 1.497",
    priceNote: "sob consulta, após avaliação de escopo",
    installment: "Escopo e condições definidos na conversa",
    deadline: "Definido após o escopo",
    deadlineNote: "Prazo e investimento definidos após a avaliação do escopo. Projetos complexos ou críticos são avaliados caso a caso.",
    scopeNote: "Pode incluir, conforme o escopo do projeto.",
    ctaLabel: "Falar sobre meu projeto",
    ctaMessage: "Olá! Tenho um projeto personalizado e gostaria de conversar com a W.DEV.",
  },
];

/* -------------------------------------------------------------------------- */
/*                     DEFINIÇÕES — O QUE SIGNIFICA CADA RECURSO             */
/* -------------------------------------------------------------------------- */

export type Definition = {
  question: string;
  body: string;
  bullets?: string[];
  note?: string;
};

export const definitions = {
  eyebrow: "Glossário",
  title: "O que significam os recursos incluídos",
  subtitle:
    "Sem jargão técnico. Explicações diretas sobre o que cada item significa na prática dentro do seu projeto.",
  items: [
    {
      question: "O que significa SEO básico?",
      body: "O site é estruturado seguindo boas práticas básicas de otimização para mecanismos de busca.",
      bullets: [
        "Title",
        "Meta description",
        "Headings corretamente estruturados",
        "URLs amigáveis",
        "Sitemap",
        "robots.txt",
        "Canonical",
        "Alt text nas imagens",
        "Dados estruturados quando aplicáveis",
        "Otimização básica de conteúdo",
        "Responsividade",
        "Boas práticas de performance",
      ],
      note: "SEO básico não significa garantia de primeira posição no Google. O posicionamento depende de diversos fatores externos e de estratégias contínuas de SEO.",
    },
    {
      question: "O que significa responsivo?",
      body: "O layout é desenvolvido para se adaptar a diferentes tamanhos de tela, incluindo celulares, tablets, notebooks e desktops. O objetivo é garantir boa experiência de navegação independentemente do dispositivo.",
    },
    {
      question: "Como funciona a integração com WhatsApp?",
      body: "O site pode possuir botões e chamadas para ação que direcionam o visitante diretamente para uma conversa no WhatsApp do negócio. Quando apropriado, utilizamos mensagens pré-preenchidas.",
      note: "Automações, chatbots e CRM não fazem parte da integração básica — podem ser avaliados como contratação separada.",
    },
    {
      question: "Como funciona a integração com Instagram?",
      body: "O site pode apresentar links para o perfil oficial do negócio e, quando tecnicamente adequado, elementos relacionados ao perfil ou conteúdo público.",
      note: "Integrações avançadas ou uso de APIs e ferramentas pagas são sempre informados antes, com os possíveis custos envolvidos.",
    },
    {
      question: "Formulário de contato",
      body: "O formulário permite que o visitante envie informações para o canal definido durante o projeto. Antes da contratação, definimos com você o e-mail de recebimento, os campos, a mensagem e o destino dos dados.",
      note: "Dados pessoais não são armazenados em banco de dados sem necessidade. Quando há coleta de dados pessoais, os requisitos da LGPD são considerados.",
    },
    {
      question: "Google Analytics",
      body: "Quando incluído no plano institucional, o Google Analytics pode ser configurado para permitir o acompanhamento de métricas básicas de acesso ao site. Quando aplicável, o cliente fornece ou acessa a conta necessária para a configuração.",
      note: "O Google Analytics não altera o desempenho do site: ele mede visitas, não gera tráfego, vendas ou resultados.",
    },
  ] as Definition[],
} as const;

/* -------------------------------------------------------------------------- */
/*                          PÓS-ENTREGA E TRANSPARÊNCIA                       */
/* -------------------------------------------------------------------------- */

export const aftercare = {
  eyebrow: "Após a publicação",
  title: "E depois que o site fica pronto?",
  body: "O desenvolvimento do projeto inclui as revisões e ajustes definidos no escopo contratado. Alterações ou novas funcionalidades solicitadas após a conclusão podem ser avaliadas separadamente.",
  blocks: [
    {
      title: "Ajustes incluídos",
      body: "Correções ou alterações previstas dentro das condições do plano contratado.",
    },
    {
      title: "Novas funcionalidades",
      body: "Solicitações que alterem o escopo original podem gerar um novo orçamento, apresentado antes de qualquer execução.",
    },
    {
      title: "Conteúdo",
      body: "Antes do início do projeto, definimos quem será responsável por fornecer textos, imagens, logotipo e demais materiais.",
    },
  ],
} as const;

export const extraCosts = {
  eyebrow: "Transparência",
  title: "O que pode gerar custos adicionais?",
  body: "Alguns recursos dependem de serviços externos ou aumentam o escopo do projeto. Quando isso acontecer, tudo será informado antes da contratação. Nada é cobrado sem aviso prévio.",
  examples: [
    "Domínio",
    "Ferramentas pagas",
    "Serviços externos",
    "APIs pagas",
    "Plataformas de e-mail",
    "Gateways de pagamento",
    "Serviços de terceiros",
    "Bancos de dados pagos",
    "Hospedagens específicas",
    "Funcionalidades fora do escopo contratado",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                            COMPARAÇÃO E ESCOLHA                            */
/* -------------------------------------------------------------------------- */

export const comparisonSection = {
  eyebrow: "Comparação",
  title: "Compare os serviços",
  subtitle: "Um resumo direto do que cada opção oferece.",
} as const;

export const howToChoose = {
  eyebrow: "Como escolher",
  title: "Qual projeto faz sentido para você?",
  options: [
    {
      title: "Escolha a Landing Page se:",
      body: "Você precisa de uma página objetiva para apresentar um serviço, produto ou profissional.",
      href: "#landing-page",
    },
    {
      title: "Escolha o Site Institucional se:",
      body: "Você precisa apresentar sua empresa de maneira mais completa e possuir diferentes páginas para seus conteúdos.",
      href: "#site-institucional",
    },
    {
      title: "Escolha o Projeto Personalizado se:",
      body: "Você precisa de funcionalidades específicas ou de uma estrutura que ultrapassa um site institucional tradicional.",
      href: "#projeto-personalizado",
    },
  ],
  ctaPrefix: "Ainda não sabe qual escolher?",
  ctaLabel: "Fale com a W.DEV.",
  ctaMessage: "Olá! Não sei qual solução é ideal para o meu negócio e gostaria de conversar com a W.DEV.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                    CTA                                     */
/* -------------------------------------------------------------------------- */

export const ctaBand = {
  title: "Não sabe qual solução é ideal para o seu negócio?",
  body: "Explique o que você precisa. A W.DEV ajuda a encontrar uma estrutura adequada ao seu objetivo.",
  button: "Conversar pelo WhatsApp",
  message: "Olá! Gostaria de ajuda para escolher a solução ideal para o meu negócio.",
} as const;

/* -------------------------------------------------------------------------- */
/*                                    FAQ                                     */
/* -------------------------------------------------------------------------- */

export type ServicosFaqItem = { question: string; answer: string };

export const servicosFaq: { eyebrow: string; title: string; items: ServicosFaqItem[] } = {
  eyebrow: "FAQ",
  title: "Perguntas frequentes",
  items: [
    {
      question: "Vocês criam sites para qualquer tipo de negócio?",
      answer:
        "A W.DEV trabalha principalmente com pequenos negócios, empresas, comércios, profissionais autônomos e prestadores de serviços. Projetos específicos podem ser avaliados individualmente.",
    },
    {
      question: "Preciso fornecer os textos e imagens?",
      answer:
        "O conteúdo necessário deve ser definido durante o planejamento do projeto. A responsabilidade pela criação ou fornecimento de textos, imagens, identidade visual e outros materiais deve ser combinada antes do início do desenvolvimento.",
    },
    {
      question: "O domínio fica no meu nome?",
      answer:
        "Sim. O domínio deve ser registrado em nome do cliente. A W.DEV pode auxiliar no processo de registro e configuração.",
    },
    {
      question: "Posso contratar apenas uma Landing Page?",
      answer: "Sim. A Landing Page é uma opção para quem precisa começar com uma presença digital objetiva.",
    },
    {
      question: "Posso começar com um site menor e evoluir depois?",
      answer:
        "Sim. O projeto pode ser planejado pensando em futuras expansões, desde que isso seja tecnicamente adequado à estrutura escolhida.",
    },
    {
      question: "O preço pode mudar?",
      answer:
        "Os valores apresentados correspondem aos escopos descritos. Caso o projeto tenha necessidades diferentes ou funcionalidades adicionais, uma proposta personalizada será apresentada antes da contratação.",
    },
  ],
};
