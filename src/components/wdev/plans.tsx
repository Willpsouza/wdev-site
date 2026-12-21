import { Check, Clock, Server } from "lucide-react";
import {
  plans,
  plansSection,
  waLink,
  type Plan,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ComparisonTable } from "./comparison-table";

function PlanCard({ plan, delay }: { plan: Plan; delay: number }) {
  const highlighted = Boolean(plan.highlighted);

  return (
    <Reveal delay={delay} className="h-full">
      <article
        data-card-light={highlighted ? undefined : true}
        className={cn(
          "relative flex h-full flex-col rounded-2xl border p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out sm:p-7",
          highlighted
            ? "wdev-border-beam wdev-plan-featured border-sky-400/30 bg-gradient-to-b from-sky-400/[0.08] to-surface/60 shadow-xl shadow-sky-500/15 hover:shadow-xl hover:shadow-sky-500/25 motion-safe:hover:-translate-y-1 lg:z-10 lg:scale-[1.03]"
            : "border-slate-400/10 bg-surface/50 hover:border-slate-400/20 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
        )}
      >
        {plan.badge ? (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-950 shadow-lg shadow-sky-500/30">
            {plan.badge}
          </span>
        ) : null}

        <header>
          <p
            className={cn(
              "font-mono text-[11px] font-medium uppercase tracking-[0.2em]",
              highlighted ? "text-sky-300" : "text-slate-500"
            )}
          >
            {plan.position}
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-50">{plan.name}</h3>

          <div className="mt-4">
            <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span
                className={cn(
                  "text-3xl font-bold tracking-tight",
                  highlighted ? "text-sky-300" : "text-slate-50"
                )}
              >
                {plan.priceLabel}
              </span>
              <span className="text-sm text-slate-500">{plan.priceNote}</span>
            </p>
            <p className="mt-1 text-sm text-slate-400">{plan.installment}</p>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">{plan.description}</p>

          <p className="mt-3 text-sm text-slate-400">
            <Clock className="mr-1.5 inline h-4 w-4 text-sky-400" aria-hidden="true" />
            Prazo: <span className="font-medium text-slate-200">{plan.deadline}</span>
          </p>
          {plan.deadlineNote ? (
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{plan.deadlineNote}</p>
          ) : null}
        </header>

        <hr className="my-5 border-slate-400/10" />

        <div className="flex-1">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
            Inclui
          </p>
          <ul className="mt-3 space-y-2.5" aria-label={`Recursos incluídos no plano ${plan.name}`}>
            {plan.includes.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                <span className="leading-snug">{feature}</span>
              </li>
            ))}
            {plan.extras?.map((extra) => (
              <li
                key={extra}
                className="flex items-start gap-2.5 text-sm font-medium text-sky-200"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                <span className="leading-snug">{extra}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
            Indicado para
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            {plan.audience.join(" · ")}
          </p>
        </div>

        <p className="mt-5 flex items-start gap-2 border-t border-slate-400/10 pt-4 text-[11px] leading-relaxed text-slate-500">
          <Server className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {plansSection.domainNote}
        </p>

        <a
          href={waLink(plan.ctaMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${plan.ctaLabel} — plano ${plan.name}, pelo WhatsApp`}
          className={cn(
            "mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-lg text-sm font-medium transition-[background-color,color,border-color,box-shadow] duration-300 motion-safe:active:scale-[0.98]",
            highlighted
              ? "wdev-cta text-slate-950"
              : "border border-slate-400/15 bg-transparent text-slate-50 hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-sky-200"
          )}
        >
          <WhatsAppIcon className="h-4 w-4" />
          {plan.ctaLabel}
        </a>
      </article>
    </Reveal>
  );
}

/** Planos + transparência + comparação. Plano institucional em destaque. */
export function Plans() {
  return (
    <section id="planos" aria-labelledby="planos-title" className="scroll-mt-24 wdev-band py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={plansSection.eyebrow}
          title={plansSection.title}
          subtitle={plansSection.subtitle}
          id="planos-title"
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} delay={index * 0.1} />
          ))}
        </div>

        {/* Transparência dos planos */}
        <Reveal delay={0.15} className="mx-auto mt-10 max-w-3xl space-y-2.5">
          {plansSection.transparencyNotes.map((note) => (
            <p
              key={note.slice(0, 24)}
              className="rounded-xl border border-slate-400/10 bg-background/50 px-5 py-3.5 text-center text-xs leading-relaxed text-slate-400 sm:text-sm"
            >
              {note}
            </p>
          ))}
        </Reveal>

        {/* Comparação de planos */}
        <Reveal delay={0.1} className="mt-16">
          <h3
            id="comparacao-title"
            className="text-center text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl"
          >
            {plansSection.comparisonTitle}
          </h3>
          <div className="mt-8">
            <ComparisonTable />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
