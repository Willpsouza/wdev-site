import { comparisonSection, howToChoose } from "@/lib/servicos-content";
import { waLink } from "@/lib/site-config";
import { ComparisonTable } from "../comparison-table";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/** Comparação direta entre os três serviços (tabela compartilhada com a Home). */
export function ServicesComparison() {
  return (
    <section
      id="comparacao"
      aria-labelledby="comparacao-servicos-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={comparisonSection.eyebrow}
          title={comparisonSection.title}
          subtitle={comparisonSection.subtitle}
          id="comparacao-servicos-title"
        />
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-5xl">
          <ComparisonTable />
        </Reveal>
      </div>
    </section>
  );
}

/** Ajuda o visitante a identificar qual serviço faz sentido para o caso dele. */
export function HowToChoose() {
  return (
    <section
      id="como-escolher"
      aria-labelledby="como-escolher-title"
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={howToChoose.eyebrow}
          title={howToChoose.title}
          id="como-escolher-title"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {howToChoose.options.map((option, index) => (
            <Reveal key={option.title} delay={index * 0.08} className="h-full">
              <article
                data-card-light
                className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-background/50 p-6 transition-colors hover:border-sky-400/30"
              >
                <h3 className="text-base font-semibold leading-snug text-slate-50">{option.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">{option.body}</p>
                <a
                  href={option.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
                  aria-label={`${option.title} Ver detalhes`}
                >
                  Ver detalhes
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <p className="text-sm text-slate-400">
            {howToChoose.ctaPrefix}{" "}
            <a
              href={waLink(howToChoose.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-300 underline-offset-4 hover:underline"
            >
              {howToChoose.ctaLabel}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
