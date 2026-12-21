import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { servicosFaq } from "@/lib/servicos-content";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { Faq } from "@/components/wdev/faq";
import { ServicosHero, ServicosIntro } from "@/components/wdev/servicos/hero";
import { ServiceBlocks } from "@/components/wdev/servicos/service-blocks";
import { Definitions } from "@/components/wdev/servicos/definitions";
import { Aftercare } from "@/components/wdev/servicos/aftercare";
import { ServicesComparison, HowToChoose } from "@/components/wdev/servicos/comparison";
import { CtaBand } from "@/components/wdev/servicos/cta-band";

/**
 * W.DEV — Página de Serviços (/servicos)
 * Fluxo: Hero → Introdução → Serviços (01–03) → Definições → Pós-entrega
 * → Custos adicionais → Comparação → Como escolher → CTA → FAQ.
 * Representa EXATAMENTE o conteúdo visível: sem avaliações, sem dados
 * inventados, sem promessas de resultado. Preços idênticos aos exibidos.
 */

export const metadata: Metadata = {
  title: "Criação de Sites e Landing Pages | W.DEV",
  description:
    "Criação de sites profissionais, landing pages e projetos personalizados para pequenos negócios. Veja o que está incluído, prazos e investimento.",
  keywords: [
    "criação de sites",
    "criação de landing pages",
    "sites profissionais",
    "site para pequenos negócios",
    "site institucional",
    "landing page preço",
    "desenvolvimento web para empresas",
    "sites Varginha",
    "site para comércio",
  ],
  alternates: {
    canonical: "/servicos",
  },
  openGraph: {
    title: "Criação de Sites e Landing Pages | W.DEV",
    description:
      "Landing pages, sites institucionais e projetos personalizados para pequenos negócios. Escopo claro, prazos reais e valores transparentes.",
    url: `${SITE_URL}/servicos`,
    siteName: "W.DEV",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og/main-og.png",
        width: 1200,
        height: 630,
        alt: "W.DEV — Seu negócio merece um site profissional. Criação de sites para pequenos negócios.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Criação de Sites e Landing Pages | W.DEV",
    description:
      "Landing pages, sites institucionais e projetos personalizados para pequenos negócios.",
    images: ["/og/main-og.png"],
  },
};

/**
 * Dados estruturados (schema.org) — apenas conteúdo real desta página.
 * As entidades (@id) conectam-se às da Home (organização e website).
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organizacao`,
      name: "W.DEV",
      description:
        "Criação de sites profissionais, landing pages e projetos web personalizados para pequenos negócios.",
      url: SITE_URL,
      founder: {
        "@type": "Person",
        name: "William",
        jobTitle: "Desenvolvedor Web",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Varginha",
        addressRegion: "MG",
        addressCountry: "BR",
      },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "W.DEV",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/servicos#webpage`,
      url: `${SITE_URL}/servicos`,
      name: "Criação de Sites e Landing Pages | W.DEV",
      description:
        "Criação de sites profissionais, landing pages e projetos personalizados para pequenos negócios. Veja o que está incluído, prazos e investimento.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
      breadcrumb: { "@id": `${SITE_URL}/servicos#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/servicos#breadcrumb`,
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
          name: "Serviços",
          item: `${SITE_URL}/servicos`,
        },
      ],
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/servicos#servico`,
      name: "Criação de sites e landing pages",
      serviceType: "Desenvolvimento web",
      provider: { "@id": `${SITE_URL}/#organizacao` },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Serviços W.DEV",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Landing Page",
            price: "597",
            priceCurrency: "BRL",
            itemOffered: {
              "@type": "Service",
              name: "Landing Page — página única profissional",
            },
          },
          {
            "@type": "Offer",
            name: "Site Institucional",
            price: "1497",
            priceCurrency: "BRL",
            itemOffered: {
              "@type": "Service",
              name: "Site Institucional — até 5 páginas",
            },
          },
          {
            "@type": "Offer",
            name: "Projeto Personalizado",
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: "1497",
              priceCurrency: "BRL",
            },
            itemOffered: {
              "@type": "Service",
              name: "Projeto Personalizado — solução conforme o escopo do projeto",
            },
          },
        ],
      },
    },
  ],
};

export default function ServicosPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <ServicosHero />
        <ServicosIntro />
        <ServiceBlocks />
        <Definitions />
        <Aftercare />
        <ServicesComparison />
        <HowToChoose />
        <CtaBand />
        <Faq
          items={servicosFaq.items}
          eyebrow={servicosFaq.eyebrow}
          title={servicosFaq.title}
          doubtMessage="Olá! Tenho uma dúvida sobre os serviços da W.DEV."
        />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
