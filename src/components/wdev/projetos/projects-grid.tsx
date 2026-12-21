"use client";

import { useState } from "react";
import type { Project } from "@/lib/projetos-content";
import {
  availableFilterIds,
  projectFilters,
  projetosSection,
  sortedProjects,
} from "@/lib/projetos-content";
import { ProjectCard } from "./project-card";
import { cn } from "@/lib/utils";

/**
 * Grade de projetos com filtros preparados para crescimento.
 * Só exibe filtros que possuem ao menos 1 projeto (nada de filtro vazio).
 */
export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState("todos");
  const available = new Set(availableFilterIds());
  const filters = projectFilters.filter((f) => available.has(f.id));

  const visible = sortedProjects().filter((project) => {
    const filter = projectFilters.find((f) => f.id === active);
    if (!filter || filter.id === "todos") return true;
    if (filter.ownOnly) return project.type === "Projeto próprio";
    return filter.categories?.includes(project.category) ?? true;
  });

  return (
    <div>
      <div
        role="group"
        aria-label={projetosSection.filtersLabel}
        className="flex flex-wrap items-center gap-2"
      >
        {filters.map((filter) => {
          const isActive = active === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              aria-pressed={isActive}
              className={cn(
                "min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400",
                isActive
                  ? "border-sky-400/40 bg-sky-400/15 text-sky-200"
                  : "border-slate-400/10 bg-slate-400/5 text-slate-400 hover:border-slate-400/20 hover:text-slate-200"
              )}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div
        className={cn(
          "mt-8 grid gap-5",
          visible.length > 1 ? "md:grid-cols-2 lg:grid-cols-2" : "md:grid-cols-1"
        )}
      >
        {visible.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index === 0}
            featured={project.featured}
          />
        ))}
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate-500">
        {projetosSection.gridNote}
      </p>
    </div>
  );
}
