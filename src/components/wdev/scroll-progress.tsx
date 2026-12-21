"use client";

import { useEffect, useRef } from "react";

/**
 * Barra de progresso de leitura (topo da viewport).
 *
 * - Um único listener passivo de scroll/resize, rAF-throttled (sem re-render
 *   do React: o transform é escrito direto no nó).
 * - Apenas `transform: scaleX` — composto na GPU, sem layout/paint.
 * - Decorativa: aria-hidden. O conteúdo continua 100% legível sem ela.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px]"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
