import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import {
  projetosHero,
  sortedProjects,
} from "@/lib/projetos-content";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { ProjetosHero } from "@/components/wdev/projetos/hero";
import { ProjectsGrid } from "@/components/wdev/projetos/projects-grid";

/**
 * W.DEV — Página de Projetos (/projetos)
 * Portfólio transparente: apenas projetos reais. O Toolium (projeto próprio,
 * publicado) aparece em destaque. Sem clientes, resultados ou avaliações
 * inventados. Filtros crescem junto com o portfólio.
 */

export const metadata: Metadata = {
  title: "Projetos e Portfólio de Sites | W.DEV",
  description:
    "Portfólio de projetos web da W.DEV: criação de sites, landing pages e plataformas. Veja projetos reais publicados, como o Toolium.",
  keywords: [
    "portfólio",
    "projetos web",
    "criação de sites",
    "W.DEV",
    "projetos de sites",
    "landing page exemplos",
    "desenvolvimento web portfólio",
    "sites Varginha",
  ],
  alternates: {
    canonical: "/projetos",
  },
  openGraph: {
    title: "Projetos e Portfólio de Sites | W.DEV",
    description:
      "Projetos web reais desenvolvidos pela W.DEV — criação de sites, landing pages e plataformas.",
    url: `${SITE_URL}/projetos`,
    siteName: "W.DEV",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: `${SITE_URL}/og/projetos-og.png`,
        width: 1200,
        height: 630,
        alt: "Portfólio da W.DEV: Projetos que saíram do papel, com o Toolium em destaque",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projetos e Portfólio de Sites | W.DEV",
    description:
      "Projetos web reais desenvolvidos pela W.DEV — criação de sites, landing pages e plataformas.",
    images: [`${SITE_URL}/og/projetos-og.png`],
  },
};

/**
 * Dados estruturados — CollectionPage com ItemList dos projetos reais
 * publicados nesta página. Sem avaliações nem métricas fictícias.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/projetos#webpage`,
      url: `${SITE_URL}/projetos`,
      name: "Projetos e Portfólio de Sites | W.DEV",
      description:
        "Portfólio de projetos web da W.DEV: criação de sites, landing pages e plataformas.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
      breadcrumb: { "@id": `${SITE_URL}/projetos#breadcrumb` },
      mainEntity: { "@id": `${SITE_URL}/projetos#itemlist` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/projetos#itemlist`,
      name: "Projetos desenvolvidos pela W.DEV",
      numberOfItems: sortedProjects().length,
      itemListElement: sortedProjects().map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/projetos/${project.slug}`,
        name: project.title,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/projetos#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projetos",
          item: `${SITE_URL}/projetos`,
        },
      ],
    },
  ],
};

export default function ProjetosPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <ProjetosHero />
        <section
          aria-label="Lista de projetos"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <ProjectsGrid projects={sortedProjects()} />
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
