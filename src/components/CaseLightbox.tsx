"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, BookOpen, ExternalLink, Github, X } from "lucide-react";
import { type Locale, type ProjectItem } from "@/content/portfolio-data";
import { PROJECT_META } from "@/content/project-visuals";
import { ProjectDiagram } from "@/components/ui/ProjectDiagrams";
import { cn } from "@/lib/utils";

interface CaseLightboxProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

export function CaseLightbox({ project, locale, onClose }: CaseLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusFrame = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const getFocusableElements = (): HTMLElement[] => {
      const container = dialogRef.current;
      if (!container) return [];
      return Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.getClientRects().length > 0);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!dialogRef.current?.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [project]);

  const labels =
    locale === "pt"
      ? {
          close: "Fechar estudo de caso",
          context: "Contexto",
          engineering: "Engenharia",
          outcome: "Resultado",
          architecture: "Arquitetura & Fluxo de Dados",
          diagramScrollAria:
            "Diagrama de arquitetura expandido; role horizontalmente em telas menores para ver todos os nós.",
          adrHeading: "Registro de Decisão (Mini-ADR)",
          adrDecision: "Decisão Arquitetural",
          adrAlternative: "Alternativa Descartada",
          adrTradeoff: "Trade-off",
          stack: "Tecnologias Utilizadas",
          code: "Ver Código no GitHub",
          live: "Abrir no Ar",
          paper: "Publicação SBC",
          opensNewTab: "(abre em nova aba)",
        }
      : {
          close: "Close case study",
          context: "Context",
          engineering: "Engineering",
          outcome: "Outcome",
          architecture: "Architecture & Data Flow",
          diagramScrollAria:
            "Expanded architecture diagram; scroll horizontally on smaller screens to view all nodes.",
          adrHeading: "Architecture Decision Record (Mini-ADR)",
          adrDecision: "Architectural Decision",
          adrAlternative: "Discarded Alternative",
          adrTradeoff: "Trade-off",
          stack: "Technology Stack",
          code: "View Source on GitHub",
          live: "Open Live Site",
          paper: "SBC Publication",
          opensNewTab: "(opens in new tab)",
        };

  const hasDemo = Boolean(project?.links.demo);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
          }}
          exit={{ opacity: 0, transition: { duration: 0.16 } }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0b101d]/78 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-lightbox-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] },
            }}
            exit={{
              opacity: 0,
              scale: 0.97,
              y: 8,
              transition: { duration: 0.16, ease: "easeIn" },
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[1020px] overflow-y-auto rounded-[var(--radius-lg)] border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card-hover)]"
          >
            {/* Technical Blueprint Header */}
            <div className="blueprint-surface relative border-b border-[var(--border)] px-5 pt-7 pb-6 sm:px-8 sm:pt-9 sm:pb-7">
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="absolute top-4 right-4 flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97]"
              >
                <X
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4.5 w-4.5"
                />
              </button>

              <div className="min-w-0 pr-14">
                <div className="mb-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--ink-secondary)]">
                  <span className="font-semibold text-[var(--accent)] tabular-nums">
                    #{project.id}
                  </span>
                  <span className="rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                    {project.badge}
                  </span>
                  <span className="tabular-nums">{project.year}</span>
                  {PROJECT_META[project.slug] && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {locale === "pt"
                          ? PROJECT_META[project.slug].locationPt
                          : PROJECT_META[project.slug].locationEn}
                      </span>
                    </>
                  )}
                </div>
                <h2
                  id="case-lightbox-title"
                  className="text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-8 p-5 sm:p-8">
              <p className="max-w-[65ch] text-[16.5px] leading-relaxed text-[var(--ink-secondary)]">
                {project.tagline}
              </p>

              {/* Key Highlights Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-4"
                  >
                    <div className="font-mono text-[10.5px] tracking-wider text-[var(--ink-muted)] uppercase">
                      {h.label}
                    </div>
                    <div className="mt-1.5 text-[15px] font-semibold text-[var(--ink)] tabular-nums">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Expanded Architecture Diagram + Pipeline Steps */}
              <div className="blueprint-surface rounded-[var(--radius-md)] border border-[var(--border)] p-4 sm:p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                    {labels.architecture}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                    Case #{project.id}
                  </span>
                </div>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={labels.diagramScrollAria}
                  className="overflow-x-auto rounded-[var(--radius-sm)] pb-2"
                >
                  <div className="min-w-[460px]">
                    <ProjectDiagram
                      type={project.diagramType}
                      locale={locale}
                      variant="modal"
                    />
                  </div>
                </div>
                <ol className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
                  {project.architectureSteps.map((step, i) => (
                    <li
                      key={step}
                      className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      <span className="text-[var(--accent)] tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Mini-ADR Block */}
              {project.adr && (
                <section
                  aria-label={labels.adrHeading}
                  className="rounded-r-[var(--radius-md)] border-l-2 border-[var(--accent)] bg-[var(--surface-muted)] px-5 py-5 sm:px-6"
                >
                  <p className="mb-4 font-mono text-[11px] font-medium tracking-wider text-[var(--accent)] uppercase">
                    {labels.adrHeading}
                  </p>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div>
                      <h3 className="font-mono text-[11px] tracking-wider text-[var(--ink)] uppercase">
                        {labels.adrDecision}
                      </h3>
                      <p className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                        {project.adr.decision}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                        {labels.adrAlternative}
                      </h3>
                      <p className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                        {project.adr.alternative}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-mono text-[11px] tracking-wider text-[var(--amber)] uppercase">
                        {labels.adrTradeoff}
                      </h3>
                      <p className="mt-2 max-w-[65ch] text-[14.5px] leading-[1.6] text-[var(--ink-secondary)]">
                        {project.adr.tradeoff}
                      </p>
                    </div>
                  </div>
                </section>
              )}

              {/* Narrative Grid */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div>
                  <h3 className="font-mono text-[11px] tracking-wider text-[var(--accent)] uppercase">
                    01 · {labels.context}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
                    {project.humanStory}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-wider text-[var(--ink)] uppercase">
                    02 · {labels.engineering}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
                    {project.engineeringSolution}
                  </p>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] tracking-wider text-[var(--sage)] uppercase">
                    03 · {labels.outcome}
                  </h3>
                  <p className="mt-2.5 max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
                    {project.impactResult}
                  </p>
                </div>
              </div>

              {/* Stack */}
              <div>
                <h3 className="mb-3 font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                  {labels.stack}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] px-3 py-1.5 font-mono text-[12px] text-[var(--ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-primary inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] px-5 text-sm font-semibold sm:w-auto"
                  >
                    <ExternalLink
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-4 w-4"
                    />
                    <span>{labels.live}</span>
                    <span className="sr-only"> {labels.opensNewTab}</span>
                  </a>
                )}

                {project.links.paper && (
                  <a
                    href={project.links.paper}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] px-5 text-sm font-semibold sm:w-auto",
                      hasDemo
                        ? "border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] active:scale-[0.98]"
                        : "cta-primary"
                    )}
                  >
                    <BookOpen
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-4 w-4"
                    />
                    <span>{labels.paper}</span>
                    <span className="sr-only"> {labels.opensNewTab}</span>
                  </a>
                )}

                {project.links.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink-muted)] active:scale-[0.98] sm:w-auto"
                  >
                    <Github
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-4 w-4"
                    />
                    <span>{labels.code}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-3.5 w-3.5 text-[var(--ink-muted)]"
                    />
                    <span className="sr-only"> {labels.opensNewTab}</span>
                  </a>
                )}

                {project.links.secondaryRepo && (
                  <a
                    href={project.links.secondaryRepo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)] sm:w-auto"
                  >
                    <span>{project.links.secondaryRepo.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-3.5 w-3.5"
                    />
                    <span className="sr-only"> {labels.opensNewTab}</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
