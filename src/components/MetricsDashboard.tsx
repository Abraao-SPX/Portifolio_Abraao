"use client";

import React, { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  type Locale,
  type PortfolioDictionary,
  type ProjectItem,
  PROFILE_LINKS,
} from "@/content/portfolio-data";
import { cn } from "@/lib/utils";

interface MetricsDashboardProps {
  locale: Locale;
  craftDict: PortfolioDictionary["craftSection"];
  githubShelf: PortfolioDictionary["projectsSection"]["githubShelf"];
  projects: ProjectItem[];
  onOpenProject: (project: ProjectItem) => void;
}

function findMatchingProject(
  projects: ProjectItem[],
  label: string
): ProjectItem | undefined {
  const normalized = label.trim().toLowerCase();
  if (!normalized) return undefined;

  return (
    projects.find((p) => p.title.toLowerCase() === normalized) ??
    projects.find(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        normalized.includes(p.title.toLowerCase()) ||
        p.slug.toLowerCase() === normalized
    )
  );
}

export function MetricsDashboard({
  locale,
  craftDict,
  githubShelf,
  projects,
  onOpenProject,
}: MetricsDashboardProps) {
  const [activeLayer, setActiveLayer] = useState<string>(craftDict.groups[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const stats =
    locale === "pt"
      ? [
          {
            label: "Imagem Biométrica",
            value: "864 MB",
            note: "Container ONNX ARM64",
          },
          {
            label: "Mensageria",
            value: "6 Part.",
            note: "Kafka CQRS + Redis",
          },
          {
            label: "No Ar",
            value: "printweb.me",
            note: "Produto em produção",
          },
          {
            label: "Publicação",
            value: "CLIHC-SDC",
            note: "Artigo aceito SBC",
          },
        ]
      : [
          {
            label: "Biometric Image",
            value: "864 MB",
            note: "ONNX ARM64 container",
          },
          {
            label: "Messaging",
            value: "6 Part.",
            note: "Kafka CQRS + Redis",
          },
          {
            label: "In Production",
            value: "printweb.me",
            note: "Live web product",
          },
          {
            label: "Publication",
            value: "CLIHC-SDC",
            note: "Accepted SBC paper",
          },
        ];

  const headerCopy =
    locale === "pt"
      ? {
          eyebrow: "Painel de Engenharia",
          titleStart: "Números reais e",
          titleItalic: "arquitetura por camada.",
          subtitle:
            "Resumo objetivo dos sistemas em produção e mapa das tecnologias pelo papel que cumprem em cada camada.",
          newTab: "(abre em nova aba)",
          openCasePrefix: "Abrir estudo de caso",
          githubItemPrefix: "Ver no GitHub",
        }
      : {
          eyebrow: "Engineering Metrics",
          titleStart: "Real numbers and",
          titleItalic: "stack by layer.",
          subtitle:
            "Concrete numbers from production systems and a map of each technology by its actual architectural role.",
          newTab: "(opens in new tab)",
          openCasePrefix: "Open case study",
          githubItemPrefix: "View on GitHub",
        };

  const currentGroup =
    craftDict.groups.find((g) => g.id === activeLayer) ?? craftDict.groups[0];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = craftDict.groups.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextGroup = craftDict.groups[nextIndex];
      setActiveLayer(nextGroup.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="painel"
      className="border-b border-[var(--border)] bg-[var(--bg-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] tracking-wider text-[var(--accent)] uppercase">
              {headerCopy.eyebrow}
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink)]">
              {headerCopy.titleStart} {headerCopy.titleItalic}
            </h2>
          </div>
          <p className="max-w-[65ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)] md:max-w-md">
            {headerCopy.subtitle}
          </p>
        </div>

        {/* 4-Card Technical Metrics Row */}
        <div className="grid grid-cols-1 gap-4 min-[440px]:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="cinema-card min-w-0 rounded-[var(--radius-md)] p-5 sm:p-6"
            >
              <div className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                {item.label}
              </div>
              <div className="mt-3 text-2xl font-semibold tracking-tight whitespace-nowrap text-[var(--ink)] tabular-nums sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-2 text-[13px] text-[var(--ink-secondary)]">
                {item.note}
              </div>
            </div>
          ))}
        </div>

        {/* Layered Stack Switcher (WAI-ARIA Tabs) */}
        <div className="cinema-card mt-8 rounded-[var(--radius-lg)] p-5 sm:p-8">
          <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-center">
            <div
              role="tablist"
              aria-label={locale === "pt" ? "Camadas da stack" : "Stack layers"}
              className="flex flex-wrap gap-2"
            >
              {craftDict.groups.map((group, index) => {
                const active = group.id === currentGroup.id;
                return (
                  <button
                    key={group.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    role="tab"
                    type="button"
                    id={`stack-tab-${group.id}`}
                    aria-controls={`stack-panel-${group.id}`}
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveLayer(group.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={cn(
                      "min-h-[44px] rounded-[var(--radius-sm)] px-4 text-[13.5px] font-medium transition-colors active:scale-[0.98]",
                      active
                        ? "cta-primary"
                        : "border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                    )}
                  >
                    {group.title}
                  </button>
                );
              })}
            </div>
            <p className="max-w-sm text-[13.5px] leading-[1.55] text-[var(--ink-secondary)]">
              {currentGroup.description}
            </p>
          </div>

          <div
            role="tabpanel"
            id={`stack-panel-${currentGroup.id}`}
            aria-labelledby={`stack-tab-${currentGroup.id}`}
            tabIndex={0}
            className="mt-6 grid grid-cols-1 gap-4 rounded-[var(--radius-md)] focus:outline-none md:grid-cols-2 lg:grid-cols-3"
          >
            {currentGroup.items.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[16px] font-semibold text-[var(--ink)]">
                      {item.name}
                    </h3>
                    {item.core && (
                      <span className="shrink-0 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--ink)] uppercase">
                        Core
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[11.5px] text-[var(--ink-muted)]">
                    {item.role}
                  </p>
                  <p className="mt-3 max-w-[65ch] text-[13.5px] leading-[1.6] text-[var(--ink-secondary)]">
                    {item.story}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3">
                  {item.projects.map((p) => {
                    const matched = findMatchingProject(projects, p);
                    if (matched) {
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => onOpenProject(matched)}
                          aria-label={`${headerCopy.openCasePrefix}: ${matched.title}`}
                          className="inline-flex min-h-[32px] items-center rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                        >
                          {p}
                        </button>
                      );
                    }
                    return (
                      <span
                        key={p}
                        className="inline-flex min-h-[32px] items-center rounded-md bg-[var(--surface)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--ink-muted)]"
                      >
                        {p}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Open-Source Shelf */}
        <div className="mt-6 flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
              {githubShelf.eyebrow}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-[var(--ink)]">
              {githubShelf.title}
            </h3>
            <p className="mt-2 max-w-[65ch] text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
              {githubShelf.description}
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
            {githubShelf.items.map((item) => (
              <a
                key={item.name}
                href={PROFILE_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${headerCopy.githubItemPrefix}: ${item.name} ${headerCopy.newTab}`}
                className="group flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-4 transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)]"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-[13.5px] font-semibold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {item.name}
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                    />
                  </div>
                  <div className="mt-1 font-mono text-[10.5px] text-[var(--accent)]">
                    {item.tech}
                  </div>
                  <p className="mt-2 text-[12.5px] leading-[1.5] text-[var(--ink-secondary)]">
                    {item.note}
                  </p>
                </div>
                <span className="sr-only"> {headerCopy.newTab}</span>
              </a>
            ))}
          </div>

          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <span>{githubShelf.cta}</span>
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={1.75}
              className="h-3.5 w-3.5"
            />
            <span className="sr-only"> {headerCopy.newTab}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
