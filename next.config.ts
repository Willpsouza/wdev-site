import type { NextConfig } from "next";

/**
 * W.DEV — Auditoria de segurança (headers de resposta).
 * CSP restritiva apenas em produção: em desenvolvimento o HMR do Next
 * precisa de 'unsafe-eval'; em produção o app é estático/SSG e não usa eval.
 * 'unsafe-inline' em script-src é requerido pelos bootstrap scripts do Next
 * (sem middleware de nonce); ainda assim o CSP bloqueia fontes externas
 * desconhecidas e mitiga injeções de terceiros.
 */
const isDev = process.env.NODE_ENV === "development";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const cspHeader = [
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      // www.googletagmanager.com: GA fica pronto para quando o ID real existir
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://www.google-analytics.com https://*.analytics.google.com",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  // Auditoria: erros de TypeScript não devem ser silenciados no build.
  // O escopo do tsc foi corrigido no tsconfig.json (examples/skills/tests
  // excluídos), permitindo validar o código do produto no build.
  typescript: {
    ignoreBuildErrors: false,
  },
  // Auditoria: remover o header de fingerprinting X-Powered-By.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: isDev ? securityHeaders : [...securityHeaders, ...cspHeader],
      },
    ];
  },
};

export default nextConfig;
