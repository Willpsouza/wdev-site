import { contatoProcesso } from "@/lib/contato-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * Parte 09 (§11 + §12) — Processo comercial em 7 etapas.
 * Server Component, mesmo padrão visual do fluxo de agendamento de /sobre
 * (cards numerados, mono esmeralda) e da microcopy em pill da Home.
 * Comunica organização e cuidado — NUNCA escassez ou urgência artificial.
 */
export function ContatoProcesso() {
  return (
    <section
      id="processo-comercial"
      aria-labelledby="contato-processo-title"
      className="scroll-mt-24 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={contatoProcesso.eyebrow}
          title={contatoProcesso.title}
          id="contato-processo-title"
        />

        <Reveal>
          <p className="mx-auto mt-8 max-w-3xl text-pretty text-center text-base leading-relaxed text-slate-400 sm:text-lg">
            {contatoProcesso.text}
          </p>
        </Reveal>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {contatoProcesso.steps.map((step, index) => (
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

        {/* §12 — ideia central: qualidade em vez de volume, sem escassez. */}
        <Reveal delay={0.15}>
          <p className="mx-auto mt-12 inline-flex max-w-full items-center gap-2.5 rounded-full border border-slate-400/10 bg-slate-400/5 px-5 py-2.5 text-center text-sm font-medium text-slate-300">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            {contatoProcesso.highlight}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-center text-sm leading-relaxed text-slate-500">
            {contatoProcesso.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
