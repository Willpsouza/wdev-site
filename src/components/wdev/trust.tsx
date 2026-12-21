import { ShieldCheck } from "lucide-react";
import { trust } from "@/lib/site-config";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

/**
 * Seção de confiança baseada em transparência (sem depoimentos fictícios).
 * Serve como destino da âncora "Sobre" do menu.
 */
export function Trust() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute -right-32 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-sky-500/[0.06] blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <SectionHeading
          eyebrow={trust.eyebrow}
          title={trust.title}
          id="sobre-title"
          className="max-w-none"
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10">
            <ShieldCheck className="h-7 w-7 text-sky-300" aria-hidden="true" />
          </div>
        </Reveal>

        <div className="mt-8 space-y-4">
          {trust.paragraphs.map((paragraph) => (
            <Reveal key={paragraph.slice(0, 24)}>
              <p className="text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <ul
            className="mt-8 flex flex-wrap justify-center gap-2.5"
            aria-label="O que você encontra na W.DEV"
          >
            {trust.chips.map((chip) => (
              <li
                key={chip}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/5 px-4 py-1.5 text-sm font-medium text-sky-200/90"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                {chip}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
