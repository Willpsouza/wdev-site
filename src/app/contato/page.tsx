import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { ContatoHero } from "@/components/wdev/contato/hero";
import { ContactOptions } from "@/components/wdev/contato/contact-options";
import { OrcamentoSection } from "@/components/wdev/contato/orcamento-form";
import { ContatoProcesso } from "@/components/wdev/contato/processo";
import { ContatoAgenda } from "@/components/wdev/contato/agenda-cta";
import { ContatoPrazos } from "@/components/wdev/contato/prazos-resumo";
import { ContatoFaq } from "@/components/wdev/contato/faq";
import { ContatoFinalCta } from "@/components/wdev/contato/final-cta";

/**
 * W.DEV — Página Contato (/contato) — Parte 06
 * Fluxo: Hero → Duas formas de contato → Formulário de orçamento
 * (#orcamento: triagem + resumo + WhatsApp) → Processo comercial (7 etapas,
 * Parte 09 §11) → Agenda → Prazos → FAQ → CTA final.
 *
 * Regras: o formulário não é barreira (WhatsApp direto sempre disponível);
 * nenhum dado é enviado a servidor hoje — o envio é concluído pelo WhatsApp
 * com mensagem estruturada; a agenda é organização, não escassez;
 * nenhuma urgência falsa, nenhum dado inventado.
 */

const pageTitle = "Contato | Criação de Sites Profissionais | W.DEV";
const pageDescription =
  "Fale com a W.DEV e solicite um orçamento de criação de sites para pequenos negócios. Atendimento remoto em todo o Brasil, a partir de Varginha — MG.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "contato W.DEV",
    "orçamento de site",
    "criação de sites",
    "criação de sites para pequenos negócios",
    "solicitar orçamento site",
    "criação de sites Brasil",
    "site para pequenos negócios",
  ],
  alternates: {
    canonical: "/contato",
  },
  openGraph: {
    title: "Fale com a W.DEV",
    description:
      "Conte sobre seu projeto e descubra como podemos criar uma presença digital profissional para o seu negócio.",
    url: `${SITE_URL}/contato`,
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
    title: "Fale com a W.DEV",
    description:
      "Conte sobre seu projeto e descubra como podemos criar uma presença digital profissional para o seu negócio.",
    images: ["/og/main-og.png"],
  },
};

/**
 * Dados estruturados (schema.org) — §30.
 * ContactPage + BreadcrumbList + ProfessionalService (entidade compartilhada
 * com as demais páginas). Sem Review, AggregateRating, telefone inventado
 * ou endereço residencial.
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
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contato#webpage`,
      url: `${SITE_URL}/contato`,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
      breadcrumb: { "@id": `${SITE_URL}/contato#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/contato#breadcrumb`,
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
          name: "Contato",
          item: `${SITE_URL}/contato`,
        },
      ],
    },
  ],
};

export default function ContatoPage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <ContatoHero />
        <ContactOptions />
        <OrcamentoSection />
        <ContatoProcesso />
        <ContatoAgenda />
        <ContatoPrazos />
        <ContatoFaq />
        <ContatoFinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
