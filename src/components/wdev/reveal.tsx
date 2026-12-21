"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

/** Detecta hidratação sem setState em efeito (padrão React recomendado). */
const emptySubscribe = () => () => {};
const useMounted = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

/** Lê prefers-reduced-motion de forma reativa e SSR-safe (sem efeito). */
const subscribeReduce = (onChange: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/**
 * Scroll reveal (restyle §3.8) — fade + deslocamento vertical ao entrar na
 * viewport, com IntersectionObserver NATIVO (sem biblioteca de animação) e
 * delays escalonados via variável CSS `--delay` (consumida por .wdev-reveal
 * em globals.css como transition-delay).
 *
 * Estratégia à prova de falhas: o conteúdo é renderizado VISÍVEL no HTML
 * do servidor (sem opacity:0 inline) e só é ocultado DEPOIS que o JavaScript
 * confirma que está ativo (`mounted`). Se a hidratação falhar ou o JS for
 * bloqueado, todo o conteúdo permanece visível. Com prefers-reduced-motion
 * o reveal não oculta nada (aparece direto, sem transição).
 */
export function Reveal({ children, delay = 0, className, y = 14 }: RevealProps) {
  const mounted = useMounted();
  const reduce = useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    // Servidor: sem media query — assume sem redução (conteúdo sempre
    // renderiza visível no HTML de qualquer forma).
    () => false,
  );
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      // Mesma janela de ativação da implementação anterior (framer-motion
      // useInView margin: "-72px") para preservar o comportamento.
      { rootMargin: "-72px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Só oculta após o JS estar confirmado ativo, o bloco estar fora da
  // viewport e o usuário não ter pedido movimento reduzido.
  const hidden = mounted && !reduce && !inView;

  const style: CSSProperties = {
    "--delay": `${delay}s`,
    ...(hidden ? { opacity: 0, transform: `translateY(${y}px)` } : null),
  } as CSSProperties;

  return (
    <div ref={ref} className={`wdev-reveal ${className ?? ""}`} style={style}>
      {children}
    </div>
  );
}
