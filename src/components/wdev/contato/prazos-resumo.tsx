import { Building2, Clock, Settings2 } from "lucide-react";
import { contatoPrazos } from "@/lib/contato-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const deadlineIcons = [Clock, Building2, Settings2];

/**
 * §23 — Resumo de prazos + nota honesta:
 * o prazo começa na data agendada e após o recebimento dos materiais.
 */
export function ContatoPrazos() {
  return (
    <section
      aria-labelledby="contato-prazos-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={contatoPrazos.eyebrow}
          title={contatoPrazos.title}
          id="contato-prazos-title"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {contatoPrazos.items.map((item, index) => {
            const Icon = deadlineIcons[index] ?? Clock;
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
          <p className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-400/10 bg-surface/40 px-6 py-5 text-center text-sm leading-relaxed text-slate-400">
            {contatoPrazos.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
