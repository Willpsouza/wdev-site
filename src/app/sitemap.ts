import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { isProjectPublic, sortedProjects } from "@/lib/projetos-content";

/**
 * Sitemap — PARTE 07 (§9).
 * Contém SOMENTE as rotas públicas reais do site:
 * Home, Serviços, Projetos, estudos de caso publicados, Sobre, Contato
 * e Política de Privacidade. Sem rotas inexistentes, parâmetros ou
 * páginas internas. Estudos de caso são gerados a partir da fonte única
 * de dados (projetos-content.ts) — novos casos entram automaticamente.
 * Projetos de cliente entram somente com autorização de divulgação (§23).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/servicos`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/projetos`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/sobre`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contato`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/privacidade`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const caseStudies: MetadataRoute.Sitemap = sortedProjects()
    .filter((project) => project.content && isProjectPublic(project))
    .map((project) => ({
      url: `${SITE_URL}/projetos/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...staticRoutes, ...caseStudies];
}
