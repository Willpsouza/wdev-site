import { Info } from "lucide-react";
import { definitions } from "@/lib/servicos-content";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * Definições claras dos recursos incluídos: SEO básico, responsivo,
 * WhatsApp, Instagram, formulário e Google Analytics. Sem jargão, sem promessas.
 */
export function Definitions() {
  return (
    <section
      id="definicoes"
      aria-labelledby="definicoes-title"
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={definitions.eyebrow}
          title={definitions.title}
          subtitle={definitions.subtitle}
          id="definicoes-title"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {definitions.items.map((item, index) => (
            <Reveal
              key={item.question}
              delay={index * 0.06}
              className={cn("h-full", index === 0 && "md:col-span-2")}
            >
              <article
                data-card-light
                className="h-full rounded-2xl border border-slate-400/10 bg-background/50 p-6 sm:p-7"
              >
                <h3 className="text-lg font-semibold leading-snug text-slate-50">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.body}</p>

                {item.bullets ? (
                  <ul
                    className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2"
                    aria-label={`Itens considerados em "${item.question}"`}
                  >
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 rounded-lg border border-slate-400/5 bg-surface/50 px-3 py-2 text-xs text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                        />
                        <span className="leading-snug">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {item.note ? (
                  <p className="mt-4 flex items-start gap-2.5 rounded-lg border border-sky-400/20 bg-sky-400/5 px-4 py-3 text-xs leading-relaxed text-sky-100/80">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" aria-hidden="true" />
                    {item.note}
                  </p>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
