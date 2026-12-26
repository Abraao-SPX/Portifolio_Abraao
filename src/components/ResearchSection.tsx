"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  FileDown,
  FileText,
  GraduationCap,
} from "lucide-react";
import {
  type Locale,
  type PortfolioDictionary,
  PROFILE_LINKS,
} from "@/content/portfolio-data";

interface ResearchSectionProps {
  locale: Locale;
  dict: PortfolioDictionary["researchSection"];
}

export function ResearchSection({ locale, dict }: ResearchSectionProps) {
  const [copied, setCopied] = useState(false);
  const [showBibtex, setShowBibtex] = useState(false);

  const copy =
    locale === "pt"
      ? {
          peerReviewed: "SBC · Revisado por Pares",
          sbcButton: "Ver Anais SBC",
          newTab: "(abre em nova aba)",
          cvEyebrow: "Formação · ADS UNINASSAU (2025–Dez/2026)",
          cvTitle: "Currículo Completo (PDF)",
          cvNote:
            "Versão de 1 página pronta para recrutadores, com projetos em produção, stack e publicação na CLIHC 2026.",
          cvCta: "Baixar PDF",
        }
      : {
          peerReviewed: "SBC · Peer-Reviewed",
          sbcButton: "Open SBC Archive",
          newTab: "(opens in new tab)",
          cvEyebrow: "Education · ADS UNINASSAU (2025–Dec 2026)",
          cvTitle: "Full Resume (PDF)",
          cvNote:
            "Recruiter-ready 1-page resume with production systems, technical stack, and the CLIHC 2026 paper.",
          cvCta: "Download PDF",
        };

  const handleCopyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(dict.paper.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setShowBibtex(true);
    }
  };

  return (
    <section
      id="pesquisa"
      className="border-b border-[var(--border)] bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-[11.5px] font-medium tracking-wider text-[var(--accent)] uppercase">
            {dict.eyebrow}
          </p>
          <h2 className="mt-2.5 text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink)]">
            {dict.titleStart}{" "}
            <span className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--cobalt)]">
              {dict.titleItalic}
            </span>
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
            {dict.subtitle}
          </p>
        </div>

        {/* 12-Col Grid: 7 Cols Academic Offprint + Journey, 5 Cols Research Lines + Resume PDF */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols */}
          <div className="space-y-6 lg:col-span-7">
            {/* Academic Journal Offprint Card */}
            <article className="cinema-card relative overflow-hidden rounded-[var(--radius-lg)] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1.5 bg-[var(--cobalt)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cobalt-border)] bg-[var(--cobalt-soft)] px-3 py-1 text-xs font-semibold text-[var(--cobalt)]">
                  <Award
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5"
                  />
                  {dict.paper.stamp}
                </span>
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {copy.peerReviewed}
                </span>
              </div>

              <div className="mt-4 text-xs font-medium text-[var(--accent)]">
                {dict.paper.venue}
              </div>

              <h3 className="font-serif-editorial mt-2 text-2xl leading-snug text-[var(--ink)] sm:text-[1.85rem]">
                {dict.paper.title}
              </h3>

              <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">
                {dict.paper.authors} · {dict.paper.publisher}
              </p>

              <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {dict.paper.story}
              </p>

              {/* Takeaways Box */}
              <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-4 sm:p-5">
                <div className="font-mono text-[10px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                  {dict.paper.takeawaysTitle}
                </div>
                <ul className="mt-2.5 space-y-2">
                  {dict.paper.takeaways.map((point) => (
                    <li
                      key={point}
                      className="flex max-w-[65ch] items-start gap-2.5 text-[13.5px] leading-relaxed text-[var(--ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--cobalt)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Citation Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-5">
                <button
                  type="button"
                  onClick={handleCopyBibtex}
                  className="cta-primary inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] px-4 text-xs font-semibold"
                >
                  {copied ? (
                    <>
                      <Check
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-3.5 w-3.5"
                      />
                      <span>{dict.paper.copiedBibtex}</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-3.5 w-3.5"
                      />
                      <span>{dict.paper.copyBibtex}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowBibtex((v) => !v)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 font-mono text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5 text-[var(--cobalt)]"
                  />
                  <span>BibTeX</span>
                </button>

                <a
                  href={PROFILE_LINKS.sbcPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
                >
                  <BookOpen
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5"
                  />
                  <span>{copy.sbcButton}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-3.5 w-3.5"
                  />
                  <span className="sr-only"> {copy.newTab}</span>
                </a>
              </div>

              <span className="sr-only" aria-live="polite">
                {copied ? dict.paper.copiedBibtex : ""}
              </span>

              {showBibtex && (
                <pre className="mt-4 overflow-x-auto rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-4 font-mono text-[11px] leading-relaxed text-[var(--ink)]">
                  <code>{dict.paper.bibtex}</code>
                </pre>
              )}
            </article>

            {/* Academic Journey Card */}
            <div className="cinema-card rounded-[var(--radius-lg)] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-[var(--ink)]">
                  {dict.journeyTitle}
                </h3>
                <GraduationCap
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-5 w-5 text-[var(--cobalt)]"
                />
              </div>

              <div className="mt-5 space-y-5">
                {dict.journey.map((step, i) => (
                  <div
                    key={step.role}
                    className="relative pl-6 before:absolute before:top-2 before:left-1.5 before:h-full before:w-px before:bg-[var(--border-strong)] last:before:hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 left-0 h-3 w-3 rounded-full border-2 border-[var(--surface)]"
                      style={{
                        backgroundColor:
                          i === 0 ? "var(--cobalt)" : "var(--accent)",
                      }}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--cobalt)]">
                        {step.period}
                      </span>
                      <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 text-[11px] text-[var(--ink-muted)]">
                        {step.tag}
                      </span>
                    </div>
                    <h4 className="mt-1 text-base font-semibold text-[var(--ink)]">
                      {step.role}
                    </h4>
                    <div className="text-xs font-medium text-[var(--ink-secondary)]">
                      {step.place}
                    </div>
                    <p className="mt-1 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {step.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Research Lines + Full Resume (PDF) */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-5 py-4">
              <div className="text-xs font-semibold text-[var(--ink)]">
                {dict.researchFocusTitle}
              </div>
            </div>

            {dict.researchLines.map((line) => (
              <div
                key={line.number}
                className="cinema-card rounded-[var(--radius-lg)] p-6"
              >
                <div className="font-mono text-sm font-semibold text-[var(--cobalt)] tabular-nums">
                  {line.number}
                </div>
                <h3 className="mt-1 text-lg font-semibold text-[var(--ink)]">
                  {line.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {line.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {line.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Full Resume (PDF) Card */}
            <div className="cinema-card flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] p-6 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <div className="min-w-0">
                <div className="font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                  {copy.cvEyebrow}
                </div>
                <div className="mt-1 text-base font-semibold text-[var(--ink)]">
                  {copy.cvTitle}
                </div>
                <p className="mt-1.5 max-w-[65ch] text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {copy.cvNote}
                </p>
              </div>
              <a
                href={PROFILE_LINKS.cvPdf}
                download
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 text-xs font-semibold text-[var(--ink)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <FileDown
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-3.5 w-3.5 text-[var(--cobalt)]"
                />
                <span>{copy.cvCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
