import { MessagesSquare, PenTool, Code2, Rocket, CheckCheck } from "lucide-react";
import { processSteps } from "@/lib/site-config";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const icons = [MessagesSquare, PenTool, Code2, Rocket];

/** Processo: 4 etapas + microcopy. Transparência do início ao fim. */
export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="processo-title"
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={processSteps.eyebrow}
          title={processSteps.title}
          id="processo-title"
        />

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {processSteps.steps.map((step, index) => {
            const Icon = icons[index] ?? Rocket;
            const isLast = index === processSteps.steps.length - 1;
            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.1} className="h-full">
                  <div className="flex h-full flex-col">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-400/25 bg-sky-400/10">
                        <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                      </div>
                      {!isLast && (
                        <span
                          aria-hidden="true"
                          className="hidden h-px flex-1 bg-gradient-to-r from-sky-400/40 to-transparent lg:block"
                        />
                      )}
                    </div>
                    <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-sky-400">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-slate-50">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-12 inline-flex max-w-full items-center gap-2.5 rounded-full border border-slate-400/10 bg-slate-400/5 px-5 py-2.5 text-center text-sm font-medium text-slate-300">
            <CheckCheck className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
            {processSteps.microcopy}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
