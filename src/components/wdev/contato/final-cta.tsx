import Link from "next/link";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/site-config";
import { contatoFinalCta } from "@/lib/contato-content";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";

/** §25 — CTA final: WhatsApp direto ou ver serviços. */
export function ContatoFinalCta() {
  return (
    <section aria-labelledby="contato-cta-final-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.07] to-background/60 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 h-48 w-[30rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
            />
            <div className="relative">
              <h2
                id="contato-cta-final-title"
                className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
              >
                {contatoFinalCta.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-slate-400">
                {contatoFinalCta.text}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
                >
                  <a
                    href={waLink(contatoFinalCta.primaryMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Falar com a W.DEV no WhatsApp"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    {contatoFinalCta.primaryCta}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
                >
                  <Link href={contatoFinalCta.secondaryHref}>{contatoFinalCta.secondaryCta}</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
