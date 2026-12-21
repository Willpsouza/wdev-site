import Link from "next/link";
import { LayoutTemplate, Building2, Store, Sparkles } from "lucide-react";
import { services, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const icons = [LayoutTemplate, Building2, Store, Sparkles];

/** Serviços: 4 direções. CTAs "Saiba mais" levam aos planos; personalizado vai ao WhatsApp. */
export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-title" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          id="servicos-title"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.items.map((service, index) => {
            const Icon = icons[index] ?? LayoutTemplate;
            const isWhatsAppCta = service.href === "#contato-wa";
            const ctaHref = isWhatsAppCta ? waLink(service.message) : service.href;
            const external = isWhatsAppCta ? { target: "_blank", rel: "noopener noreferrer" } : {};

            return (
              <Reveal key={service.title} delay={index * 0.08} className="h-full">
                <article
                  data-card-light
                  className="group flex h-full flex-col rounded-xl border border-slate-400/10 bg-surface/50 p-6 transition-[border-color,background-color,box-shadow,transform] duration-300 ease-out hover:border-sky-400/30 hover:bg-surface hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-sky-400/20 bg-sky-400/10">
                    <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug text-slate-50">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {service.body}
                  </p>
                  <a
                    href={ctaHref}
                    {...external}
                    aria-label={`${service.cta} — ${service.title}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
                  >
                    {isWhatsAppCta ? <WhatsAppIcon className="h-4 w-4" /> : null}
                    {service.cta}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Link interno: Home → Página de Serviços */}
        <Reveal delay={0.2} className="mt-10 text-center">
          <Link
            href="/servicos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 transition-colors hover:text-sky-200"
          >
            Ver detalhes, estrutura, prazos e valores de cada serviço
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
