"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * PARTE 13.8 — Engine do cursor (o coração do visual system).
 *
 * UM único listener de `pointermove` + UM único loop de rAF dirigem TUDO:
 *   1. Spotlight (`.wdev-cursor-glow`): posição com INÉRCIA — a luz persegue
 *      o alvo por lerp, parando o loop quando assenta (zero custo parado).
 *      Escreve --gx/--gy no <html>: a grade global e qualquer consumidor
 *      futuro leem as mesmas coordenadas.
 *   2. Parallax ambiental (§9): normaliza o cursor em --mx/--my (-1..1) e as
 *      camadas de luz do fundo se deslocam alguns px em velocidades distintas.
 *   3. Spotlight cards (restyle §3.4): delegação via
 *      `closest('[data-card-light]')` — zero listeners por card. Escreve
 *      --mouse-x/--mouse-y (coords locais, convenção do design system) e
 *      --wdev-card-l (presença) no card sob o cursor.
 *
 * Regras do sistema: mouse apenas (touch/caneta não acendem nada), zero
 * setState por movimento, só CSS variables + transform/opacity. Com
 * prefers-reduced-motion o parallax é desligado aqui e o glow via CSS.
 */

/** Fator de perseguição do spotlight (0 = parado, 1 = colado no cursor). */
const GLOW_LERP = 0.11;
/** Tolerância (px) para declarar o spotlight assentado e dormir o loop. */
const GLOW_EPSILON = 0.15;

export function PointerFX() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = ref.current;
    if (!glow) return;

    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Alvo (cursor) e posição atual (luz). Início: centro levemente acima.
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight * 0.45;
    let gx = tx;
    let gy = ty;

    let raf = 0;
    let running = false;
    let active = false;

    // Iluminação de cards: card atual + rect em cache (lido só na entrada;
    // scroll invalida — a próxima leitura acontece no próximo pointermove).
    let card: HTMLElement | null = null;
    let cardRect: DOMRect | null = null;

    const step = () => {
      gx += (tx - gx) * GLOW_LERP;
      gy += (ty - gy) * GLOW_LERP;

      const settled =
        Math.abs(tx - gx) < GLOW_EPSILON && Math.abs(ty - gy) < GLOW_EPSILON;
      if (settled) {
        gx = tx;
        gy = ty;
        running = false;
      } else {
        raf = requestAnimationFrame(step);
      }
      root.style.setProperty("--gx", `${gx.toFixed(1)}px`);
      root.style.setProperty("--gy", `${gy.toFixed(1)}px`);
    };

    const wake = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    };

    const onMove = (event: PointerEvent) => {
      // Somente mouse: toques/caneta não acendem efeitos (§33).
      if (event.pointerType && event.pointerType !== "mouse") return;

      tx = event.clientX;
      ty = event.clientY;

      if (!active) {
        active = true;
        glow.dataset.active = "true";
        // Primeira ativação: a luz NASCE no cursor (sem travessia da tela).
        gx = tx;
        gy = ty;
      }

      if (!reduce) {
        root.style.setProperty(
          "--mx",
          ((tx / window.innerWidth) * 2 - 1).toFixed(3)
        );
        root.style.setProperty(
          "--my",
          ((ty / window.innerHeight) * 2 - 1).toFixed(3)
        );
      }

      wake();

      // Iluminação de card por delegação (um único closest por movimento).
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-card-light]")
          : null;

      if (target !== card) {
        if (card) card.style.setProperty("--wdev-card-l", "0");
        card = target;
        cardRect = card ? card.getBoundingClientRect() : null;
        if (card) card.style.setProperty("--wdev-card-l", "1");
      }
      if (card && cardRect) {
        card.style.setProperty(
          "--mouse-x",
          `${(event.clientX - cardRect.left).toFixed(1)}px`
        );
        card.style.setProperty(
          "--mouse-y",
          `${(event.clientY - cardRect.top).toFixed(1)}px`
        );
      }
    };

    const onLeave = () => {
      active = false;
      glow.dataset.active = "false";
      if (card) {
        card.style.setProperty("--wdev-card-l", "0");
        card = null;
        cardRect = null;
      }
    };

    // Scroll sem mover o mouse: invalida o rect do card em cache.
    const onScroll = () => {
      cardRect = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="wdev-cursor-glow"
      data-active="false"
    />
  );
}

type ParallaxFrameProps = {
  children: ReactNode;
  className?: string;
  /** Deslocamento máximo horizontal em px (2–5 recomendado). */
  x?: number;
  /** Deslocamento máximo vertical em px (2–5 recomendado). */
  y?: number;
};

/**
 * EFEITO 06 — Parallax sutil de mockup no hover (2–5px).
 * - mouse move → o conteúdo interno desloca alguns px, com retorno suave.
 * - rAF + CSS variables: zero reflow, zero setState.
 * - Touch: ignorado (pointermove de mouse apenas; em telas touch o efeito
 *   simplesmente não acontece).
 * - prefers-reduced-motion: desligado aqui e reforçado via CSS.
 */
export function ParallaxFrame({
  children,
  className,
  x = 4,
  y = 3,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      raf = 0;
      el.style.setProperty("--px", px.toFixed(3));
      el.style.setProperty("--py", py.toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      px = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      py = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      px = 0;
      py = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={
        {
          "--parallax-x": `${x}px`,
          "--parallax-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      <div className="wdev-parallax-inner">{children}</div>
    </div>
  );
}
