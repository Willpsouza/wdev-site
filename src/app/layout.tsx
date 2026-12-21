import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SITE_URL, siteConfig } from "@/lib/site-config";
import { AmbientBackground, AmbientOverlay } from "@/components/wdev/ambient";
import { PointerFX } from "@/components/wdev/visual-effects";
import { ScrollProgress } from "@/components/wdev/scroll-progress";
import { BackToTop } from "@/components/wdev/back-to-top";

/* Restyle: Inter para o corpo, Plus Jakarta Sans para os títulos (display)
   e Geist Mono preservado para os rótulos técnicos (eyebrows, prices meta). */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = "Criação de Sites Profissionais | W.DEV";
const siteDescription =
  "Criação de sites profissionais e landing pages para pequenos negócios. Sites modernos, rápidos e responsivos, com atendimento da W.DEV em todo o Brasil.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "criação de sites",
    "criação de sites profissionais",
    "landing page",
    "site para pequenos negócios",
    "desenvolvimento web",
    "sites Varginha",
    "sites Minas Gerais",
    "site para comércio",
    "site institucional",
  ],
  authors: [{ name: "William — W.DEV" }],
  creator: "W.DEV",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/wdev-icon.svg",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: SITE_URL,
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
    title: siteTitle,
    description: siteDescription,
    images: ["/og/main-og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Google Search Console — PARTE 07 (§13).
 * PENDÊNCIA REAL: a verificação ainda NÃO foi feita. Quando William criar a
 * propriedade no Search Console, adicionar aqui o meta de verificação
 * fornecido pelo Google (em `metadata.verification.other["google-site-verification"]`).
 * NÃO inventar código de verificação.
 */

const gaMeasurementId = /^[A-Za-z0-9-]+$/.test(siteConfig.analytics.googleAnalyticsId)
  ? siteConfig.analytics.googleAnalyticsId
  : "";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jakarta.variable} ${geistMono.variable} antialiased bg-background text-slate-50`}
      >
        {/*
          VISUAL SYSTEM (ordem de pintura em globals.css):
          1. AmbientBackground  aurora (orbes sky/índigo) + grade + ruído (z-0)
          2. PointerFX          spotlight do cursor com inércia (fixed z-0)
          3. AmbientOverlay     vinheta + grain cinematográfico (fixed z-40)
          As páginas montam seu conteúdo em `relative z-10` — o spotlight
          ilumina o ambiente ATRÁS do conteúdo; a vinheta/grain ficam por cima
          (pointer-events: none). Touch não acende efeitos de mouse.
        */}
        <AmbientBackground />
        <PointerFX />
        <AmbientOverlay />
        {/*
          Skip link (WCAG 2.4.1): primeiro elemento focalizável da página.
          Visível apenas ao focar (Tab); salta direto para <main id="conteudo">.
        */}
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-slate-950 focus:shadow-lg focus:shadow-sky-500/30 focus:outline-none"
        >
          Pular para o conteúdo
        </a>
        {children}
        <ScrollProgress />
        <BackToTop />
        <Toaster />
        {/*
          Google Analytics — PARTE 07 (§12).
          Arquitetura pronta: o script só é injetado quando um Measurement ID
          real estiver preenchido em siteConfig.analytics.googleAnalyticsId.
          Enquanto vazio, NADA é carregado — nenhum ID fictício.
        */}
        {gaMeasurementId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
