import type { MetadataRoute } from "next";

/**
 * Web manifest — PARTE 07 (§16).
 * Referencia apenas arquivos reais e existentes (/public).
 * PENDÊNCIA (William): a logo oficial está sendo finalizada. Quando os
 * ícones definitivos existirem (PNG 192/512, apple-touch-icon), adicione-os
 * aqui e em `metadata.icons` — sem alterar a arquitetura.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "W.DEV — Criação de Sites Profissionais",
    short_name: "W.DEV",
    description:
      "Criação de sites profissionais e landing pages para pequenos negócios. Atendimento em todo o Brasil.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1120",
    theme_color: "#0b1120",
    icons: [
      {
        src: "/wdev-icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
