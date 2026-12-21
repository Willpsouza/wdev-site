import { Button } from "@/components/ui/button";
import { CalendarClock } from "lucide-react";
import { siteConfig, waLink } from "@/lib/site-config";
import { contatoAgenda } from "@/lib/contato-content";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * §22 — Agenda após o formulário.
 * A disponibilidade vem de `siteConfig.availability` (mesma fonte da /sobre).
 * value vazio → mensagem neutra "Projetos mediante agendamento.".
 * NUNCA inventar datas. NUNCA escassez artificial.
 */
export function ContatoAgenda() {
  const { availability } = siteConfig;
  const hasDate = availability.enabled && availability.value.trim().length > 0;
  const statusText = hasDate
    ? `${availability.label}: ${availability.value}`
    : "Projetos mediante agendamento.";

  return (
    <section aria-labelledby="contato-agenda-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={contatoAgenda.eyebrow}
          title={contatoAgenda.title}
          id="contato-agenda-title"
        />

        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-center text-base leading-relaxed text-slate-400 sm:text-lg">
            {contatoAgenda.text}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 rounded-3xl border border-slate-400/10 bg-slate-400/[0.03] px-6 py-10 text-center sm:px-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10">
              <CalendarClock className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </div>

            <p
              className="mx-auto mt-6 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-5 py-2.5 text-sm font-medium text-sky-200"
              role="status"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {statusText}
            </p>

            <div className="mt-8">
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
              >
                <a
                  href={waLink(contatoAgenda.ctaMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Consultar disponibilidade pelo WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {contatoAgenda.ctaLabel}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
