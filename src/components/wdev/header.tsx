"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { siteConfig, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "./icons";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /** Link ativo: rota exata ou sub-rota (/projetos ativa em /projetos/toolium). */
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-slate-400/10 bg-background/85 shadow-lg shadow-black/25 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        {/* Navegação desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.slice(1).map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                data-active={active}
                className={cn(
                  "wdev-nav-link rounded-md px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-sky-400/10 text-sky-200"
                    : "text-slate-400 hover:bg-slate-400/5 hover:text-slate-50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden wdev-cta bg-sky-500 font-medium text-slate-950 sm:inline-flex"
          >
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Falar no WhatsApp
            </a>
          </Button>

          {/* Menu mobile */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="border-slate-400/15 bg-transparent text-slate-200 hover:bg-slate-400/5 hover:text-slate-50 lg:hidden"
                aria-label="Abrir menu de navegação"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="w-80 border-slate-400/10 bg-background/95 backdrop-blur-md"
            >
              <SheetHeader>
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Navegação mobile" className="mt-2 flex flex-col gap-1 px-4">
                {siteConfig.nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <SheetClose asChild key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        data-active={active}
                        className={cn(
                          "wdev-nav-link rounded-md px-3 py-2.5 text-base transition-colors",
                          active
                            ? "bg-sky-400/10 text-sky-200"
                            : "text-slate-300 hover:bg-slate-400/5 hover:text-slate-50"
                        )}
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  );
                })}
                <SheetClose asChild>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg wdev-cta bg-sky-500 px-4 py-3 text-base font-medium text-slate-950 transition-colors hover:bg-sky-400"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Falar no WhatsApp
                  </a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
