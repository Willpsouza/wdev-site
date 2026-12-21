import { ExternalLink, MonitorSmartphone, ShieldCheck } from "lucide-react";
import type { Project, ProjectImage } from "@/lib/projetos-content";
import { projetosSection } from "@/lib/projetos-content";
import { waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "../icons";
import { FadeImage } from "../fade-image";
import { Reveal } from "../reveal";
import { ParallaxFrame } from "../visual-effects";
import { Breadcrumb } from "./hero";

/**
 * Moldura de navegador em CSS — apresenta o screenshot real do projeto.
 * A barra (dots) é separada do conteúdo: a imagem ocupa 100% da largura.
 */
function BrowserFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-400/10 bg-surface shadow-2xl shadow-black/40">
      <div className="flex items-center gap-1.5 border-b border-slate-400/10 bg-surface/95 px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-slate-700" />
        <span className="h-2 w-2 rounded-full bg-slate-700" />
        <span className="h-2 w-2 rounded-full bg-slate-700" />
      </div>
      {children}
    </div>
  );
}

/** Screenshot desktop em moldura de navegador, com paralaxe sutil.
 *  PARTE 13.7: `sizes` por contexto — o primeiro shot ocupa a largura do
 *  container (max-w-6xl = 1104px), os demais ficam em grade de 2 colunas;
 *  declarar 50vw para o shot full-width fazia o next/image servir uma
 *  variante de 720px exibida a ~1104px (upscale 1.56×, auditoria 13.6). */
function DesktopShot({ image, priority = false, sizes = "(min-width: 640px) min(calc(50vw - 44px), 542px), calc(100vw - 32px)" }: { image: ProjectImage; priority?: boolean; sizes?: string }) {
  return (
    <BrowserFrame>
      <ParallaxFrame x={8} y={6} className="relative overflow-hidden">
        <FadeImage
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          sizes={sizes}
          className="h-auto w-full scale-[1.02] object-cover"
        />
      </ParallaxFrame>
    </BrowserFrame>
  );
}

/** Screenshot mobile em moldura de celular discreta — apresentação de produto. */
function PhoneShot({ image }: { image: ProjectImage }) {
  return (
    <div className="mx-auto w-full max-w-[230px] rounded-[2rem] border border-slate-400/10 bg-background p-1.5 shadow-2xl shadow-black/50">
      <div className="overflow-hidden rounded-[1.65rem] border border-slate-400/5 bg-surface">
        <FadeImage
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          sizes="240px"
          className="h-auto w-full object-cover"
        />
      </div>
    </div>
  );
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl"
    >
      {children}
    </h2>
  );
}

/**
 * Estudo de caso — 100% orientado a dados (`Project`).
 * Renderiza apenas os blocos existentes no conteúdo do projeto.
 * Sem métricas inventadas: o bloco de resultado só afirma o que é visível.
 */
export function CaseStudy({ project }: { project: Project }) {
  const content = project.content;
  if (!content) return null;

  return (
    <article>
      {/* ------------------------------- HERO ------------------------------- */}
      <section
        aria-label={`Projeto ${project.title}`}
        className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-16"
      >
        {/* PARTE 13.8: fundo visual fornecido pelo sistema global (luz ambiente +
            grade de linhas + spotlight) — nenhuma decoração local necessária. */}

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Projetos", href: "/projetos" },
              { label: project.title },
            ]}
          />

          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="wdev-fade-up flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-medium text-sky-300">
                  {project.status}
                </span>
                <span className="rounded-full border border-slate-400/10 bg-slate-400/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {project.type}
                </span>
                <span className="rounded-full border border-slate-400/10 bg-slate-400/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {project.category}
                </span>
              </div>

              <h1
                className="wdev-fade-up mt-5 text-balance text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl"
                style={{ animationDelay: "80ms" }}
              >
                {project.title}
              </h1>

              <p
                className="wdev-fade-up mt-3 font-mono text-sm uppercase tracking-[0.14em] text-sky-400"
                style={{ animationDelay: "160ms" }}
              >
                {project.type} · {project.category}
              </p>

              {project.highlights ? (
                <p
                  className="wdev-fade-up mt-5 text-base leading-relaxed text-slate-400"
                  style={{ animationDelay: "240ms" }}
                >
                  {project.highlights}
                </p>
              ) : null}

              <div
                className="wdev-fade-up mt-7 flex flex-col gap-3 sm:flex-row"
                style={{ animationDelay: "320ms" }}
              >
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg wdev-cta bg-sky-500 px-6 py-3 text-base font-medium text-slate-950 transition-colors hover:bg-sky-400"
                  >
                    {projetosSection.visitProject}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">
                      ({projetosSection.externalNote})
                    </span>
                  </a>
                ) : null}
                {project.ctaMessage ? (
                  <a
                    href={waLink(project.ctaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-slate-400/15 px-6 py-3 text-base text-slate-200 transition-colors hover:bg-slate-400/5 hover:text-slate-50"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-sky-400" />
                    Falar com a W.DEV
                  </a>
                ) : null}
              </div>

              {project.urlLabel ? (
                <p
                  className="wdev-fade-up mt-4 font-mono text-xs text-slate-500"
                  style={{ animationDelay: "400ms" }}
                >
                  {project.urlLabel} — {projetosSection.externalNote}.
                </p>
              ) : null}
            </div>

            {/* Screenshot real em moldura de navegador — profundidade + paralaxe sutil */}
            <div className="wdev-fade-up relative" style={{ animationDelay: "200ms" }}>
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[1.5rem] bg-sky-500/[0.06] blur-2xl"
              />
              <div className="relative">
                {project.image ? (
                  <BrowserFrame>
                    <ParallaxFrame x={9} y={7} className="relative overflow-hidden">
                      <FadeImage
                        src={project.image.src}
                        alt={project.image.alt}
                        width={project.image.width}
                        height={project.image.height}
                        priority
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="h-auto w-full scale-[1.02] object-cover"
                      />
                    </ParallaxFrame>
                  </BrowserFrame>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------- SOBRE / OBJETIVO --------------------------- */}
      <section
        aria-labelledby="case-sobre"
        className="border-t border-slate-400/5 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <SectionTitle id="case-sobre">Sobre o projeto</SectionTitle>
            <div className="mt-6 space-y-4">
              {content.about.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-pretty leading-relaxed text-slate-400"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {content.objective ? (
            <Reveal delay={0.08} className="mt-10">
              <h3 className="text-xl font-semibold text-slate-50">Objetivo</h3>
              <div className="mt-4 space-y-4">
                {content.objective.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-pretty leading-relaxed text-slate-400"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* ------------------------------ A PROPOSTA ------------------------------ */}
      {content.proposal ? (
        <section
          aria-labelledby="case-proposta"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <SectionTitle id="case-proposta">
                {content.proposal.title}
              </SectionTitle>
              <div className="mt-6 space-y-4">
                {content.proposal.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 24)}
                    className="text-pretty leading-relaxed text-slate-400"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {content.proposal.examples ? (
              <Reveal delay={0.08} className="mt-8">
                <ul className="flex flex-wrap gap-2.5" aria-label="Exemplos de tarefas">
                  {content.proposal.examples.map((example) => (
                    <li
                      key={example.label}
                      className="rounded-full border border-slate-400/10 bg-slate-400/5 px-4 py-2 text-sm text-slate-300"
                    >
                      {example.label}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ------------------------------- ESTRUTURA ------------------------------ */}
      {content.structure ? (
        <section
          aria-labelledby="case-estrutura"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <SectionTitle id="case-estrutura">
                {content.structure.title}
              </SectionTitle>
              {content.structure.subtitle ? (
                <p className="mt-4 text-pretty leading-relaxed text-slate-400">
                  {content.structure.subtitle}
                </p>
              ) : null}
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {content.structure.items.map((item, index) => (
                <Reveal
                  key={item.name}
                  delay={index * 0.06}
                  className="h-full"
                >
                  <li
                    data-card-light
                    className="h-full rounded-xl border border-slate-400/10 bg-surface/50 p-5 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-slate-400/20 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-semibold text-slate-50">{item.name}</h3>
                      {item.count ? (
                        <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-sky-400">
                          {item.count}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ----------------------------- EXPERIÊNCIA ----------------------------- */}
      {content.experience ? (
        <section
          aria-labelledby="case-experiencia"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <SectionTitle id="case-experiencia">
                {content.experience.title}
              </SectionTitle>
            </Reveal>

            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {content.experience.steps.map((step, index) => (
                <Reveal key={step.name} delay={index * 0.08} className="h-full">
                  <li
                    data-card-light
                    className="relative h-full rounded-xl border border-slate-400/10 bg-surface/50 p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-slate-400/20 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-sky-400"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-slate-50">
                      {step.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {step.description}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {/* --------------------------- RESPONSIVO+PRIVACIDADE -------------------- */}
      {content.responsive || content.privacy ? (
        <section
          aria-label="Responsividade e privacidade"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-5 md:grid-cols-2">
              {content.responsive ? (
                <Reveal className="h-full">
                  <div
                    data-card-light
                    className="h-full rounded-xl border border-slate-400/10 bg-surface/50 p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-slate-400/20 hover:shadow-lg hover:shadow-black/20 motion-safe:hover:-translate-y-1 sm:p-8"
                  >
                    <MonitorSmartphone
                      className="h-6 w-6 text-sky-400"
                      aria-hidden="true"
                    />
                    <h2 className="mt-4 text-xl font-semibold text-slate-50">
                      {content.responsive.title}
                    </h2>
                    {content.responsive.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-3 text-sm leading-relaxed text-slate-400"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Reveal>
              ) : null}

              {content.privacy ? (
                <Reveal delay={0.08} className="h-full">
                  <div className="h-full rounded-xl border border-sky-400/20 bg-sky-400/[0.04] p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-sky-400/35 hover:shadow-lg hover:shadow-sky-500/5 motion-safe:hover:-translate-y-1 sm:p-8">
                    <ShieldCheck
                      className="h-6 w-6 text-sky-400"
                      aria-hidden="true"
                    />
                    <h2 className="mt-4 text-xl font-semibold text-slate-50">
                      {content.privacy.title}
                    </h2>
                    {content.privacy.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="mt-3 text-sm leading-relaxed text-slate-400"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {content.privacy.note ? (
                      <p className="mt-3 text-sm leading-relaxed text-slate-500">
                        {content.privacy.note}
                      </p>
                    ) : null}
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ------------------------------ TECNOLOGIA ----------------------------- */}
      {content.technology ? (
        <section
          aria-labelledby="case-tecnologia"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Reveal>
              <SectionTitle id="case-tecnologia">
                {content.technology.title}
              </SectionTitle>
              {content.technology.note ? (
                <p className="mt-3 text-sm text-slate-500">
                  {content.technology.note}
                </p>
              ) : null}
              <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
                {content.technology.items.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-slate-400/10 bg-slate-400/5 px-4 py-2 font-mono text-sm text-slate-300"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* ------------------------------- RESULTADO ----------------------------- */}
      {content.result ? (
        <section
          aria-labelledby="case-resultado"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal className="rounded-xl border border-slate-400/10 bg-surface/50 p-6 sm:p-8">
              <SectionTitle id="case-resultado">
                {content.result.title}
              </SectionTitle>
              {content.result.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="mt-4 text-pretty leading-relaxed text-slate-400"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* -------------------------------- GALERIA ------------------------------ */}
      {content.gallery && content.gallery.length > 0 ? (
        <section
          aria-labelledby="case-galeria"
          className="border-t border-slate-400/5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-3xl text-center">
              <SectionTitle id="case-galeria">Galeria do projeto</SectionTitle>
              <p className="mt-4 text-pretty leading-relaxed text-slate-400">
                Telas reais do Toolium, capturadas diretamente da plataforma.
              </p>
            </Reveal>

            {(() => {
              /* Apresentação por dispositivo: desktops em molduras de
                 navegador, mobiles em molduras de celular — ritmo visual
                 coerente em cada linha. */
              const desktopShots = content.gallery.filter(
                (image) => image.width > image.height
              );
              const mobileShots = content.gallery.filter(
                (image) => image.height > image.width
              );
              const [first, ...rest] = desktopShots;
              return (
                <>
                  {first ? (
                    <Reveal className="mt-10" y={28}>
                      <DesktopShot
                        image={first}
                        priority
                        sizes="(min-width: 640px) min(calc(100vw - 48px), 1104px), calc(100vw - 32px)"
                      />
                    </Reveal>
                  ) : null}

                  {rest.length > 0 ? (
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {rest.map((image, index) => (
                        <Reveal key={image.src} delay={(index % 2) * 0.08}>
                          <DesktopShot image={image} />
                        </Reveal>
                      ))}
                    </div>
                  ) : null}

                  {mobileShots.length > 0 ? (
                    <div className="mt-10 flex flex-wrap items-start justify-center gap-6 sm:gap-10">
                      {mobileShots.map((image, index) => (
                        <Reveal key={image.src} delay={index * 0.1}>
                          <PhoneShot image={image} />
                        </Reveal>
                      ))}
                    </div>
                  ) : null}
                </>
              );
            })()}
          </div>
        </section>
      ) : null}

      {/* --------------------------------- CTA --------------------------------- */}
      <section
        aria-labelledby="case-cta"
        className="border-t border-slate-400/5 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <h2
              id="case-cta"
              className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl"
            >
              Quer um projeto próprio para o seu negócio?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-slate-400">
              Assim como o Toolium, a sua ideia pode se transformar em um produto
              digital completo — planejado, desenvolvido e publicado pela W.DEV.
            </p>
            <a
              href={waLink(project.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg wdev-cta bg-sky-500 px-8 py-3.5 text-base font-medium text-slate-950 shadow-lg shadow-sky-500/0 transition-[background-color,box-shadow,transform] duration-300 hover:bg-sky-400 hover:shadow-sky-500/25 motion-safe:active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Falar com a W.DEV
            </a>
          </Reveal>
        </div>
      </section>
    </article>
  );
}
