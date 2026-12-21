import { aftercare, extraCosts } from "@/lib/servicos-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * Pós-entrega (o que está incluído depois do site pronto) e
 * transparência sobre custos que podem existir além do escopo.
 */
export function Aftercare() {
  return (
    <>
      {/* E depois que o site fica pronto? */}
      <section
        id="pos-entrega"
        aria-labelledby="pos-entrega-title"
        className="scroll-mt-24 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={aftercare.eyebrow}
            title={aftercare.title}
            subtitle={aftercare.body}
            id="pos-entrega-title"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {aftercare.blocks.map((block, index) => (
              <Reveal key={block.title} delay={index * 0.08} className="h-full">
                <article
                  data-card-light
                  className="h-full rounded-2xl border border-slate-400/10 bg-surface/50 p-6 transition-colors hover:border-slate-400/20"
                >
                  <h3 className="text-base font-semibold text-slate-50">{block.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{block.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* O que pode gerar custos adicionais? */}
      <section
        id="custos-adicionais"
        aria-labelledby="custos-adicionais-title"
        className="scroll-mt-24 wdev-band py-20 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            eyebrow={extraCosts.eyebrow}
            title={extraCosts.title}
            subtitle={extraCosts.body}
            id="custos-adicionais-title"
          />

          <Reveal delay={0.1} className="mt-10">
            <ul className="flex flex-wrap justify-center gap-2.5" aria-label="Exemplos de recursos que podem gerar custos adicionais">
              {extraCosts.examples.map((example) => (
                <li
                  key={example}
                  className="rounded-full border border-slate-400/10 bg-background/60 px-4 py-2 text-sm text-slate-300"
                >
                  {example}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </>
  );
}
