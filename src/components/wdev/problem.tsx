import { Quote, ArrowRight } from "lucide-react";
import { problem, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/**
 * Seção de problema: fala diretamente com a realidade do pequeno empresário.
 * 5 situações comuns + a resposta da marca fechando o grid.
 */
export function Problem() {
  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={problem.eyebrow}
          title={problem.title}
          subtitle={problem.body}
          id="problema-title"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problem.situations.map((situation, index) => (
            <Reveal key={situation} delay={index * 0.07} className="h-full">
              <figure
                data-card-light
                className="flex h-full flex-col rounded-xl border border-slate-400/10 bg-surface/50 p-6 transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out hover:border-slate-400/20 hover:bg-surface/70 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
              >
                <Quote
                  className="h-5 w-5 text-sky-400/70"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 flex-1 text-pretty text-base leading-relaxed text-slate-300">
                  “{situation}”
                </blockquote>
              </figure>
            </Reveal>
          ))}

          {/* Resposta da marca fechando a grade (6ª célula) */}
          <Reveal delay={0.35} className="h-full">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="É aí que a W.DEV entra — falar no WhatsApp"
              className="group flex h-full flex-col justify-between rounded-xl border border-sky-400/30 bg-gradient-to-b from-sky-400/10 to-sky-400/[0.03] p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-sky-400/50 hover:shadow-lg hover:shadow-sky-500/10 motion-safe:hover:-translate-y-1"
            >
              <WhatsAppIcon className="h-5 w-5 text-sky-300" />
              <p className="mt-4 text-xl font-semibold tracking-tight text-sky-100">
                {problem.answer}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300">
                Conversar agora
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
