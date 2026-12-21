import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { waLink } from "@/lib/site-config";
import { projetosHero } from "@/lib/projetos-content";
import { WhatsAppIcon } from "../icons";

/**
 * Hero da página /projetos.
 * Entrada em CSS puro (`.wdev-fade-up`) — conteúdo visível no HTML do
 * servidor; a animação não depende de JavaScript.
 */
export function ProjetosHero() {
  return (
    <section
      id="inicio-projetos"
      aria-label="Projetos da W.DEV"
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20"
    >
      {/* PARTE 13.8: fundo visual fornecido pelo sistema global (luz ambiente +
          grade de linhas + spotlight) — nenhuma decoração local necessária. */}

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p
          className="wdev-fade-up inline-flex items-center rounded-full border border-slate-400/10 bg-slate-400/5 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"
          style={{ animationDelay: "0ms" }}
        >
          {projetosHero.eyebrow}
        </p>

        <h1
          className="wdev-fade-up mt-6 text-balance text-4xl font-semibold leading-[1.12] tracking-tight text-slate-50 sm:text-5xl lg:text-[3.4rem]"
          style={{ animationDelay: "100ms" }}
        >
          {projetosHero.titleA}{" "}
          <span className="wdev-text-gradient">{projetosHero.titleB}</span>
        </h1>

        <p
          className="wdev-fade-up mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg"
          style={{ animationDelay: "200ms" }}
        >
          {projetosHero.subtitle}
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
              href={waLink(projetosHero.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Quero criar meu projeto — falar no WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {projetosHero.cta}
            </a>
          </Button>
        </div>

        <p
          className="wdev-fade-up mt-5 font-mono text-xs uppercase tracking-[0.16em] text-slate-500"
          style={{ animationDelay: "400ms" }}
        >
          {projetosHero.microcopy}
        </p>
      </div>
    </section>
  );
}

/** Breadcrumb visual (Início → Projetos → projeto), espelha o JSON-LD. */
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Trilha de navegação" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded transition-colors hover:text-slate-300"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "text-slate-300" : undefined}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
