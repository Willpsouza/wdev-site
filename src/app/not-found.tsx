import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home, FolderKanban } from "lucide-react";
import { Button } from "@/components/ui/button";
import { waLink } from "@/lib/site-config";
import { Header } from "@/components/wdev/header";
import { Footer } from "@/components/wdev/footer";
import { WhatsAppFloat } from "@/components/wdev/whatsapp-float";
import { WhatsAppIcon } from "@/components/wdev/icons";

/**
 * W.DEV — Página 404 (§35).
 * Mantém a identidade visual do site e oferece caminhos reais de recuperação:
 * Voltar para o início · Ver projetos · Falar com a W.DEV.
 * Nenhum erro técnico exposto ao usuário.
 */

export const metadata: Metadata = {
  title: "Página não encontrada | W.DEV",
  description:
    "A página que você procura não foi encontrada. Volte ao início, conheça os projetos da W.DEV ou fale conosco pelo WhatsApp.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="relative z-10 flex min-h-screen flex-col text-slate-50 selection:bg-sky-400/30 selection:text-sky-100">
      <Header />
      {/* overflow-hidden: contém o glow decorativo (w-[36rem]) dentro do padrão
          do site (cf. globals.css §efeitos) — sem overflow horizontal em telas
          estreitas (era 128px de scroll lateral em 320px). */}
      <main id="conteudo" tabIndex={-1} className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-24 sm:py-32">
        <div className="relative w-full max-w-2xl text-center">
          {/* Brilho esmeralda discreto, coerente com a identidade */}
          <div
            aria-hidden="true"
            className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl"
          />

          <div className="relative">
            <p className="font-mono text-sm uppercase tracking-[0.3em] text-sky-400">
              Erro 404
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-5xl">
              Esta página não foi encontrada.
            </h1>
            <p className="mx-auto mt-5 max-w-lg text-pretty text-base leading-relaxed text-slate-400">
              O endereço pode ter sido digitado incorretamente ou a página pode
              ter sido movida. Por onde você gostaria de continuar?
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 bg-sky-500 px-6 text-base font-medium text-slate-950 hover:bg-sky-400"
              >
                <Link href="/">
                  <Home className="h-5 w-5" aria-hidden="true" />
                  Voltar para o início
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-slate-400/15 bg-transparent px-6 text-base text-slate-200 hover:bg-slate-400/5 hover:text-slate-50"
              >
                <Link href="/projetos">
                  <FolderKanban className="h-5 w-5" aria-hidden="true" />
                  Ver projetos
                </Link>
              </Button>
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Prefere conversar?{" "}
              <a
                href={waLink(
                  "Olá! Estava navegando no site da W.DEV e encontrei um link que não funcionou. Gostaria de conversar sobre um projeto."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-sky-300 underline-offset-4 transition-colors hover:text-sky-200 hover:underline"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                Falar com a W.DEV
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(abre em uma nova aba)</span>
              </a>
            </p>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
