"use client";

import React from "react";
import { type Locale, type PortfolioDictionary } from "@/content/portfolio-data";

interface ProcessSectionProps {
  locale: Locale;
  principles: PortfolioDictionary["craftSection"]["principles"];
}

export function ProcessSection({ locale, principles }: ProcessSectionProps) {
  const copy =
    locale === "pt"
      ? {
          eyebrow: "Como Trabalho",
          titleStart: "Do problema humano ao",
          titleItalic: "serviço em produção.",
          subtitle:
            "Quatro hábitos de engenharia que guiam cada decisão — do rascunho arquitetural até o deploy em servidor Linux.",
        }
      : {
          eyebrow: "How I Work",
          titleStart: "From human problem to",
          titleItalic: "production service.",
          subtitle:
            "Four engineering habits behind every decision — from architecture notes to hardened Linux deployments.",
        };

  return (
    <section
      id="como-trabalho"
      className="border-b border-[var(--border)] bg-[var(--bg-subtle)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-[11.5px] tracking-wider text-[var(--accent)] uppercase">
              {copy.eyebrow}
            </p>
            <h2 className="text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink)]">
              {copy.titleStart} {copy.titleItalic}
            </h2>
          </div>
          <p className="max-w-[65ch] text-[15.5px] leading-[1.65] text-[var(--ink-secondary)] md:max-w-md">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--border)] pt-10 md:grid-cols-2">
          {principles.map((item, idx) => (
            <div
              key={item.title}
              className="flex gap-5 border-b border-[var(--border)] pb-8"
            >
              <span className="font-mono text-[13px] font-semibold text-[var(--accent)] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[18px] font-semibold tracking-tight text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-base leading-[1.65] text-[var(--ink-secondary)]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
