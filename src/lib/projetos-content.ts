/**
 * W.DEV — Dados centralizados dos PROJETOS (portfólio e estudos de caso)
 * ----------------------------------------------------------------------
 * REGRA FUNDAMENTAL: este portfólio mostra apenas o que a W.DEV realmente
 * construiu. Nenhum resultado, cliente, usuário, métrica, tecnologia ou
 * avaliação inventada. Projeto real + produto funcionando + transparência.
 *
 * Como adicionar um projeto novo (ex.: os 2 em finalização):
 *   1. Preencha um novo objeto `Project` abaixo (tudo opcional, menos os
 *      campos de identificação) com SOMENTE informações confirmadas.
 *   2. Informações não confirmadas ficam fora — nunca são inventadas.
 *
 * Projetos de clientes: só publique com `client.authorization: true`
 * (autorização expressa para divulgação).
 */

export type ProjectCategory =
  | "Plataforma"
  | "Site"
  | "Landing Page"
  | "Institucional"
  | "Comércio"
  | "Serviços";

export type ProjectStatus = "Publicado" | "Em finalização";

export type ProjectImage = {
  /** Caminho a partir de /public */
  src: string;
  /** Descrição REAL do conteúdo da imagem (acessibilidade). */
  alt: string;
  /** Largura e altura nativas (evita layout shift). */
  width: number;
  height: number;
};

export type ProjectStructureItem = {
  name: string;
  count?: string;
  description: string;
};

/**
 * Conteúdo do estudo de caso. Cada bloco é renderizado somente se existir,
 * na ordem definida pelo componente CaseStudy.
 */
export type ProjectContent = {
  /** "Sobre o projeto" */
  about: string[];
  /** "Objetivo" — aparece dentro do bloco Sobre. */
  objective?: string[];
  /** "A proposta" — ideia central do projeto. */
  proposal?: {
    title: string;
    paragraphs: string[];
    examples?: { label: string; description?: string }[];
  };
  /** "Estrutura" — organização em categorias/seções/páginas. */
  structure?: {
    title: string;
    subtitle?: string;
    items: ProjectStructureItem[];
  };
  /** "Experiência do usuário" — como a pessoa usa. */
  experience?: {
    title: string;
    subtitle?: string;
    steps: { name: string; description: string }[];
  };
  /** "Responsividade". */
  responsive?: {
    title: string;
    paragraphs: string[];
  };
  /** "Privacidade" — apenas afirmações verificáveis no projeto real. */
  privacy?: {
    title: string;
    paragraphs: string[];
    note?: string;
  };
  /** "Tecnologia" — SOMENTE tecnologias confirmadas no código do projeto. */
  technology?: {
    title: string;
    note?: string;
    items: string[];
  };
  /** "O resultado" — sem métricas inventadas. */
  result?: {
    title: string;
    paragraphs: string[];
  };
  /** Galeria de screenshots reais. */
  gallery?: ProjectImage[];
};

export type Project = {
  slug: string;
  title: string;
  /** Categoria principal exibida no card (ex.: "Plataforma"). */
  category: ProjectCategory;
  /** "Projeto próprio" ou "Cliente". */
  type: "Projeto próprio" | "Cliente";
  status: ProjectStatus;
  /** Destaque: aparece primeiro na Home e na grade. */
  featured: boolean;
  /** Resumo curto (card). */
  description: string;
  /** Linha de dados reais (ex.: "32 ferramentas · 5 categorias"). */
  highlights?: string;
  url?: string;
  /** URL do site externo exibida ao usuário (ex.: toolium.com.br). */
  urlLabel?: string;
  image?: ProjectImage;
  /** Tecnologias confirmadas — nunca preencher por suposição. */
  technologies?: string[];
  content?: ProjectContent;
  /**
   * Dados de projeto de CLIENTE (futuro). Preencher somente com
   * autorização expressa de divulgação.
   */
  client?: {
    segment: string;
    logo?: string;
    authorization: boolean;
  };
  /** Mensagem pré-preenchida do WhatsApp do CTA do estudo de caso. */
  ctaMessage?: string;
  /** Imagem OG própria do projeto (1200x630). Padrão: card da marca W.DEV. */
  ogImage?: string;
};

/* -------------------------------------------------------------------------- */
/*                          COPY DA PÁGINA /PROJETOS                          */
/* -------------------------------------------------------------------------- */

export const projetosHero = {
  eyebrow: "Portfólio",
  titleA: "Projetos que saíram",
  titleB: "do papel.",
  subtitle:
    "Conheça alguns dos projetos desenvolvidos pela W.DEV e veja como ideias diferentes podem se transformar em experiências digitais profissionais.",
  cta: "Quero criar meu projeto",
  ctaMessage:
    "Olá! Vi os projetos da W.DEV e quero criar um projeto para o meu negócio.",
  microcopy: "Varginha — MG · Atendimento para todo o Brasil",
} as const;

export const projetosSection = {
  filtersLabel: "Filtrar projetos",
  gridNote:
    "Este portfólio cresce junto com a W.DEV: novos projetos entram aqui após a finalização — incluindo projetos de clientes, publicados sempre com autorização.",
  ownLabel: "Projeto próprio",
  clientLabel: "Cliente",
  viewProject: "Ver projeto",
  visitProject: "Visitar projeto",
  externalNote: "Abre em uma nova aba",
} as const;

/* -------------------------------------------------------------------------- */
/*                                PROJETO REAL                                */
/* -------------------------------------------------------------------------- */
/**
 * Toolium — projeto próprio da W.DEV, publicado e funcional.
 * Dados conferidos no site real em {data de implementação}: 32 ferramentas,
 * 5 categorias, gratuito, sem cadastro, funciona no navegador.
 * Tecnologias confirmadas no código do projeto: Next.js, React, Tailwind CSS.
 */
export const projects: Project[] = [
  {
    slug: "toolium",
    title: "Toolium",
    category: "Plataforma",
    type: "Projeto próprio",
    status: "Publicado",
    featured: true,
    description:
      "Plataforma com 32 ferramentas gratuitas organizadas em 5 categorias para resolver tarefas diretamente no navegador.",
    highlights: "32 ferramentas · 5 categorias · 100% gratuito · sem cadastro",
    url: "https://www.toolium.com.br/",
    urlLabel: "toolium.com.br",
    image: {
      src: "/projetos/toolium/home-desktop.webp",
      alt: "Página inicial do Toolium: título \"Ferramentas online gratuitas para facilitar sua rotina\", botões Explorar ferramentas e Ver categorias, e indicadores de 32 ferramentas, 5 categorias, 0 cadastros e custo R$ 0",
      width: 1440,
      height: 900,
    },
    technologies: ["Next.js", "React", "Tailwind CSS"],
    ctaMessage:
      "Olá! Vi o projeto Toolium no portfólio da W.DEV e gostaria de conversar sobre um projeto para o meu negócio.",
    ogImage: "/og/toolium-og.png",
    content: {
      about: [
        "O Toolium é um projeto próprio da W.DEV criado para reunir ferramentas online rápidas e fáceis de usar em um único lugar.",
        "A plataforma atualmente reúne 32 ferramentas gratuitas, distribuídas em 5 categorias, incluindo calculadoras, conversores, geradores, ferramentas de imagem e produtividade.",
      ],
      objective: [
        "O Toolium nasceu como um projeto próprio para reunir ferramentas úteis em uma plataforma simples, rápida e acessível.",
        "A proposta é permitir que o usuário encontre uma ferramenta, utilize-a imediatamente e obtenha seu resultado sem precisar criar uma conta ou instalar qualquer programa.",
      ],
      proposal: {
        title: "Uma ideia simples: resolver tarefas sem complicação.",
        paragraphs: [
          "O projeto foi pensado para transformar tarefas que normalmente exigiriam diferentes ferramentas em experiências rápidas dentro do navegador.",
        ],
        examples: [
          { label: "Calcular porcentagens" },
          { label: "Calcular juros" },
          { label: "Converter unidades" },
          { label: "Gerar QR Codes" },
          { label: "Gerar senhas" },
          { label: "Trabalhar com cores" },
          { label: "Comprimir imagens" },
          { label: "Realizar tarefas de produtividade" },
        ],
      },
      structure: {
        title: "Uma plataforma organizada para diferentes necessidades.",
        subtitle:
          "As cinco categorias atuais do Toolium, exatamente como estão na plataforma.",
        items: [
          {
            name: "Calculadoras",
            count: "10 ferramentas",
            description:
              "Ferramentas financeiras, matemáticas e relacionadas a datas.",
          },
          {
            name: "Conversores",
            count: "8 ferramentas",
            description:
              "Conversões de temperatura, comprimento, peso, volume, área, velocidade, moedas e tempo.",
          },
          {
            name: "Geradores",
            count: "6 ferramentas",
            description:
              "Ferramentas para geração de senhas, QR Code, Lorem Ipsum, nomes, hashes e cores.",
          },
          {
            name: "Imagem",
            count: "4 ferramentas",
            description:
              "Ferramentas para compressão, conversão e redimensionamento de imagens.",
          },
          {
            name: "Produtividade",
            count: "4 ferramentas",
            description:
              "Ferramentas como cronômetro, contador de palavras, conversor de fuso horário e checklist.",
          },
        ],
      },
      experience: {
        title: "Pensado para ser usado imediatamente.",
        steps: [
          {
            name: "Encontrar",
            description:
              "O usuário pode navegar pelas categorias ou utilizar a busca para encontrar a ferramenta desejada.",
          },
          {
            name: "Utilizar",
            description:
              "As ferramentas funcionam diretamente no navegador, sem necessidade de cadastro ou instalação.",
          },
          {
            name: "Resolver",
            description:
              "O objetivo é apresentar resultados rapidamente e permitir que o usuário continue sua tarefa.",
          },
        ],
      },
      responsive: {
        title: "Feito para funcionar onde você estiver.",
        paragraphs: [
          "O Toolium possui uma interface responsiva projetada para funcionar em celulares, tablets e computadores.",
        ],
      },
      privacy: {
        title: "Privacidade desde o desenho da plataforma.",
        paragraphs: [
          "Algumas ferramentas do Toolium foram projetadas para processar informações diretamente no navegador, evitando o envio desses dados para servidores.",
          "É o caso das ferramentas de imagem, por exemplo: a compressão, a conversão e o redimensionamento acontecem no próprio dispositivo do usuário.",
        ],
        note:
          "O Toolium mantém políticas de privacidade e cookies claras e acessíveis em seu site.",
      },
      technology: {
        title: "Construído pela W.DEV",
        note: "Tecnologias confirmadas no código do projeto.",
        items: ["Next.js", "React", "Tailwind CSS"],
      },
      result: {
        title: "O resultado",
        paragraphs: [
          "O Toolium está publicado e funcionando como uma plataforma própria da W.DEV, reunindo atualmente 32 ferramentas gratuitas em uma única experiência.",
        ],
      },
      gallery: [
        {
          src: "/projetos/toolium/home-desktop.webp",
          alt: "Página inicial do Toolium no computador, com o título Ferramentas online gratuitas para facilitar sua rotina e os indicadores 32 ferramentas, 5 categorias, 0 cadastros e custo R$ 0",
          width: 1440,
          height: 900,
        },
        {
          src: "/projetos/toolium/categorias.webp",
          alt: "Seção Explore por categoria do Toolium, com os cards Calculadoras, Conversores, Geradores, Imagem e Produtividade e a quantidade de ferramentas de cada um",
          width: 1440,
          height: 900,
        },
        {
          src: "/projetos/toolium/ferramenta-porcentagem.webp",
          alt: "Ferramenta Calculadora de Porcentagem do Toolium, com abas de porcentagem de um valor, aumento percentual e desconto percentual",
          width: 1440,
          height: 900,
        },
        {
          src: "/projetos/toolium/ferramentas.webp",
          alt: "Página Todas as ferramentas do Toolium, com a lista completa das 32 ferramentas agrupadas por categoria",
          width: 390,
          height: 844,
        },
        {
          src: "/projetos/toolium/home-mobile.webp",
          alt: "Página inicial do Toolium exibida em um celular, com layout adaptado à tela pequena",
          width: 390,
          height: 844,
        },
      ],
    },
  },
];

/* -------------------------------------------------------------------------- */
/*                            HELPERS DE ACESSO                               */
/* -------------------------------------------------------------------------- */

/**
 * PARTE 07 (§23): projeto de cliente só é público com autorização expressa
 * de divulgação (`client.authorization: true`). Projetos próprios são
 * sempre públicos. Usado na grade, no estudo de caso e no sitemap.
 */
export function isProjectPublic(project: Project): boolean {
  if (project.type === "Cliente") {
    return project.client?.authorization === true;
  }
  return true;
}

/** Projetos em destaque primeiro, depois por status; ordem estável. */
export function sortedProjects(): Project[] {
  return [...projects]
    .filter(isProjectPublic)
    .sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Filtros preparados para crescimento — só aparecem se tiverem conteúdo. */
export const projectFilters: { id: string; label: string; categories: ProjectCategory[] | null; ownOnly?: boolean }[] = [
  { id: "todos", label: "Todos", categories: null },
  { id: "sites", label: "Sites", categories: ["Site", "Institucional"] },
  { id: "landing-pages", label: "Landing Pages", categories: ["Landing Page"] },
  { id: "plataformas", label: "Plataformas", categories: ["Plataforma"] },
  { id: "institucionais", label: "Institucionais", categories: ["Institucional"] },
  { id: "comercio", label: "Comércio", categories: ["Comércio"] },
  { id: "servicos", label: "Serviços", categories: ["Serviços"] },
  { id: "propios", label: "Projetos próprios", categories: null, ownOnly: true },
];

/** IDs de filtros que possuem pelo menos 1 projeto. */
export function availableFilterIds(): string[] {
  return projectFilters
    .filter((f) => {
      if (f.id === "todos") return true;
      if (f.ownOnly) return projects.some((p) => p.type === "Projeto próprio");
      return projects.some((p) => f.categories?.includes(p.category));
    })
    .map((f) => f.id);
}
