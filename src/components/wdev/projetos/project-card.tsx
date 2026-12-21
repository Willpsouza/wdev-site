import Link from "next/link";
import { ArrowRight, ExternalLink, Loader } from "lucide-react";
import type { Project } from "@/lib/projetos-content";
import { projetosSection } from "@/lib/projetos-content";
import { cn } from "@/lib/utils";
import { FadeImage } from "../fade-image";

/**
 * Card reutilizável de projeto — recebe os dados por configuração.
 * Estrutura: Imagem → Categoria → Nome → Descrição → Status → [Ver projeto].
 * Projetos publicados com estudo de caso linkam para /projetos/[slug];
 * projetos externos linkam para a URL; projetos sem página/URL ainda não
 * renderizam CTA (nada de link quebrado).
 */
export function ProjectCard({
  project,
  priority = false,
  featured = false,
}: {
  project: Project;
  priority?: boolean;
  featured?: boolean;
}) {
  const isLive = project.status === "Publicado";
  const href = project.featured && project.content
    ? `/projetos/${project.slug}`
    : project.url;

  return (
    <article
      data-card-light={featured ? undefined : true}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border bg-surface/50 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1",
        featured ? "wdev-border-beam border-sky-400/25 hover:border-sky-400/40" : "border-slate-400/10 hover:border-slate-400/20"
      )}
    >
      {/* Imagem real do projeto (quando disponível) — apresentada como produto digital */}
      {project.image ? (
        <div className="relative overflow-hidden border-b border-slate-400/10 bg-surface">
          <div
            aria-hidden="true"
            className="flex items-center gap-1.5 border-b border-slate-400/10 bg-surface/95 px-4 py-2.5"
          >
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="h-2 w-2 rounded-full bg-slate-700" />
            <span className="ml-2 h-4 flex-1 rounded-md bg-surface-raised/70" />
          </div>
          <FadeImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes={featured ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="h-auto w-full object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-[16/10] items-center justify-center border-b border-slate-400/10 bg-surface/80"
        >
          <div className="space-y-3 p-8 text-center">
            <div className="mx-auto h-2 w-16 rounded-full bg-slate-700/70" />
            <div className="mx-auto h-3.5 w-32 rounded bg-slate-700/50" />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-slate-400/10 bg-slate-400/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
            {project.category}
          </span>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
              isLive
                ? "border-sky-400/30 bg-sky-400/10 text-sky-300"
                : "border-amber-400/25 bg-amber-400/10 text-amber-300"
            )}
          >
            {!isLive && (
              <Loader className="h-3 w-3 animate-spin [animation-duration:2.5s]" aria-hidden="true" />
            )}
            {project.status}
          </span>
        </div>

        <h3
          className={cn(
            "mt-3 font-semibold text-slate-50",
            featured ? "text-xl" : "text-lg"
          )}
        >
          {project.title}
        </h3>
        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {project.type === "Cliente"
            ? projetosSection.clientLabel
            : projetosSection.ownLabel}
        </p>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        {project.highlights ? (
          <p className="mt-3 border-t border-slate-400/5 pt-3 font-mono text-xs text-slate-500">
            {project.highlights}
          </p>
        ) : null}

        {href ? (
          <div className="mt-4">
            {project.featured && project.content ? (
              <Link
                href={href}
                aria-label={`Ver projeto ${project.title}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
              >
                {projetosSection.viewProject}
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${projetosSection.visitProject} ${project.title} (abre em uma nova aba)`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
              >
                {projetosSection.visitProject}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        ) : null}
      </div>
    </article>
  );
}
