"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const VISIBLE_AFTER = 640; // px percorridos antes de aparecer

/**
 * Botão "voltar ao topo" — aparece após rolagem longa (páginas densas como
 * /servicos e a home). Empilhado ACIMA do WhatsApp float (que continua sendo
 * o canal primário). Some da árvore de acessibilidade quando invisível
 * (aria-hidden + tabIndex -1) para não virar armadilha de teclado.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setVisible(window.scrollY > VISIBLE_AFTER);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollTop}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      aria-label="Voltar ao topo"
      data-visible={visible}
      className="wdev-back-top fixed bottom-[5.75rem] right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-slate-400/15 bg-background/85 text-slate-300 shadow-lg shadow-black/25 backdrop-blur-md transition-colors hover:border-sky-400/40 hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
