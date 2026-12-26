"use client";

import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, BookOpen, ExternalLink, Github } from "lucide-react";
import {
  type Locale,
  type ProjectCategory,
  type ProjectItem,
} from "@/content/portfolio-data";
import { PROJECT_META } from "@/content/project-visuals";
import { ProjectDiagram } from "@/components/ui/ProjectDiagrams";
import { cn } from "@/lib/utils";

interface FeaturedProjectsProps {
  locale: Locale;
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({
  locale,
  projects,
  onOpenProject,
}: FeaturedProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");

  const copy =
    locale === "pt"
      ? {
          eyebrow: "Projetos em Destaque",
          title: "Seis sistemas reais, da arquitetura à produção.",
          subtitle:
            "Explore o diagrama de arquitetura, as decisões de engenharia e os links diretos para código, publicação ou produto no ar.",
          filterGroupLabel: "Filtrar projetos por área",
          viewArchitecture: "Ver arquitetura",
          liveLink: "No ar",
          paperLink: "SBC",
          repoLink: "GitHub",
          opensNewTab: "(abre em nova aba)",
          openDiagramAria: (title: string) =>
            `Abrir arquitetura detalhada de ${title}`,
          countLabel: (count: number) =>
            count === 1 ? "1 projeto" : `${count} projetos`,
          empty: "Nenhum projeto encontrado nesta categoria.",
          filters: [
            { id: "all" as ProjectCategory, label: "Todos" },
            {
              id: "backend" as ProjectCategory,
              label: "Back-end & Distribuídos",
            },
            { id: "fullstack" as ProjectCategory, label: "Full-Stack" },
            { id: "research" as ProjectCategory, label: "Pesquisa" },
          ],
        }
      : {
          eyebrow: "Featured Projects",
          title: "Six real systems, from architecture to production.",
          subtitle:
            "Explore each system's architecture diagram, engineering decisions, and direct links to source code, publication, or live app.",
          filterGroupLabel: "Filter projects by area",
          viewArchitecture: "View architecture",
          liveLink: "Live",
          paperLink: "SBC",
          repoLink: "GitHub",
          opensNewTab: "(opens in new tab)",
          openDiagramAria: (title: string) =>
            `Open detailed architecture for ${title}`,
          countLabel: (count: number) =>
            count === 1 ? "1 project" : `${count} projects`,
          empty: "No projects found in this category.",
          filters: [
            { id: "all" as ProjectCategory, label: "All" },
            {
              id: "backend" as ProjectCategory,
              label: "Back-end & Distributed",
            },
            { id: "fullstack" as ProjectCategory, label: "Full-Stack" },
            { id: "research" as ProjectCategory, label: "Research" },
          ],
        };

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <section
      id="projetos"
      className="border-b border-[var(--border)] bg-[var(--bg-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] tracking-wider text-[var(--accent)] uppercase">
              {copy.eyebrow}
            </p>
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink)]">
              {copy.title}
            </h2>
          </div>
          <p className="max-w-[60ch] text-base leading-[1.6] text-[var(--ink-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Inline 1-Click Filter Chips */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div
            role="group"
            aria-label={copy.filterGroupLabel}
            className="flex flex-wrap items-center gap-2"
          >
            {copy.filters.map((filter) => {
              const active = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(filter.id)}
                  className={cn(
                    "inline-flex min-h-[44px] items-center justify-center rounded-[var(--radius-sm)] px-4 text-[13.5px] font-medium transition-[color,background-color,border-color,transform] duration-180 ease-out active:scale-[0.98]",
                    active
                      ? "cta-primary border border-transparent font-semibold"
                      : "border border-[var(--border-input,var(--border-strong))] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            aria-atomic="true"
            className="font-mono text-[12px] text-[var(--ink-muted)] tabular-nums"
          >
            {copy.countLabel(filteredProjects.length)}
          </p>
        </div>

        {/* Uniform 2-Column Showcase Grid */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center text-base text-[var(--ink-secondary)]">
            {copy.empty}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project, index) => {
              const meta = PROJECT_META[project.slug];

              return (
                <motion.article
                  key={project.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min((index % 2) * 0.05, 0.1),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="cinema-card group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)]"
                >
                  {/* Header Bar */}
                  <div className="p-5 pb-4 sm:p-6 sm:pb-4">
                    <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="font-semibold text-[var(--accent)] tabular-nums">
                        #{project.id}
                      </span>
                      <span className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent)]">
                        {project.badge}
                      </span>
                      <span className="text-[var(--ink-muted)] tabular-nums">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="text-left transition-colors duration-150 hover:text-[var(--accent)]"
                      >
                        {project.title}
                      </button>
                    </h3>
                  </div>

                  {/* Architecture Diagram Plate (concentric inner radius: 22px - 12px -> 10px) */}
                  <div className="mx-4 sm:mx-5">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={copy.openDiagramAria(project.title)}
                      className="blueprint-surface w-full overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border)] p-3 text-left transition-colors duration-180 ease-out hover:border-[var(--accent-border)] sm:p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--ink-muted)]">
                        <span className="truncate">
                          {locale === "pt" ? meta?.locationPt : meta?.locationEn}
                        </span>
                        <span className="shrink-0 font-semibold text-[var(--ink-secondary)] tabular-nums">
                          {locale === "pt"
                            ? meta?.keyMetricPt
                            : meta?.keyMetricEn}
                        </span>
                      </div>
                      <ProjectDiagram
                        type={project.diagramType}
                        locale={locale}
                        variant="card"
                      />
                    </button>
                  </div>

                  {/* Body & Footer */}
                  <div className="flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6">
                    <div className="space-y-4">
                      <p className="max-w-[65ch] text-[15.5px] leading-[1.6] text-[var(--ink-secondary)]">
                        {project.tagline}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-[6px] border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                      <div className="flex flex-wrap items-center gap-1">
                        {project.links.demo && (
                          <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                          >
                            <ExternalLink
                              aria-hidden="true"
                              strokeWidth={1.75}
                              className="h-3.5 w-3.5"
                            />
                            <span>{copy.liveLink}</span>
                            <span className="sr-only"> {copy.opensNewTab}</span>
                          </a>
                        )}

                        {project.links.paper && (
                          <a
                            href={project.links.paper}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                          >
                            <BookOpen
                              aria-hidden="true"
                              strokeWidth={1.75}
                              className="h-3.5 w-3.5"
                            />
                            <span>{copy.paperLink}</span>
                            <span className="sr-only"> {copy.opensNewTab}</span>
                          </a>
                        )}

                        {project.links.repo && (
                          <a
                            href={project.links.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 text-[13px] font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                          >
                            <Github
                              aria-hidden="true"
                              strokeWidth={1.75}
                              className="h-3.5 w-3.5"
                            />
                            <span>{copy.repoLink}</span>
                            <span className="sr-only"> {copy.opensNewTab}</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        className="ml-auto inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[var(--radius-sm)] px-2 text-[13.5px] font-semibold text-[var(--accent)] transition-[color,transform] duration-180 ease-out hover:text-[var(--accent-hover)] active:scale-[0.98]"
                      >
                        <span>{copy.viewArchitecture}</span>
                        <ArrowUpRight
                          aria-hidden="true"
                          strokeWidth={1.75}
                          className="h-4 w-4 transition-transform duration-180 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
