"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Globe,
  Linkedin,
  Mail,
} from "lucide-react";
import {
  type Locale,
  type PortfolioDictionary,
  PROFILE_LINKS,
} from "@/content/portfolio-data";

interface ContactFooterProps {
  locale: Locale;
  contactDict: PortfolioDictionary["contactSection"];
  footerDict: PortfolioDictionary["footer"];
}

export function ContactFooter({
  locale,
  contactDict,
  footerDict,
}: ContactFooterProps) {
  const [copied, setCopied] = useState(false);

  const mailSubject = encodeURIComponent(
    locale === "pt"
      ? "Contato via abraao-dev.tech"
      : "Contact via abraao-dev.tech"
  );
  const newTabHint =
    locale === "pt" ? "(abre em nova aba)" : "(opens in new tab)";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${PROFILE_LINKS.email}?subject=${mailSubject}`;
    }
  };

  const links = [
    {
      label: "GitHub",
      handle: "github.com/Abraao-SPX",
      href: PROFILE_LINKS.github,
      icon: Github,
      external: true,
      download: false,
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/abraaospx",
      href: PROFILE_LINKS.linkedin,
      icon: Linkedin,
      external: true,
      download: false,
    },
    {
      label: locale === "pt" ? "Currículo (PDF)" : "Resume (PDF)",
      handle: locale === "pt" ? "PDF · Download direto" : "PDF · Direct download",
      href: PROFILE_LINKS.cvPdf,
      icon: FileDown,
      external: false,
      download: true,
    },
    {
      label: locale === "pt" ? "PrintWeb (No ar)" : "PrintWeb (Live)",
      handle: "printweb.me",
      href: PROFILE_LINKS.printweb,
      icon: Globe,
      external: true,
      download: false,
    },
  ];

  return (
    <>
      <section
        id="contato"
        className="bg-[var(--bg-canvas)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7">
              <p className="font-mono text-[11.5px] font-medium tracking-wider text-[var(--accent)] uppercase">
                {contactDict.eyebrow}
              </p>
              <h2 className="mt-2.5 text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink)]">
                {contactDict.titleStart}{" "}
                <span className="font-serif-editorial text-[1.12em] font-normal italic text-[var(--accent)]">
                  {contactDict.titleItalic}
                </span>
              </h2>
              <p className="mt-3 max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)]">
                {contactDict.subtitle}
              </p>

              {/* Email Card */}
              <div className="cinema-card mt-8 rounded-[var(--radius-lg)] p-6 sm:p-7">
                <div className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {contactDict.emailCardLabel}
                </div>

                <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Mail
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-5 w-5"
                      />
                    </span>
                    <span className="truncate font-mono text-sm font-semibold text-[var(--ink)] sm:text-base">
                      {PROFILE_LINKS.email}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="cta-primary inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-sm)] px-4 text-xs font-semibold"
                    >
                      {copied ? (
                        <>
                          <Check
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="h-3.5 w-3.5"
                          />
                          <span>{contactDict.copiedButton}</span>
                        </>
                      ) : (
                        <>
                          <Copy
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="h-3.5 w-3.5"
                          />
                          <span>{contactDict.copyButton}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE_LINKS.email}?subject=${mailSubject}`}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border-strong)] bg-[var(--surface-muted)] px-4 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--bg-subtle)]"
                    >
                      <span>{contactDict.writeEmailButton}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-3.5 w-3.5 text-[var(--accent)]"
                      />
                    </a>
                  </div>
                </div>

                <span className="sr-only" aria-live="polite">
                  {copied ? contactDict.copiedButton : ""}
                </span>
              </div>

              {/* Open To List */}
              <div className="cinema-card mt-6 rounded-[var(--radius-lg)] p-6">
                <div className="text-xs font-semibold text-[var(--ink)]">
                  {contactDict.openToTitle}
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {contactDict.openToList.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--sage)]"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Profiles */}
            <div className="lg:col-span-5">
              <div className="mb-3 text-xs font-semibold text-[var(--ink-muted)]">
                {contactDict.elsewhereTitle}
              </div>
              <div className="space-y-3">
                {links.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      download={item.download || undefined}
                      className="cinema-card group flex min-h-[64px] items-center justify-between rounded-[var(--radius-md)] p-4"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink-secondary)] transition-colors group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                          <Icon
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="h-4 w-4"
                          />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-[var(--ink)]">
                            {item.label}
                          </div>
                          <div className="font-mono text-xs text-[var(--ink-muted)]">
                            {item.handle}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        strokeWidth={1.75}
                        className="h-4 w-4 text-[var(--ink-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      />
                      {item.external && (
                        <span className="sr-only"> {newTabHint}</span>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colophon Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg-canvas)] py-10">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <span className="font-serif-editorial text-2xl italic text-[var(--accent)]">
              Abraão Paixão
            </span>
            <span className="text-xs text-[var(--ink-muted)]">
              · {footerDict.location}
            </span>
          </div>

          <div className="text-xs text-[var(--ink-muted)]">
            © {new Date().getFullYear()} {footerDict.signature}
          </div>
        </div>
      </footer>
    </>
  );
}
