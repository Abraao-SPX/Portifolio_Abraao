"use client";

import React from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  PROFILE_LINKS,
  type Locale,
  type ProjectItem,
} from "@/content/portfolio-data";
import { PROJECT_META } from "@/content/project-visuals";

const ANCHOR_SLUGS = [
  "printweb",
  "transaction-event-processor",
  "caronaju",
] as const;

interface HeroSectionProps {
  locale: Locale;
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

export function HeroSection({
  locale,
  projects,
  onOpenProject,
}: HeroSectionProps) {
  const anchorProjects = ANCHOR_SLUGS.map((slug) =>
    projects.find((project) => project.slug === slug)
  ).filter((project): project is ProjectItem => project !== undefined);

  const copy =
    locale === "pt"
      ? {
          eyebrow: "Abraão Paixão · Desenvolvedor Back-end & Full-Stack",
          line1: "Engenharia Back-end,",
          line2: "Sistemas Distribuídos",
          line3: "e Pesquisa Aplicada.",
          subheadline:
            "Construo APIs e arquiteturas orientadas a eventos com Java/Spring Boot, Apache Kafka e Redis, além de produtos full-stack em React e Flutter. Em busca de oportunidades Júnior/Pleno (Brasil & Remoto) e autor de artigo aceito na CLIHC-SDC 2026 / SBC.",
          primaryCta: "Ver Projetos",
          secondaryCta: "Baixar CV (PDF)",
          quickContact: "Contato",
          profileTitle: "Perfil & Foco",
          profileBadge: "Aracaju/SE · UTC-3",
          profileBio:
            "Graduando em Análise e Desenvolvimento de Sistemas na UNINASSAU (2025 – Dez/2026), com inglês técnico para leitura e documentação. Aberto a vagas CLT, PJ ou trabalho remoto em times de engenharia.",
          anchorLabel: "Cases âncora",
          anchorCaption: "3 de 6 projetos em destaque",
          meta: [
            { label: "Base", value: "Aracaju, SE · UTC-3" },
            { label: "Formação", value: "ADS · UNINASSAU (2025–2026)" },
            { label: "Publicação", value: "CLIHC-SDC 2026 / SBC" },
            { label: "Disponibilidade", value: "Júnior/Pleno · CLT/PJ/Remoto" },
          ],
        }
      : {
          eyebrow: "Abraão Paixão · Back-end & Full-Stack Developer",
          line1: "Back-end Engineering,",
          line2: "Distributed Systems",
          line3: "& Applied Research.",
          subheadline:
            "I build event-driven APIs and architectures with Java/Spring Boot, Apache Kafka, and Redis, alongside full-stack products in React and Flutter. Open to Junior/Mid-level roles (Brazil & Remote) and author of an accepted paper at CLIHC-SDC 2026 / SBC.",
          primaryCta: "View Projects",
          secondaryCta: "Download CV (PDF)",
          quickContact: "Contact",
          profileTitle: "Profile & Focus",
          profileBadge: "Aracaju, BR · UTC-3",
          profileBio:
            "Undergraduate in Systems Analysis and Development at UNINASSAU (2025 – Dec/2026), with technical reading fluency in English. Open to full-time, contract, or remote engineering opportunities.",
          anchorLabel: "Anchor cases",
          anchorCaption: "3 of 6 featured projects",
          meta: [
            { label: "Based in", value: "Aracaju, BR · UTC-3" },
            { label: "Degree", value: "ADS · UNINASSAU (2025–2026)" },
            { label: "Publication", value: "CLIHC-SDC 2026 / SBC" },
            { label: "Availability", value: "Junior/Mid · Remote/Brazil" },
          ],
        };

  return (
    <section
      id="top"
      className="relative w-full border-b border-[var(--border)] bg-[var(--bg-canvas)] pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Immediately visible for optimal LCP */}
          <div className="lg:col-span-7">
            <p className="mb-5 font-mono text-[12px] tracking-wider text-[var(--accent)] uppercase">
              {copy.eyebrow}
            </p>

            <h1 className="text-[clamp(2.2rem,5vw,4.15rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[var(--ink)]">
              <span className="block">{copy.line1}</span>
              <span className="block">{copy.line2}</span>
              <span className="font-serif-editorial block text-[1.06em] leading-[1.12] font-normal tracking-[-0.01em] text-[var(--accent)] italic">
                {copy.line3}
              </span>
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.6] text-[var(--ink-secondary)] sm:text-[18px]">
              {copy.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#projetos"
                className="cta-primary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-sm)] py-2 pr-5 pl-6 text-[14.5px] font-semibold"
              >
                <span>{copy.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4"
                />
              </a>

              <a
                href={PROFILE_LINKS.cvPdf}
                download
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-input,var(--border-strong))] bg-[var(--surface)] py-2 pr-6 pl-5 text-[14.5px] font-medium text-[var(--ink)] transition-[background-color,border-color,color,transform] duration-180 ease-out hover:bg-[var(--surface-hover)] active:scale-[0.98]"
              >
                <Download
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 text-[var(--ink-secondary)]"
                />
                <span>{copy.secondaryCta}</span>
              </a>
            </div>

            {/* Compact quick links for recruiters */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-[var(--ink-secondary)] transition-[color,transform] duration-150 ease-out hover:text-[var(--ink)] active:scale-[0.98]"
              >
                <Github
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 text-[var(--ink-muted)]"
                />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-[var(--ink-secondary)] transition-[color,transform] duration-150 ease-out hover:text-[var(--ink)] active:scale-[0.98]"
              >
                <Linkedin
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 text-[var(--ink-muted)]"
                />
                <span>LinkedIn</span>
              </a>

              <a
                href="#contato"
                className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-[var(--ink-secondary)] transition-[color,transform] duration-150 ease-out hover:text-[var(--ink)] active:scale-[0.98]"
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 text-[var(--ink-muted)]"
                />
                <span>{copy.quickContact}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Profile & Focus + 3 Anchor Cases */}
          <aside className="cinema-card overflow-hidden rounded-[var(--radius-lg)] lg:col-span-5">
            <div className="border-b border-[var(--border)] bg-[var(--surface-muted)] px-5 py-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[16px] font-semibold tracking-tight text-[var(--ink)]">
                  {copy.profileTitle}
                </h2>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {copy.profileBadge}
                </span>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--ink-secondary)]">
                {copy.profileBio}
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-2.5">
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--ink)] uppercase">
                {copy.anchorLabel}
              </span>
              <span className="font-mono text-[11px] text-[var(--ink-muted)] tabular-nums">
                {copy.anchorCaption}
              </span>
            </div>

            <ul className="divide-y divide-[var(--border)]">
              {anchorProjects.map((project) => {
                const meta = PROJECT_META[project.slug];
                return (
                  <li key={project.slug}>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="group flex min-h-[56px] w-full items-center justify-between gap-3 px-5 py-3 text-left transition-[background-color,transform] duration-150 ease-out hover:bg-[var(--surface-muted)] active:scale-[0.99]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-mono text-[11.5px] font-semibold text-[var(--accent)] tabular-nums">
                          {project.id}
                        </span>
                        <div className="min-w-0">
                          <div className="text-[14px] font-semibold text-[var(--ink)]">
                            {project.title}
                          </div>
                          <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {locale === "pt"
                              ? meta?.keyMetricPt
                              : meta?.keyMetricEn}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-[color,transform] duration-160 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>

        {/* Bottom metadata rail (no truncate clipping on mobile) */}
        <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border)] pt-7 lg:grid-cols-4">
          {copy.meta.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-[14px] leading-snug font-medium text-[var(--ink)]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
