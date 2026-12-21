import { Check, Clock, Server, Sparkles } from "lucide-react";
import { waLink } from "@/lib/site-config";
import { serviceDetails, type ServiceDetail } from "@/lib/servicos-content";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";

/** Cartão lateral com prazo, investimento, bônus/notas e CTA de contratação. */
function ServiceAside({ service }: { service: ServiceDetail }) {
  const highlighted = Boolean(service.highlighted);

  return (
    <article
      aria-label={`Investimento e contratação — ${service.name}`}
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 sm:p-7",
        highlighted
          ? "border-sky-400/50 bg-gradient-to-b from-sky-400/[0.08] to-surface/60 shadow-xl shadow-sky-500/5"
          : "border-slate-400/10 bg-surface/50"
      )}
    >
      {service.badge ? (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-sky-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-950">
          {service.badge}
        </span>
      ) : null}

      {/* Prazo */}
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
        Prazo
      </p>
      <p className="mt-2 flex items-start gap-2 text-sm text-slate-300">
        <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
        <span>
          <span className="font-medium text-slate-50">{service.deadline}</span>
          {service.deadlineNote ? (
            <span className="block text-xs leading-relaxed text-slate-500">{service.deadlineNote}</span>
          ) : null}
        </span>
      </p>

      <hr className="my-5 border-slate-400/10" />

      {/* Investimento */}
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
        Investimento
      </p>
      <p className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span
          className={cn(
            "text-3xl font-bold tracking-tight",
            highlighted ? "text-sky-300" : "text-slate-50"
          )}
        >
          {service.priceLabel}
        </span>
        <span className="text-sm text-slate-500">{service.priceNote}</span>
      </p>
      <p className="mt-1 text-sm text-slate-400">{service.installment}</p>

      {/* Bônus (Site Institucional) */}
      {service.bonus ? (
        <>
          <hr className="my-5 border-slate-400/10" />
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-sky-300">
            {service.bonusLabel}
          </p>
          <ul className="mt-3 space-y-2.5" aria-label={`Bônus do plano ${service.name}`}>
            {service.bonus.map((bonus) => (
              <li key={bonus} className="flex items-start gap-2.5 text-sm font-medium text-sky-200">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span className="leading-snug">{bonus}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}

      {/* Notas de transparência (domínio e hospedagem) */}
      {service.notes ? (
        <div className="mt-5 space-y-2.5 border-t border-slate-400/10 pt-4">
          {service.notes.map((note) => (
            <p
              key={note.slice(0, 24)}
              className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500"
            >
              <Server className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {note}
            </p>
          ))}
        </div>
      ) : null}

      {/* Observação de escopo (Projeto Personalizado) */}
      {service.scopeNote ? (
        <p className="mt-5 rounded-lg border border-sky-400/20 bg-sky-400/5 px-4 py-3 text-xs leading-relaxed text-sky-200/90">
          {service.scopeNote}
        </p>
      ) : null}

      <a
        href={waLink(service.ctaMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${service.ctaLabel} — pelo WhatsApp`}
        className={cn(
          "mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors",
          highlighted
            ? "bg-sky-500 text-slate-950 hover:bg-sky-400"
            : "border border-slate-400/15 bg-transparent text-slate-50 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
        )}
      >
        <WhatsAppIcon className="h-4 w-4" />
        {service.ctaLabel}
      </a>
    </article>
  );
}

/** Seção detalhada de um serviço: descrição, para quem é, estrutura e o que inclui. */
function ServiceBlock({ service, index }: { service: ServiceDetail; index: number }) {
  const tinted = index === 1; // Site Institucional ganha fundo destacado (oferta principal)

  return (
    <section
      id={service.id}
      aria-labelledby={`${service.id}-title`}
      className={cn(
        "scroll-mt-24 py-16 sm:py-20",
        tinted && "wdev-band"
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          {/* Coluna esquerda: apresentação do serviço */}
          <div>
            <Reveal>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400">
                Serviço {service.number}
              </p>
              <h2
                id={`${service.id}-title`}
                className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
              >
                {service.name}
              </h2>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-400">
                {service.description}
              </p>
            </Reveal>

            {/* Ideal para */}
            <Reveal delay={0.05} className="mt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
                {service.idealForLabel}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={service.idealForLabel}>
                {service.idealFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-slate-400/10 bg-surface/60 px-3.5 py-1.5 text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Estrutura */}
            <Reveal delay={0.1} className="mt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
                {service.structureLabel}
              </p>
              {service.structureIntro ? (
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                  {service.structureIntro}
                </p>
              ) : null}
              {service.structure.length > 0 ? (
                <ul
                  className="mt-3 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-2"
                  aria-label={`${service.structureLabel} do ${service.name}`}
                >
                  {service.structure.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>

            {/* Inclui */}
            <Reveal delay={0.15} className="mt-8">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
                {service.includesLabel}
              </p>
              <ul
                className="mt-3 grid max-w-xl gap-x-6 gap-y-2 sm:grid-cols-2"
                aria-label={`O que está incluído no ${service.name}`}
              >
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Coluna direita: prazo, investimento e contratação */}
          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:self-start">
            <ServiceAside service={service} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** As três ofertas detalhadas: Landing Page, Site Institucional e Projeto Personalizado. */
export function ServiceBlocks() {
  return (
    <div aria-label="Serviços oferecidos pela W.DEV">
      {serviceDetails.map((service, index) => (
        <ServiceBlock key={service.id} service={service} index={index} />
      ))}
    </div>
  );
}
