/**
 * Serialização segura de JSON-LD para injeção em <script type="application/ld+json">.
 *
 * Auditoria (defesa em profundidade): `JSON.stringify` não escapa "<" e
 * "</script>" no meio de uma string fecharia a tag antes da hora (XSS/breakout).
 * O conteúdo atual é estático, mas os dados de projetos/contents são editados
 * pelo owner — o escape garante que nenhum valor futuro quebre a página.
 * Padrão do Google para structured data em JSON-LD inline.
 */
export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
