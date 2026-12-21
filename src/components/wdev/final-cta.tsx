import { finalCta, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/** CTA final de conversão: WhatsApp como caminho principal. */
export function FinalCta() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* PARTE 13.8: a grade vem do sistema global; o brilho local permanece
          como luz de palco do CTA de fechamento (ênfase deliberada). */}
      <div
        aria-hidden="true"
        className="absolute -bottom-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow={finalCta.eyebrow}
          title={finalCta.title}
          id="contato-title"
          className="max-w-none"
        />

        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
            {finalCta.body}
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a W.DEV no WhatsApp"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg wdev-cta bg-sky-500 px-7 text-base font-medium text-slate-950 shadow-lg shadow-sky-500/0 transition-[background-color,box-shadow,transform] duration-300 hover:bg-sky-400 hover:shadow-sky-500/25 motion-safe:active:scale-[0.98] sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {finalCta.primaryCta}
            </a>
            <a
              href={finalCta.secondaryHref}
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-slate-400/15 bg-transparent px-7 text-base text-slate-200 transition-colors hover:bg-slate-400/5 hover:text-slate-50 sm:w-auto"
            >
              {finalCta.secondaryCta}
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.24}>
          <p className="mt-6 text-sm text-slate-500">{finalCta.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
