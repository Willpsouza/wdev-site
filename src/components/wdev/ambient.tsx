/**
 * VISUAL SYSTEM (restyle)
 * Camadas de fundo e acabamento da página. Componentes de SERVIDOR (sem JS):
 * todo o comportamento vem de CSS puro; o engine do cursor (PointerFX,
 * visual-effects.tsx) apenas escreve as variáveis --mx/--my que movem os
 * planos de parallax.
 *
 * Ordem de pintura documentada em globals.css — estas camadas ficam ATRÁS
 * do conteúdo (z-0), a vinheta/grain fica POR CIMA (z-40, pointer-events
 * none). Em telas touch e com prefers-reduced-motion permanecem estáticas:
 * o ambiente existe em qualquer dispositivo.
 */

/** Aurora mesh + grade global de linhas + ruído do hero (atrás do conteúdo). */
export function AmbientBackground() {
  return (
    <>
      {/* CAMADA 2 — AURORA MESH: dois orbes de luz desfocados (sky e índigo,
          blur 120px, opacidade ~0.15) com flutuação lenta e sutil, substituindo
          o fundo chapado. Os wrappers preservam o parallax diferencial de
          mouse; a flutuação vive no orbe interno (só transform). */}
      <div aria-hidden="true" className="wdev-ambient">
        <div className="wdev-ambient-base" />
        <div className="wdev-ambient-light wdev-ambient-light--a">
          <div className="wdev-aurora-orb wdev-aurora-orb--a" />
        </div>
        <div className="wdev-ambient-light wdev-ambient-light--b">
          <div className="wdev-aurora-orb wdev-aurora-orb--b" />
        </div>
      </div>

      {/* CAMADA 3 — grade de linhas ancorada à página: forte no Hero,
          desaparecendo gradualmente. Respira muito lentamente (CSS only).
          Fica ATRÁS do spotlight: a luz do cursor ilumina a grade ao passar.
          O ruído SVG acompanha a mesma lógica de máscara (§3.2 do restyle). */}
      <div aria-hidden="true" className="wdev-page-grid wdev-grid-breathe" />
      <div aria-hidden="true" className="wdev-hero-noise" />
    </>
  );
}

/** CAMADA 6 — vinheta + grain cinematográfico por cima do conteúdo. */
export function AmbientOverlay() {
  return <div aria-hidden="true" className="wdev-overlay" />;
}
