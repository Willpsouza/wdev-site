import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ClipboardList } from "lucide-react";
import { isWhatsAppActive, waLink } from "@/lib/site-config";
import { contactOptions } from "@/lib/contato-content";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

/**
 * §3 — Duas formas de entrar em contato, logo após o Hero.
 * §34 — o WhatsApp é caminho direto, sem depender do formulário.
 * §28 — se o WhatsApp estiver desativado na configuração, o card exibe
 * um estado honesto e direciona para o formulário (nunca link quebrado).
 */
export function ContactOptions() {
  const whatsappActive = isWhatsAppActive();

  return (
    <section aria-labelledby="contato-opcoes-title" className="border-t border-slate-400/5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={contactOptions.eyebrow}
          title="Escolha o caminho mais confortável para você"
          id="contato-opcoes-title"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {/* Card 01 — WhatsApp */}
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-sky-400/25 bg-sky-400/[0.04] p-6 sm:p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10">
                <WhatsAppIcon className="h-6 w-6 text-sky-300" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-50">
                {contactOptions.whatsappCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {contactOptions.whatsappCard.text}
              </p>
              <div className="mt-6 flex-1" />
              {whatsappActive ? (
                <Button
                  asChild
                  size="lg"
                  className="h-12 w-full wdev-cta bg-sky-500 text-base font-medium text-slate-950 hover:bg-sky-400"
                >
                  <a
                    href={waLink(contactOptions.whatsappCard.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir conversa no WhatsApp com a W.DEV"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {contactOptions.whatsappCard.cta}
                  </a>
                </Button>
              ) : (
                /* §28 — canal desativado: alternativa honesta, sem link inválido. */
                <div className="rounded-xl border border-slate-400/10 bg-slate-400/[0.02] p-4">
                  <p className="text-sm font-medium text-slate-200">
                    {contactOptions.whatsappCard.unavailableTitle}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {contactOptions.whatsappCard.unavailableText}
                  </p>
                </div>
              )}
            </div>
          </Reveal>

          {/* Card 02 — Formulário */}
          <Reveal delay={0.08} className="h-full">
            <div
              data-card-light
              className="flex h-full flex-col rounded-2xl border border-slate-400/10 bg-slate-400/[0.02] p-6 sm:p-7"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-400/15 bg-slate-400/5">
                <ClipboardList className="h-6 w-6 text-slate-300" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-50">
                {contactOptions.formCard.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {contactOptions.formCard.text}
              </p>
              <div className="mt-6 flex-1" />
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full border-slate-400/15 bg-transparent text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
              >
                <Link href="#orcamento">{contactOptions.formCard.cta}</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
