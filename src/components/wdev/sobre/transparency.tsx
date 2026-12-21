import { Building2, Clock, ListChecks, Settings2, ShieldCheck, Tag, Zap } from "lucide-react";
import { prazos, transparencia } from "@/lib/sobre-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const principleIcons = [ListChecks, Tag, Clock, ShieldCheck];
const deadlineIcons = [Zap, Building2, Settings2];

/** §10 — Transparência: 4 princípios. */
export function Transparencia() {
  return (
    <section
      aria-labelledby="transparencia-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={transparencia.eyebrow}
          title={transparencia.title}
          id="transparencia-title"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {transparencia.principles.map((principle, index) => {
            const Icon = principleIcons[index] ?? ShieldCheck;
            return (
              <li key={principle.name}>
                <Reveal delay={index * 0.08} className="h-full">
                  <div
                    data-card-light
                    className="flex h-full gap-4 rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                      <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-50">{principle.name}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** §11 — Prazos por tipo de projeto + condições honestas. */
export function Prazos() {
  return (
    <section aria-labelledby="prazos-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={prazos.eyebrow} title={prazos.title} id="prazos-title" />

        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-center text-base leading-relaxed text-slate-400 sm:text-lg">
            {prazos.paragraphs[0]}
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {prazos.items.map((item, index) => {
            const Icon = deadlineIcons[index] ?? Zap;
            return (
              <li key={item.name}>
                <Reveal delay={index * 0.1} className="h-full">
                  <div
                    data-card-light
                    className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6 text-center"
                  >
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                      <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-mono text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-balance text-xl font-semibold text-slate-50">
                      {item.timeframe}
                    </p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={0.15}>
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-400/10 bg-surface/40 p-6 sm:p-7">
            <ul className="space-y-3" aria-label="Condições dos prazos">
              {prazos.notes.map((note) => (
                <li key={note.slice(0, 24)} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                  <span
                    aria-hidden="true"
                    className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                  />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
