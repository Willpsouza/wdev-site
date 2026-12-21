import { Terminal } from "lucide-react";
import { abordagem, tecnologia } from "@/lib/sobre-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/** §8 — Como a W.DEV pensa um projeto: 4 pilares numerados. */
export function Abordagem() {
  return (
    <section
      aria-labelledby="abordagem-title"
      className="wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={abordagem.eyebrow} title={abordagem.title} id="abordagem-title" />

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {abordagem.pillars.map((pillar, index) => (
            <li key={pillar.position}>
              <Reveal delay={index * 0.1} className="h-full">
                <div
                  data-card-light
                  className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-background/60 p-6"
                >
                  <p
                    className="font-mono text-3xl font-semibold text-sky-400/80"
                    aria-hidden="true"
                  >
                    {pillar.position}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-slate-50">{pillar.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** §9 — Tecnologia: só o que é realmente utilizado. */
export function Tecnologia() {
  return (
    <section aria-labelledby="tecnologia-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow={tecnologia.eyebrow}
              title={tecnologia.title}
              id="tecnologia-title"
              align="left"
              className="max-w-none"
            />
            <div className="mt-6 space-y-4">
              {tecnologia.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
                  <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-slate-400/10 bg-background/60">
              <div className="flex items-center gap-2.5 border-b border-slate-400/10 px-5 py-3.5">
                <Terminal className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  {tecnologia.listIntro}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2.5 p-5" aria-label={tecnologia.listIntro}>
                {tecnologia.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center rounded-lg border border-slate-400/10 bg-slate-400/5 px-3.5 py-2 font-mono text-sm text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <p className="border-t border-slate-400/5 px-5 py-4 text-xs leading-relaxed text-slate-500">
                {tecnologia.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
