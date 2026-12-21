import { Button } from "@/components/ui/button";
import { CalendarClock } from "lucide-react";
import { siteConfig, waLink } from "@/lib/site-config";
import { agenda, agendamento } from "@/lib/sobre-content";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * §12 + §13 + §17 — Modelo de agenda.
 * REGRA FUNDAMENTAL: a agenda organiza a capacidade de produção — NUNCA é
 * estratégia de escassez artificial. Comunicação = organização + planejamento.
 */
export function AgendaModel() {
  return (
    <section
      id="agenda"
      aria-labelledby="agenda-title"
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow={agenda.eyebrow} title={agenda.title} id="agenda-title" />

        <div className="mx-auto mt-8 max-w-3xl space-y-4">
          {agenda.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={index * 0.08}>
              <p className="text-pretty text-center text-base leading-relaxed text-slate-400 sm:text-lg">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Destaque central — período reservado, não fila. */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.07] to-background/60 px-6 py-10 text-center sm:px-12">
            <div
              aria-hidden="true"
              className="absolute -top-20 left-1/2 h-40 w-[26rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
            />
            <p className="relative text-balance text-xl font-semibold leading-snug text-slate-50 sm:text-2xl">
              {agenda.highlight}
            </p>
          </div>
        </Reveal>

        {/* Capacidade (sem número fixo) + diferencial da agenda. */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div
              data-card-light
              className="h-full rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6 sm:p-7"
            >
              <h3 className="text-lg font-semibold text-slate-50">{agenda.capacity.title}</h3>
              <div className="mt-3 space-y-3">
                {agenda.capacity.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-sm leading-relaxed text-slate-400">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="h-full rounded-2xl border border-sky-400/20 bg-sky-400/[0.04] p-6 sm:p-7">
              <h3 className="text-balance text-lg font-semibold text-slate-50">
                {agenda.differential.title}
              </h3>
              <div className="mt-3 space-y-3">
                {agenda.differential.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="text-sm leading-relaxed text-slate-400">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** §14 — Fluxo de agendamento em 6 etapas. */
export function SchedulingFlow() {
  return (
    <section aria-labelledby="agendamento-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={agendamento.eyebrow}
          title={agendamento.title}
          id="agendamento-title"
        />

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {agendamento.steps.map((step, index) => (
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
      </div>
    </section>
  );
}

/**
 * §15 + §16 — Disponibilidade real + CTAs da agenda.
 * A disponibilidade vem de `siteConfig.availability` (dados centralizados).
 * Sem data definida (`value: ""`), exibe a mensagem neutra
 * "Projetos mediante agendamento." — nunca uma data inventada.
 */
export function AvailabilityCta() {
  const { availability } = siteConfig;
  const hasDate = availability.enabled && availability.value.trim().length > 0;
  const statusText = hasDate
    ? `${availability.label}: ${availability.value}`
    : "Projetos mediante agendamento.";

  return (
    <section
      aria-labelledby="disponibilidade-title"
      className="border-t border-slate-400/5 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="rounded-3xl border border-slate-400/10 bg-slate-400/[0.03] px-6 py-10 text-center sm:px-12">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-400/10">
              <CalendarClock className="h-6 w-6 text-sky-300" aria-hidden="true" />
            </div>
            <h2
              id="disponibilidade-title"
              className="mt-5 text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
            >
              {agendamento.availabilityTitle}
            </h2>

            <p
              className="mx-auto mt-5 inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-5 py-2.5 text-sm font-medium text-sky-200"
              role="status"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {statusText}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
              >
                <a
                  href={waLink(agendamento.ctaAvailabilityMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Consultar disponibilidade pelo WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {agendamento.ctaAvailability}
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
              >
                <a
                  href={waLink(agendamento.ctaQuoteMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Solicitar orçamento pelo WhatsApp"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {agendamento.ctaQuote}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
