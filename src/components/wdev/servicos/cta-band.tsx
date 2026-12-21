import { Button } from "@/components/ui/button";
import { ctaBand } from "@/lib/servicos-content";
import { waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "../icons";
import { Reveal } from "../reveal";

/** CTA intermediário: ajuda o visitante indeciso a iniciar a conversa. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-servicos-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-b from-sky-400/[0.07] to-background/60 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 h-48 w-[30rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
            />
            <div className="relative">
              <h2
                id="cta-servicos-title"
                className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
              >
                {ctaBand.title}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-slate-400">
                {ctaBand.body}
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 h-12 wdev-cta bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
              >
                <a
                  href={waLink(ctaBand.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Conversar pelo WhatsApp com a W.DEV"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {ctaBand.button}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
