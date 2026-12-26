"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { type Locale } from "@/content/portfolio-data";
import { cn } from "@/lib/utils";

const SECTION_IDS = [
  "projetos",
  "painel",
  "pesquisa",
  "como-trabalho",
  "contato",
] as const;

type SectionId = (typeof SECTION_IDS)[number];

interface NavbarProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  theme: "light" | "dark";
  onThemeChange: (theme: "light" | "dark") => void;
}

export function Navbar({
  locale,
  onLocaleChange,
  theme,
  onThemeChange,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | "">("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y < 120) {
        setActiveSection("");
      } else if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contato");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const visible = new Set<SectionId>();

    const pickActive = () => {
      if (window.scrollY < 120) {
        setActiveSection("");
        return;
      }
      const next = SECTION_IDS.find((id) => visible.has(id));
      if (next) {
        setActiveSection(next);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId;
          if (entry.isIntersecting) {
            visible.add(id);
          } else {
            visible.delete(id);
          }
        }
        pickActive();
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.15],
      }
    );

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const labels =
    locale === "pt"
      ? {
          projects: "Projetos",
          stack: "Stack",
          research: "Pesquisa",
          process: "Como Trabalho",
          contact: "Contato",
          cta: "Entrar em contato",
          navLabel: "Navegação principal",
          mobileNavLabel: "Navegação mobile",
          languageGroup: "Idioma",
          switchTheme:
            theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro",
          openMenu: "Abrir menu de navegação",
          closeMenu: "Fechar menu de navegação",
        }
      : {
          projects: "Projects",
          stack: "Stack",
          research: "Research",
          process: "How I Work",
          contact: "Contact",
          cta: "Get in touch",
          navLabel: "Main navigation",
          mobileNavLabel: "Mobile navigation",
          languageGroup: "Language",
          switchTheme:
            theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
          openMenu: "Open navigation menu",
          closeMenu: "Close navigation menu",
        };

  const navItems: { id: SectionId; label: string; href: string }[] = [
    { id: "projetos", label: labels.projects, href: "#projetos" },
    { id: "painel", label: labels.stack, href: "#painel" },
    { id: "pesquisa", label: labels.research, href: "#pesquisa" },
    { id: "como-trabalho", label: labels.process, href: "#como-trabalho" },
    { id: "contato", label: labels.contact, href: "#contato" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6">
      <div
        className={cn(
          "mx-auto flex h-[60px] max-w-[1240px] items-center justify-between gap-3 rounded-[var(--radius-md)] px-3.5 transition-[background-color,border-color,box-shadow] duration-200 ease-out sm:px-5",
          scrolled
            ? "border border-[var(--border)] bg-[var(--bg-canvas)]/90 shadow-[var(--shadow-card)] backdrop-blur-md"
            : "border border-transparent bg-transparent"
        )}
      >
        {/* Brand */}
        <a
          href="#top"
          className="group flex min-h-[44px] min-w-0 items-center gap-3 rounded-lg pr-1"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] transition-transform duration-200 ease-out group-hover:scale-[1.04]">
            <span className="font-serif-editorial text-xl text-[var(--ink)] italic">
              A
            </span>
            <span className="ml-0.5 h-1.5 w-1.5 translate-y-1.5 rounded-full bg-[var(--accent)]" />
          </span>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-sm font-semibold tracking-tight text-[var(--ink)]">
              Abraão Paixão
            </div>
            <div className="truncate font-mono text-[10.5px] text-[var(--ink-muted)]">
              abraao-dev.tech
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label={labels.navLabel} className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-[13.5px] font-medium whitespace-nowrap transition-[background-color,color] duration-150 ease-out",
                  isActive
                    ? "bg-[var(--surface-elevated)] text-[var(--ink)]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Controls */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
            title={labels.switchTheme}
            aria-label={labels.switchTheme}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-[var(--border-strong)] hover:text-[var(--ink)] active:scale-[0.98]"
          >
            {theme === "dark" ? (
              <Sun
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-4 w-4 text-[var(--accent)]"
              />
            ) : (
              <Moon aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
            )}
          </button>

          <div
            role="group"
            aria-label={labels.languageGroup}
            className="flex h-9 items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
          >
            <button
              type="button"
              aria-pressed={locale === "pt"}
              onClick={() => onLocaleChange("pt")}
              className={cn(
                "rounded-lg px-2.5 py-1.5 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98]",
                locale === "pt"
                  ? "bg-[var(--surface-elevated)] font-semibold text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              PT
            </button>
            <button
              type="button"
              aria-pressed={locale === "en"}
              onClick={() => onLocaleChange("en")}
              className={cn(
                "rounded-lg px-2.5 py-1.5 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.98]",
                locale === "en"
                  ? "bg-[var(--surface-elevated)] font-semibold text-[var(--ink)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              )}
            >
              EN
            </button>
          </div>

          <a
            href="#contato"
            className="cta-primary inline-flex h-9 items-center rounded-xl px-4 text-[13px] font-semibold whitespace-nowrap"
          >
            {labels.cta}
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onThemeChange(theme === "dark" ? "light" : "dark")}
            title={labels.switchTheme}
            aria-label={labels.switchTheme}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-[var(--border-strong)] active:scale-[0.97]"
          >
            {theme === "dark" ? (
              <Sun
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-4 w-4 text-[var(--accent)]"
              />
            ) : (
              <Moon aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
            )}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? labels.closeMenu : labels.openMenu}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-[var(--border-strong)] active:scale-[0.97]"
          >
            {mobileOpen ? (
              <X aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-[1240px] rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-[var(--shadow-card-hover)] lg:hidden"
          >
            <nav aria-label={labels.mobileNavLabel} className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium transition-[background-color,color] duration-150 ease-out",
                      isActive
                        ? "bg-[var(--surface-elevated)] text-[var(--ink)]"
                        : "text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)]"
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      aria-hidden="true"
                      strokeWidth={1.75}
                      className="h-4 w-4 text-[var(--accent)]"
                    />
                  </a>
                );
              })}
            </nav>

            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3">
              <div
                role="group"
                aria-label={labels.languageGroup}
                className="flex min-h-[44px] items-center rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-0.5 font-mono text-xs"
              >
                <button
                  type="button"
                  aria-pressed={locale === "pt"}
                  onClick={() => onLocaleChange("pt")}
                  className={cn(
                    "min-h-[44px] min-w-[44px] rounded-lg px-3 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
                    locale === "pt"
                      ? "bg-[var(--surface)] font-semibold text-[var(--ink)] shadow-sm"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  )}
                >
                  PT
                </button>
                <button
                  type="button"
                  aria-pressed={locale === "en"}
                  onClick={() => onLocaleChange("en")}
                  className={cn(
                    "min-h-[44px] min-w-[44px] rounded-lg px-3 transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
                    locale === "en"
                      ? "bg-[var(--surface)] font-semibold text-[var(--ink)] shadow-sm"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  )}
                >
                  EN
                </button>
              </div>

              <a
                href="#contato"
                onClick={() => setMobileOpen(false)}
                className="cta-primary flex min-h-[44px] flex-1 items-center justify-center rounded-xl px-4 text-sm font-semibold whitespace-nowrap"
              >
                {labels.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
