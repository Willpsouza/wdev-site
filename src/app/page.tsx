import { siteConfig, SITE_URL } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { Header } from "@/components/wdev/header";
import { Hero } from "@/components/wdev/hero";
import { Problem } from "@/components/wdev/problem";
import { Solution } from "@/components/wdev/solution";
import { Services } from "@/components/wdev/services";
import { Benefits } from "@/components/wdev/benefits";
import { Process } from "@/components/wdev/process";
import { Portfolio } from "@/components/wdev/portfolio";
import { Plans } from "@/components/wdev/plans";
import { Trust } from "@/components/wdev/trust";
import { Faq } from "@/components/wdev/faq";
import { FinalCta } from "@/components/wdev/final-cta";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";

/**
 * W.DEV — Home
 * Fluxo de conversão: Proposta → Problema → Solução → Serviços → Benefícios
 * → Processo → Projetos → Planos → Confiança → FAQ → WhatsApp.
 */

/**
 * Dados estruturados (schema.org).
 * Representam EXATAMENTE o conteúdo visível e verdadeiro do site:
 * sem avaliações, sem número de clientes, sem endereço além da cidade.
 * Telefonia omitida até a configuração do número real.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organizacao`,
      name: siteConfig.name,
      description:
        "Criação de sites profissionais, landing pages e projetos web personalizados para pequenos negócios.",
      url: SITE_URL,
      founder: {
        "@type": "Person",
        name: siteConfig.founder,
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
      name: siteConfig.name,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Criação de Sites Profissionais | W.DEV",
      description:
        "Criação de sites profissionais e landing pages para pequenos negócios. Sites modernos, rápidos e responsivos, com atendimento da W.DEV em todo o Brasil.",
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organizacao` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#servico`,
      name: "Criação de sites e landing pages",
      serviceType: "Desenvolvimento web",
      provider: { "@id": `${SITE_URL}/#organizacao` },
      areaServed: {
        "@type": "Country",
        name: "Brasil",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Planos W.DEV",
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
              name: "Projeto Personalizado — solução sob medida",
            },
          },
        ],
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <Hero />
        <Problem />
        <Solution />
        <Services />
        <Benefits />
        <Process />
        <Portfolio />
        <Plans />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
