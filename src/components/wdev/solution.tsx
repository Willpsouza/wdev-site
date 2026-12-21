import { ArrowRight } from "lucide-react";
import { solution, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/** Solução: a proposta de valor — site na medida certa, sem complicação. */
export function Solution() {
  return (
    <section
      id="solucao"
      aria-labelledby="solucao-title"
      className="relative scroll-mt-24 overflow-hidden wdev-band py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-sky-500/[0.07] blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow={solution.eyebrow}
          title={solution.title}
          id="solucao-title"
          className="max-w-none"
        />

        <div className="mt-6 space-y-4 text-left">
          {solution.paragraphs.map((paragraph) => (
            <Reveal key={paragraph.slice(0, 24)}>
              <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <a
            href={waLink(solution.ctaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Quero criar meu site — falar no WhatsApp"
            className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg wdev-cta bg-sky-500 px-7 text-base font-medium text-slate-950 shadow-lg shadow-sky-500/0 transition-[background-color,box-shadow,transform] duration-300 hover:bg-sky-400 hover:shadow-sky-500/25 motion-safe:active:scale-[0.98]"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {solution.cta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
