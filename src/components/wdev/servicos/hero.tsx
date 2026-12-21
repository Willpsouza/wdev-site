import Link from "next/link";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/site-config";
import { servicosHero, servicosIntro } from "@/lib/servicos-content";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";

/**
 * Hero da página de Serviços.
 * Entrada em CSS puro (classe `.wdev-fade-up`) — o conteúdo é visível no HTML
 * do servidor e a animação não depende de JavaScript.
 */
export function ServicosHero() {
  return (
    <section
      id="inicio-servicos"
      aria-label="Serviços da W.DEV"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20"
    >
      {/* PARTE 13.8: fundo visual fornecido pelo sistema global (luz ambiente +
          grade de linhas + spotlight) — nenhuma decoração local necessária. */}

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p
          className="wdev-fade-up inline-flex items-center rounded-full border border-slate-400/10 bg-slate-400/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"
          style={{ animationDelay: "0ms" }}
        >
          {servicosHero.eyebrow}
        </p>

        <h1
          className="wdev-fade-up mt-6 text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
          style={{ animationDelay: "100ms" }}
        >
          {servicosHero.titleA} <span className="wdev-text-gradient">{servicosHero.titleB}</span>
        </h1>

        <p
          className="wdev-fade-up mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {servicosHero.subtitle}
        </p>

        <div
          className="wdev-fade-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <Button
            asChild
            size="lg"
            className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a W.DEV no WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {servicosHero.primaryCta}
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
          >
            <Link href={servicosHero.secondaryHref}>{servicosHero.secondaryCta}</Link>
          </Button>
        </div>

        <p
          className="wdev-fade-up mt-5 font-mono text-xs uppercase tracking-[0.16em] text-slate-500"
          style={{ animationDelay: "400ms" }}
        >
          {servicosHero.microcopy}
        </p>
      </div>
    </section>
  );
}

/** Introdução: projetos proporcionais ao objetivo de cada cliente. */
export function ServicosIntro() {
  return (
    <section aria-labelledby="servicos-intro-title" className="py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <h2
            id="servicos-intro-title"
            className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
          >
            {servicosIntro.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-6 space-y-4 text-center">
          {servicosIntro.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-pretty leading-relaxed text-slate-400">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
