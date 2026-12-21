import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink, MapPin } from "lucide-react";
import { localizacao, processo, projetoProprio } from "@/lib/sobre-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/** §20 — Projeto próprio como prova: Toolium publicado + CTAs. */
export function ProjetoProprio() {
  return (
    <section aria-labelledby="projeto-proprio-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={projetoProprio.eyebrow}
              title={projetoProprio.title}
              id="projeto-proprio-title"
              align="left"
              className="max-w-none"
            />
            <div className="mt-6 space-y-4">
              {projetoProprio.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
                >
                  <a
                    href={projetoProprio.primaryHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Conhecer o Toolium — abre em uma nova aba"
                  >
                    {projetoProprio.primaryCta}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">({projetoProprio.externalNote})</span>
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
                >
                  <Link href={projetoProprio.secondaryHref}>{projetoProprio.secondaryCta}</Link>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <figure>
              <div className="overflow-hidden rounded-xl border border-slate-400/10 bg-surface">
                <div className="flex items-center gap-1.5 border-b border-slate-400/10 px-4 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="ml-3 truncate font-mono text-xs text-slate-500">
                    toolium.com.br
                  </span>
                </div>
                <Image
                  src={projetoProprio.image.src}
                  alt={projetoProprio.image.alt}
                  width={projetoProprio.image.width}
                  height={projetoProprio.image.height}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="sr-only">
                Screenshot real da página inicial do Toolium, projeto próprio da W.DEV.
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** §21 — Localização: Varginha → Brasil, sem endereço residencial. */
export function Localizacao() {
  return (
    <section
      aria-labelledby="localizacao-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10">
            <MapPin className="h-7 w-7 text-sky-300" aria-hidden="true" />
          </div>
        </Reveal>
        <SectionHeading
          eyebrow={localizacao.eyebrow}
          title={localizacao.title}
          id="localizacao-title"
          className="max-w-none"
        />
        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
            {localizacao.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/** §22 — Resumo do processo em 6 etapas. */
export function ProcessoResumo() {
  return (
    <section aria-labelledby="processo-resumo-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={processo.eyebrow}
          title={processo.title}
          id="processo-resumo-title"
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {processo.steps.map((step, index) => (
            <li key={step.position}>
              <Reveal delay={index * 0.07} className="h-full">
                <div
                  data-card-light
                  className="flex h-full gap-4 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6"
                >
                  <p
                    className="font-mono text-sm font-semibold text-sky-400"
                    aria-hidden="true"
                  >
                    {step.position}
                  </p>
                  <div>
                    <h3 className="text-base font-semibold text-slate-50">{step.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={0.15}>
          <p className="mt-8 text-center text-sm text-slate-500">{processo.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
