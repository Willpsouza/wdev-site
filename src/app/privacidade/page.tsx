import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SITE_URL, siteConfig, waLink } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/json-ld";
import { privacidade } from "@/lib/contato-content";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppIcon } from "@/components/wdev/icons";
import { Reveal } from "@/components/wdev/reveal";

/**
 * W.DEV — Política de Privacidade (/privacidade) — Parte 06, §21.
 * Estrutura simples e transparente, em linguagem clara — sem fingir um
 * documento jurídico extenso. Reflete a realidade atual: este site não
 * armazena solicitações em banco de dados; o envio é concluído pelo WhatsApp.
 */

const pageTitle = "Política de Privacidade | W.DEV";
const pageDescription =
  "Como a W.DEV trata as informações enviadas pelo site: uso exclusivo para responder solicitações de contato e orçamento, sem armazenamento em banco de dados.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/privacidade",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/privacidade`,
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/privacidade#webpage`,
      url: `${SITE_URL}/privacidade`,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "pt-BR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${SITE_URL}/privacidade#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/privacidade#breadcrumb`,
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
          name: "Política de Privacidade",
          item: `${SITE_URL}/privacidade`,
        },
      ],
    },
  ],
};

export default function PrivacidadePage() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />
      <Header />
      <main id="conteudo" tabIndex={-1} className="flex-1">
        <section
          id="inicio-privacidade"
          aria-label="Política de Privacidade"
          className="relative overflow-hidden pt-32 pb-10 sm:pt-40 sm:pb-12"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <p className="wdev-fade-up inline-flex items-center rounded-full border border-slate-400/10 bg-slate-400/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
              Transparência
            </p>
            <h1
              className="wdev-fade-up mt-6 text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-slate-50 sm:text-5xl"
              style={{ animationDelay: "100ms" }}
            >
              {privacidade.title}
            </h1>
            <p
              className="wdev-fade-up mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              {privacidade.intro}
            </p>
          </div>
        </section>

        <section aria-label="Conteúdo da política" className="pb-20">
          <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
            {privacidade.sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 0.04}>
                <article className="rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6 sm:p-7">
                  <h2 className="text-lg font-semibold text-slate-50">{section.heading}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{section.body}</p>
                </article>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.07] to-background/60 px-6 py-10 text-center sm:px-10">
                <p className="mx-auto max-w-xl text-pretty text-sm leading-relaxed text-slate-300">
                  {privacidade.closing}
                </p>
                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button
                    asChild
                    size="lg"
                    className="h-12 bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
                  >
                    <a
                      href={waLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Falar com a W.DEV pelo WhatsApp — ${siteConfig.name}`}
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      {privacidade.ctaLabel}
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
                  >
                    <Link href="/contato">Ir para a página de contato</Link>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
