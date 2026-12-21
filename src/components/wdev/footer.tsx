import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { siteConfig, footerData, waLink, isWhatsAppActive } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Logo } from "./logo";

/**
 * Footer fixado ao fim da viewport (via mt-auto no layout root).
 * Instagram e páginas legais aparecem como aviso honesto — sem link quebrado.
 * Parte 06: Instagram só é exibido quando siteConfig.instagram.enabled === true.
 */
export function Footer() {
  const year = new Date().getFullYear();
  const instagramActive = siteConfig.instagram.enabled && siteConfig.instagram.url.length > 0;

  return (
    <footer className="mt-auto border-t border-slate-400/10 bg-background pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Marca */}
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {footerData.tagline}
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-slate-600">
              {footerData.locationLine}
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-slate-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {footerData.legal.map((item) => (
                <li key={item.label}>
                  {item.available && item.href ? (
                    <Link
                      href={item.href}
                      className="text-sm text-slate-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-sm text-slate-600">
                      {item.label}
                      <span className="ml-1.5 text-xs text-slate-700">(em breve)</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
              Contato
            </h2>
            {isWhatsAppActive() ? (
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Falar com a W.DEV no WhatsApp Business"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Business
              </a>
            ) : (
              <Link
                href="/contato"
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
              >
                Página de contato
              </Link>
            )}
            <p className="mt-3 text-xs leading-relaxed text-slate-600">{footerData.contactNote}</p>
            {instagramActive ? (
              <a
                href={siteConfig.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs text-slate-400 underline-offset-4 transition-colors hover:text-sky-300 hover:underline"
              >
                Instagram
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">(abre em uma nova aba)</span>
              </a>
            ) : (
              <p className="mt-4 inline-flex items-center gap-2 text-xs text-slate-600">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full border border-slate-600"
                />
                {footerData.instagramNote}
              </p>
            )}
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-400/5 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-slate-600">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="font-mono text-xs text-slate-700">{footerData.credit}</p>
        </div>
      </div>
    </footer>
  );
}
