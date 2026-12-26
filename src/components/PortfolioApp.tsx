"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { MotionConfig } from "motion/react";
import {
  type Locale,
  type ProjectItem,
  portfolioContent,
} from "@/content/portfolio-data";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { MetricsDashboard } from "@/components/MetricsDashboard";
import { ResearchSection } from "@/components/ResearchSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactFooter } from "@/components/ContactFooter";

const CaseLightbox = dynamic(
  () => import("@/components/CaseLightbox").then((m) => m.CaseLightbox),
  { ssr: false }
);

const STORAGE_THEME_KEY = "abraao_theme_v6";
const STORAGE_LOCALE_KEY = "abraao_locale";

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("pt");
  // Default to Pilar 2 Light Palette (off-white #F4F6FA + cobalt #0043A8)
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(
    null
  );

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem(
        STORAGE_LOCALE_KEY
      ) as Locale | null;
      if (savedLocale === "pt" || savedLocale === "en") {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale === "pt" ? "pt-BR" : "en";
      }

      const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) as
        | "light"
        | "dark"
        | null;
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "light");
      }
    } catch {
      // ignore storage errors
    }

    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get("case");
      setActiveProjectSlug(slug);
    };

    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const updateActiveCase = useCallback((slug: string | null) => {
    setActiveProjectSlug(slug);
    try {
      const url = new URL(window.location.href);
      if (slug) {
        url.searchParams.set("case", slug);
      } else {
        url.searchParams.delete("case");
      }
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.pushState({ caseSlug: slug }, "", nextUrl);
    } catch {
      // ignore history errors
    }
  }, []);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      localStorage.setItem(STORAGE_LOCALE_KEY, nextLocale);
      document.documentElement.lang = nextLocale === "pt" ? "pt-BR" : "en";
    } catch {
      // ignore
    }
  };

  const handleThemeChange = (nextTheme: "light" | "dark") => {
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
    } catch {
      // ignore
    }
  };

  const dict = portfolioContent[locale];

  const activeProject: ProjectItem | null = useMemo(() => {
    if (!activeProjectSlug) return null;
    return dict.projects.find((p) => p.slug === activeProjectSlug) ?? null;
  }, [activeProjectSlug, dict.projects]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg-canvas)] text-[var(--ink)]">
        <div inert={Boolean(activeProject)}>
          {/* Skip Link */}
          <a
            href="#projetos"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-[var(--radius-sm)] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold cta-primary"
          >
            {locale === "pt" ? "Pular para os projetos" : "Skip to projects"}
          </a>

          <Navbar
            locale={locale}
            onLocaleChange={handleLocaleChange}
            theme={theme}
            onThemeChange={handleThemeChange}
          />

          <main>
            <HeroSection
              locale={locale}
              projects={dict.projects}
              onOpenProject={(project) => updateActiveCase(project.slug)}
            />

            <FeaturedProjects
              locale={locale}
              projects={dict.projects}
              onOpenProject={(project) => updateActiveCase(project.slug)}
            />

            <MetricsDashboard
              locale={locale}
              craftDict={dict.craftSection}
              githubShelf={dict.projectsSection.githubShelf}
              projects={dict.projects}
              onOpenProject={(project) => updateActiveCase(project.slug)}
            />

            <ResearchSection locale={locale} dict={dict.researchSection} />

            <ProcessSection
              locale={locale}
              principles={dict.craftSection.principles}
            />

            <ContactFooter
              locale={locale}
              contactDict={dict.contactSection}
              footerDict={dict.footer}
            />
          </main>
        </div>

        <CaseLightbox
          project={activeProject}
          locale={locale}
          onClose={() => updateActiveCase(null)}
        />
      </div>
    </MotionConfig>
  );
}
