import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { SobreHero } from "@/components/wdev/sobre/hero";
import {
  Apresentacao,
  Posicionamento,
  Publico,
  Simplicidade,
} from "@/components/wdev/sobre/identity";
import { Abordagem, Tecnologia } from "@/components/wdev/sobre/approach";
import { Transparencia, Prazos } from "@/components/wdev/sobre/transparency";
import {
  AgendaModel,
  SchedulingFlow,
  AvailabilityCta,
} from "@/components/wdev/sobre/agenda";
import { Expectativas, NaoPrometemos } from "@/components/wdev/sobre/expectations";
import {
  ProjetoProprio,
  Localizacao,
  ProcessoResumo,
} from "@/components/wdev/sobre/proof";
import { SobreFinalCta } from "@/components/wdev/sobre/final-cta";

/**
 * W.DEV — Página Sobre (/sobre) — Parte 05
 * Fluxo: Hero → Apresentação → Posicionamento → Público → Simplicidade
 * → Abordagem → Tecnologia → Transparência → Prazos → Agenda → Agendamento
 * → Disponibilidade → Expectativas → Não prometemos → Toolium → Localização
 * → Processo → CTA final.
 *
 * Comunicação = proximidade + profissionalismo + transparência + tecnologia
 * + organização. A página reflete EXATAMENTE a realidade da W.DEV: uma
 * pessoa real (William) por trás da marca — sem equipe, anos de experiência,
 * clientes ou resultados inventados. A agenda é organização, não escassez.
 */

const pageTitle = "Sobre a W.DEV | Criação de Sites Profissionais";
const pageDescription =
  "Conheça a W.DEV: criação de sites profissionais para pequenos negócios em todo o Brasil. Trabalho independente, processo claro e agenda organizada.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "sobre a W.DEV",
    "criação de sites",
    "criação de sites para pequenos negócios",
    "desenvolvedor web Varginha",
    "criação de sites Brasil",
    "web designer freelancer",
    "site para pequenos negócios",
  ],
  alternates: {
    canonical: "/sobre",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/sobre`,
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
    title: pageTitle,
    description: pageDescription,
    images: ["/og/main-og.png"],
  },
};

/**
 * Dados estruturados (schema.org) — apenas dados reais e visíveis na página.
 * Person: somente nome + função já publicada (Desenvolvedor Web). Sem cargos
 * adicionais, certificações, empresas anteriores, anos de experiência,
 * prêmios ou número de clientes inventados.
 * As entidades (@id) conectam-se às da Home e das outras páginas.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organizacao`,
      name: "W.DEV",
      description:
        "Marca independente de desenvolvimento web criada por William, em Varginha (MG), focada na criação de sites profissionais para pequenos negócios.",
      url: SITE_URL,
      founder: { "@id": `${SITE_URL}/sobre#william` },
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
      "@type": "Person",
      "@id": `${SITE_URL}/sobre#william`,
      name: "William",
      jobTitle: "Desenvolvedor Web",
      worksFor: { "@id": `${SITE_URL}/#organizacao` },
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
      "@type": "AboutPage",
      "@id": `${SITE_URL}/sobre#webpage`,
      url: `${SITE_URL}/sobre`,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
      mainEntity: { "@id": `${SITE_URL}/#organizacao` },
      breadcrumb: { "@id": `${SITE_URL}/sobre#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/sobre#breadcrumb`,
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
          name: "Sobre",
          item: `${SITE_URL}/sobre`,
        },
      ],
    },
  ],
};

export default function SobrePage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <SobreHero />
        <Apresentacao />
        <Posicionamento />
        <Publico />
        <Simplicidade />
        <Abordagem />
        <Tecnologia />
        <Transparencia />
        <Prazos />
        <AgendaModel />
        <SchedulingFlow />
        <AvailabilityCta />
        <Expectativas />
        <NaoPrometemos />
        <ProjetoProprio />
        <Localizacao />
        <ProcessoResumo />
        <SobreFinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
