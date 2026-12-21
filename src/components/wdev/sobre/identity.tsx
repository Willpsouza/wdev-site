import { BadgeCheck, Puzzle, ScanEye } from "lucide-react";
import {
  apresentacao,
  posicionamento,
  publico,
  simplicidade,
} from "@/lib/sobre-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const pillarIcons = [ScanEye, Puzzle, BadgeCheck];

/** §4 — Apresentação: quem está por trás da W.DEV. */
export function Apresentacao() {
  return (
    <section aria-labelledby="apresentacao-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={apresentacao.eyebrow} title={apresentacao.title} id="apresentacao-title" />
        <div className="mt-8 space-y-4">
          {apresentacao.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
              <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** §5 — Posicionamento + 3 pilares (Clareza, Funcionalidade, Profissionalismo). */
export function Posicionamento() {
  return (
    <section
      aria-labelledby="posicionamento-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={posicionamento.eyebrow}
          title={posicionamento.title}
          id="posicionamento-title"
        />

        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          {posicionamento.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
              <p className="text-pretty text-center text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {posicionamento.pillars.map((pillar, index) => {
            const Icon = pillarIcons[index] ?? ScanEye;
            return (
              <li key={pillar.name}>
                <Reveal delay={index * 0.1} className="h-full">
                  <div
                    data-card-light
                    className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                      <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-50">{pillar.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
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

/** §6 — Para quem é a W.DEV (públicos atendidos, reais e sem inflação). */
export function Publico() {
  return (
    <section aria-labelledby="publico-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <SectionHeading eyebrow={publico.eyebrow} title={publico.title} id="publico-title" />
        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
            {publico.text}
          </p>
        </Reveal>
        <Reveal delay={0.14}>
          <ul
            className="mt-8 flex flex-wrap justify-center gap-2.5"
            aria-label="Perfis de clientes atendidos pela W.DEV"
          >
            {publico.items.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-1.5 text-sm font-medium text-sky-200/90"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** §7 — Simples não significa básico + destaque. */
export function Simplicidade() {
  return (
    <section
      aria-labelledby="simplicidade-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={simplicidade.eyebrow} title={simplicidade.title} id="simplicidade-title" />
        <div className="mt-8 space-y-4">
          {simplicidade.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
              <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15}>
          <blockquote className="mt-10 rounded-2xl border-l-2 border-sky-400/60 bg-sky-400/[0.04] px-6 py-6 sm:px-8">
            <p className="text-balance text-lg font-medium leading-snug text-slate-50 sm:text-xl">
              {simplicidade.highlight}
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
