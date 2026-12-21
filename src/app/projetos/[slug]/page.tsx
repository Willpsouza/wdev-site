import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { getProjectBySlug, isProjectPublic, projects } from "@/lib/projetos-content";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { CaseStudy } from "@/components/wdev/projetos/case-study";

/**
 * W.DEV — Estudo de caso (/projetos/[slug])
 * Serve /projetos/toolium e os próximos projetos: basta adicionar os dados
 * do projeto em `src/lib/projetos-content.ts` e a página é gerada sozinha.
 * Sem Review/AggregateRating/avaliações/métricas fictícias.
 */

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects
    .filter((project) => project.content && isProjectPublic(project))
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — Projeto Web da W.DEV`;
  const description = project.description;
  const ogImage = project.ogImage ?? "/og/main-og.png";

  return {
    title,
    description,
    alternates: {
      canonical: `/projetos/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/projetos/${project.slug}`,
      siteName: "W.DEV",
      type: "website",
      locale: "pt_BR",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.type} da W.DEV`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  // Projeto inexistente, sem estudo de caso publicado ou sem autorização
  // de divulgação (§23) → 404 real.
  if (!project || !project.content || !isProjectPublic(project)) notFound();

  /**
   * Dados estruturados — apenas o que é real e visível nesta página.
   * CreativeWork representa o projeto autoral; sem Review/AggregateRating.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/projetos/${project.slug}#webpage`,
        url: `${SITE_URL}/projetos/${project.slug}`,
        name: `${project.title} — Projeto Web da W.DEV`,
        description: project.description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organizacao` },
        breadcrumb: {
          "@id": `${SITE_URL}/projetos/${project.slug}#breadcrumb`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}${project.ogImage ?? project.image?.src ?? "/og/main-og.png"}`,
        },
      },
      {
        "@type": "CreativeWork",
        "@id": `${SITE_URL}/projetos/${project.slug}#projeto`,
        name: project.title,
        headline: `${project.title} — ${project.type} · ${project.category}`,
        description: project.description,
        inLanguage: "pt-BR",
        url: project.url,
        creator: { "@id": `${SITE_URL}/#organizacao` },
        ...(project.image
          ? {
              image: {
                "@type": "ImageObject",
                url: `${SITE_URL}${project.image.src}`,
                description: project.image.alt,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/projetos/${project.slug}#breadcrumb`,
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
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projetos/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <CaseStudy project={project} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
