import {
  Code2,
  LayoutList,
  MessagesSquare,
  MonitorSmartphone,
  SearchCheck,
  Target,
  X,
} from "lucide-react";
import { expectativas, naoPrometemos } from "@/lib/sobre-content";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const expectationIcons = [
  MessagesSquare,
  LayoutList,
  MonitorSmartphone,
  Code2,
  SearchCheck,
  Target,
];

/** §18 — O que o cliente pode esperar: 6 cards. */
export function Expectativas() {
  return (
    <section aria-labelledby="expectativas-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={expectativas.eyebrow}
          title={expectativas.title}
          id="expectativas-title"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {expectativas.items.map((item, index) => {
            const Icon = expectationIcons[index] ?? Target;
            return (
              <li key={item.name}>
                <Reveal delay={index * 0.07} className="h-full">
                  <div
                    data-card-light
                    className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                      <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-50">{item.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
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

/** §19 — O que a W.DEV NÃO promete (transparência radical). */
export function NaoPrometemos() {
  return (
    <section
      aria-labelledby="nao-prometemos-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={naoPrometemos.eyebrow}
          title={naoPrometemos.title}
          id="nao-prometemos-title"
        />

        <Reveal delay={0.08}>
          <ul
            className="mt-10 grid gap-x-8 gap-y-3.5 rounded-2xl border border-slate-400/10 bg-surface/40 p-6 sm:grid-cols-2 sm:p-7"
            aria-label="Compromissos que a W.DEV não faz"
          >
            {naoPrometemos.items.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-400/5"
                >
                  <X className="h-3.5 w-3.5 text-slate-500" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-8 max-w-2xl text-pretty text-center text-base leading-relaxed text-slate-400">
            {naoPrometemos.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
