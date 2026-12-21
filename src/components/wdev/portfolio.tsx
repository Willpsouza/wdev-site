import Link from "next/link";
import { ArrowRight, Loader } from "lucide-react";
import { portfolio } from "@/lib/site-config";
import { sortedProjects, projetosSection } from "@/lib/projetos-content";
import { FadeImage } from "./fade-image";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ParallaxFrame } from "./visual-effects";

/** Miniatura esquemática em CSS — honesta: é uma ilustração, não uma captura falsa. */
function ProjectThumb() {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-slate-400/10 bg-surface/80"
    >
      <div className="flex items-center gap-1.5 border-b border-slate-400/10 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-slate-700" />
        <span className="h-2 w-2 rounded-full bg-slate-700" />
        <span className="h-2 w-2 rounded-full bg-slate-700" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 p-5">
        <div className="h-14 rounded-md border border-slate-400/5 bg-surface-raised/70" />
        <div className="h-14 rounded-md border border-slate-400/5 bg-surface-raised/70" />
        <div className="h-14 rounded-md border border-slate-400/5 bg-surface-raised/70" />
        <div className="h-14 rounded-md border border-slate-400/5 bg-surface-raised/70" />
      </div>
    </div>
  );
}

/**
 * Portfólio na Home — projetado para crescer junto com a W.DEV:
 * projeto publicado e real em destaque (dados centralizados em
 * `projetos-content.ts`), placeholders transparentes para o que está
 * em finalização e link para a página completa /projetos.
 */
export function Portfolio() {
  const featured = sortedProjects().find((project) => project.featured);
  const finalizing = portfolio.projects.filter(
    (project) => project.status === "Em finalização"
  );

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={portfolio.eyebrow}
          title={portfolio.title}
          subtitle={portfolio.subtitle}
          id="projetos-title"
        />

        {/* Projeto em destaque — real e publicado */}
        {featured?.image ? (
          <Reveal className="mt-12" y={16}>
            <article className="wdev-border-beam group grid overflow-hidden rounded-xl border border-sky-400/25 bg-surface/50 shadow-lg shadow-black/20 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-sky-400/40 hover:shadow-xl hover:shadow-black/30 motion-safe:hover:-translate-y-1 md:grid-cols-2">
              <Link
                href={`/projetos/${featured.slug}`}
                className="group/shot relative block overflow-hidden border-b border-slate-400/10 bg-surface md:border-b-0 md:border-r"
                aria-label={`Ver projeto ${featured.title}`}
              >
                {/* Moldura de navegador — apresentação de produto digital */}
                <div
                  aria-hidden="true"
                  className="flex items-center gap-1.5 border-b border-slate-400/10 bg-surface/95 px-4 py-2.5"
                >
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-slate-700" />
                  <span className="ml-2 h-4 flex-1 rounded-md bg-surface-raised/70" />
                </div>
                <ParallaxFrame x={9} y={7} className="relative overflow-hidden">
                  <FadeImage
                    src={featured.image.src}
                    alt={featured.image.alt}
                    width={featured.image.width}
                    height={featured.image.height}
                    priority
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="h-auto w-full scale-[1.02] object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </ParallaxFrame>
                {/* §20: iluminação que surge no hover — wash esmeralda sutil,
                    quase imperceptível (produto à luz, não galeria). */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-sky-300/0 transition-colors duration-500 group-hover:bg-sky-300/[0.05] md:block"
                />
              </Link>
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-[11px] font-medium text-sky-300">
                    {featured.status}
                  </span>
                  <span className="rounded-full border border-slate-400/10 bg-slate-400/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    {featured.type}
                  </span>
                  <span className="rounded-full border border-slate-400/10 bg-slate-400/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    {featured.category}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-slate-50 transition-colors duration-300 group-hover:text-white">
                  {featured.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-sky-400">
                  {featured.type} · {featured.category}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {featured.description}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/projetos/${featured.slug}`}
                    aria-label={`Ver projeto ${featured.title}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-4 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
                  >
                    {projetosSection.viewProject}
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        {/* Próximos projetos — transparência sobre o que está a caminho */}
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {finalizing.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1} className="h-full">
              <article
                data-card-light
                className="flex h-full flex-col rounded-xl border border-slate-400/10 bg-surface/50 p-5 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-slate-400/20 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
              >
                <ProjectThumb />
                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-slate-400/10 bg-slate-400/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    {portfolio.ownLabel}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-300">
                    <Loader
                      className="h-3 w-3 animate-spin [animation-duration:2.5s]"
                      aria-hidden="true"
                    />
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-3 font-medium text-slate-50">{project.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-10 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-500">
            {portfolio.note}
          </p>
          <Link
            href="/projetos"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-sky-400/30 bg-sky-400/10 px-6 py-3 text-sm font-medium text-sky-200 transition-colors hover:bg-sky-400/20"
          >
            {portfolio.ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
