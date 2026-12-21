"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

type FadeImageProps = Omit<React.ComponentProps<typeof Image>, "onLoad">;

/**
 * next/image com entrada suave (opacity 0 → 100) SEM re-render do React:
 * o estado "carregada" é escrito como atributo data-* direto no nó <img>.
 *
 * - Imagens `priority` (LCP) já entram visíveis — a entrada nunca atrasa a
 *   métrica nem deixa a dobra inicial sem conteúdo.
 * - Imagem completa antes da hidratação (cache do navegador): detectada no
 *   ref callback (`complete` + `naturalWidth`), pois `onLoad` não dispara
 *   de novo — nunca fica presa em opacity 0.
 */
export function FadeImage({ className, priority, alt, ...props }: FadeImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      priority={priority}
      data-loaded={priority ? "true" : undefined}
      ref={(node) => {
        if (node?.complete && node.naturalWidth > 0) {
          node.setAttribute("data-loaded", "true");
        }
      }}
      onLoad={(event) => {
        event.currentTarget.setAttribute("data-loaded", "true");
      }}
      className={cn("wdev-fade-img", className)}
    />
  );
}
