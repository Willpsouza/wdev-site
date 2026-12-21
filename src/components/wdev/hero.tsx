import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hero, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";

/** Mockup em CSS puro: janela de navegador com uma landing page esquemática. */
function SitePreview() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-md rounded-xl border border-slate-400/10 bg-surface/70 shadow-2xl shadow-black/40 backdrop-blur-sm"
    >
      {/* Barra do navegador — primeiro ponto “ao vivo” (interface ativa) */}
      <div className="flex items-center gap-1.5 border-b border-slate-400/10 px-4 py-3">
        <span className="wdev-dot-pulse h-2.5 w-2.5 rounded-full bg-sky-400/90" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-surface-raised/80" />
      </div>
      {/* Conteúdo esquemático */}
      <div className="space-y-4 p-6">
        <div className="h-2.5 w-20 rounded-full bg-sky-400/60" />
        <div className="h-4 w-4/5 rounded-md bg-slate-700/80" />
        <div className="h-4 w-3/5 rounded-md bg-slate-700/60" />
        <div className="flex gap-3 pt-1">
          <div className="h-8 w-28 rounded-lg bg-sky-500/80" />
          <div className="h-8 w-24 rounded-lg border border-slate-600/80" />
        </div>
        <div className="grid grid-cols-3 gap-3 pt-3">
          <div className="h-16 rounded-lg border border-slate-400/5 bg-surface-raised/60" />
          <div className="h-16 rounded-lg border border-slate-400/5 bg-surface-raised/60" />
          <div className="h-16 rounded-lg border border-slate-400/5 bg-surface-raised/60" />
        </div>
        <div className="flex items-center justify-between rounded-lg border border-slate-400/5 bg-surface-raised/40 px-4 py-3">
          <div className="h-2.5 w-24 rounded-full bg-slate-700" />
          <div className="h-7 w-7 rounded-full bg-sky-500" />
        </div>
      </div>
    </div>
  );
}

/**
 * Hero com entrada em CSS puro (classe `.wdev-fade-up` em globals.css).
 * Não depende de JavaScript: mesmo sem hidratação, o conteúdo é exibido.
 * O escalonamento é feito com `animation-delay` inline.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-label="Apresentação da W.DEV"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* PARTE 13.8: fundo visual (luz ambiente + grade de linhas + spotlight
          com inércia) agora vem do sistema global em layout.tsx/globals.css —
          a grade fica atrás da luz do cursor, que a ilumina ao passar (§11). */}

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="text-center lg:text-left">
          <p
            className="wdev-fade-up inline-flex items-center rounded-full border border-slate-400/10 bg-slate-400/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"
            style={{ animationDelay: "0ms" }}
          >
            {hero.eyebrow}
          </p>

          <h1
            className="wdev-fade-up mt-6 text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
            style={{ animationDelay: "100ms" }}
          >
            {hero.titleA}{" "}
            <br />
            <span className="wdev-text-gradient">{hero.titleB}</span>
          </h1>

          <p
            className="wdev-fade-up mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0"
            style={{ animationDelay: "200ms" }}
          >
            {hero.subtitle}
          </p>

          <div
            className="wdev-fade-up mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            style={{ animationDelay: "300ms" }}
          >
            <Button
              asChild
              size="lg"
              className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 shadow-lg shadow-sky-500/0 transition-all duration-300 hover:bg-sky-400 hover:shadow-sky-500/25"
            >
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a W.DEV no WhatsApp"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {hero.primaryCta}
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
            >
              <a href={hero.secondaryHref}>{hero.secondaryCta}</a>
            </Button>
          </div>

          <p
            className="wdev-fade-up mt-5 text-sm text-slate-500"
            style={{ animationDelay: "400ms" }}
          >
            {hero.note}
          </p>
        </div>

        {/* Vitrine digital (ilustração esquemática) — profundidade + leve flutuação */}
        <div
          className="wdev-fade-up relative mx-auto hidden w-full max-w-md lg:block"
          style={{ animationDelay: "350ms" }}
        >
          {/* Luz ambiente atrás do mockup — profundidade controlada */}
          <div
            aria-hidden="true"
            className="absolute -inset-8 rounded-[2rem] bg-sky-500/[0.07] blur-2xl"
          />
          <div className="wdev-float relative">
            <SitePreview />
          </div>
          <div className="absolute -bottom-5 -left-6 rounded-lg border border-slate-400/10 bg-surface/90 px-4 py-2.5 shadow-lg shadow-black/30 backdrop-blur-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              {`vitrine digital`}
            </p>
            <p className="text-sm font-medium text-sky-300">O endereço que é seu</p>
          </div>
        </div>
      </div>

      {/* Indicador de rolagem: wrapper centraliza em flex (sem conflito de transform) */}
      <div className="absolute bottom-6 left-0 right-0 hidden justify-center md:flex">
        <a
          href="#problema"
          aria-label="Rolar para a próxima seção"
          className="wdev-fade-up text-slate-600 transition-colors hover:text-slate-300"
          style={{ animationDelay: "500ms" }}
        >
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
