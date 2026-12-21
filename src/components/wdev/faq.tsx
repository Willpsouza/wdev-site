"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, waLink } from "@/lib/site-config";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type FaqItem = { question: string; answer: React.ReactNode };

type FaqProps = {
  /** Itens customizados (ex.: páginas de Serviços e Contato). Padrão: FAQ da Home. */
  items?: readonly FaqItem[];
  eyebrow?: string;
  title?: string;
  doubtMessage?: string;
  /** Título acessível alternativo (usado no aria-labelledby da seção). */
  titleId?: string;
};

/** FAQ: objetividade e transparência. Reutilizado na Home, /servicos e /contato. */
export function Faq({
  items = faq.items,
  eyebrow = faq.eyebrow,
  title = faq.title,
  doubtMessage = "Olá, William! Tenho uma dúvida sobre os serviços da W.DEV.",
  titleId = "faq-title",
}: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby={titleId}
      className="scroll-mt-24 wdev-band py-20 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} id={titleId} />

        <Reveal delay={0.1} className="mt-10">
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`} className="border-slate-400/10">
                <AccordionTrigger className="text-left text-base font-medium text-slate-50 hover:text-sky-300 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-slate-400">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 text-center">
          <p className="text-sm text-slate-500">
            Ficou com outra dúvida?{" "}
            <a
              href={waLink(doubtMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-sky-300 underline-offset-4 hover:underline"
            >
              Pergunte direto no WhatsApp
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
