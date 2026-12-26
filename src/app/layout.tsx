import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import React from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://abraao-dev.tech"),
  alternates: {
    canonical: "https://abraao-dev.tech/",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/preview.png",
  },
  title: "Abraão Paixão — Engenheiro de Software & Pesquisador",
  description:
    "Portfólio pessoal de Abraão Paixão (abraao-dev.tech). Engenharia de Software Back-end, Sistemas Distribuídos (Java, Spring Boot, Kafka, Redis, OCI), Full-Stack e Pesquisa Científica publicada na CLIHC 2026 / SBC.",
  keywords: [
    "Abraão Paixão",
    "abraao-dev.tech",
    "Abraao-SPX",
    "Engenheiro de Software Back-end",
    "Java Spring Boot",
    "Apache Kafka",
    "Arquitetura Distribuída",
    "CQRS",
    "Redis",
    "Oracle Cloud Infrastructure",
    "CLIHC 2026",
    "CaronaJu",
    "PrintWeb",
    "IncluEdu Engine",
    "NeuroFlow",
    "Flutter",
  ],
  authors: [{ name: "Abraão Silva Paixão", url: "https://abraao-dev.tech/" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://abraao-dev.tech/",
    siteName: "Abraão Paixão · Engenharia de Software & Pesquisa",
    title: "Abraão Paixão — Engenheiro de Software & Pesquisador",
    description:
      "Construo sistemas distribuídos robustos no back-end pensados para pessoas reais — do Java/Kafka e nuvem ARM na OCI à pesquisa publicada na CLIHC 2026 / SBC.",
    images: [
      {
        url: "https://abraao-dev.tech/preview.png",
        width: 1200,
        height: 630,
        alt: "Abraão Paixão — Engenheiro de Software Back-end & Pesquisador CLIHC 2026",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abraão Paixão — Engenheiro de Software & Pesquisador",
    description:
      "Engenharia de Software Back-end & Full-Stack (Java/Spring Boot, Kafka, Redis, OCI, React, Flutter) · Pesquisador CLIHC 2026 / SBC.",
    images: ["https://abraao-dev.tech/preview.png"],
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("abraao_theme_v6");document.documentElement.setAttribute("data-theme",t==="dark"?"dark":"light");var l=localStorage.getItem("abraao_locale");if(l==="en"||l==="pt"){document.documentElement.setAttribute("lang",l==="en"?"en":"pt-BR");}}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://abraao-dev.tech/#website",
      url: "https://abraao-dev.tech/",
      name: "Abraão Paixão — Engenheiro de Software & Pesquisador",
      inLanguage: ["pt-BR", "en"],
      publisher: { "@id": "https://abraao-dev.tech/#person" },
    },
    {
      "@type": "ProfilePage",
      "@id": "https://abraao-dev.tech/#profile",
      url: "https://abraao-dev.tech/",
      name: "Abraão Paixão — Portfólio de Engenharia de Software & Pesquisa",
      isPartOf: { "@id": "https://abraao-dev.tech/#website" },
      mainEntity: { "@id": "https://abraao-dev.tech/#person" },
      dateModified: "2026-12-25",
    },
    {
      "@type": "Person",
      "@id": "https://abraao-dev.tech/#person",
      name: "Abraão Silva Paixão",
      givenName: "Abraão",
      familyName: "Paixão",
      url: "https://abraao-dev.tech/",
      jobTitle: "Engenheiro de Software Back-end & Full-Stack",
      email: "mailto:abraao.aspx@hotmail.com",
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "UNINASSAU",
      },
      knowsAbout: [
        "Java",
        "Spring Boot",
        "Apache Kafka",
        "Redis",
        "Sistemas Distribuídos",
        "CQRS",
        "Oracle Cloud Infrastructure",
        "Docker",
        "TypeScript",
        "Next.js",
        "Flutter",
        "Interação Humano-Computador",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Aracaju",
        addressRegion: "SE",
        addressCountry: "BR",
      },
      sameAs: [
        "https://github.com/Abraao-SPX",
        "https://linkedin.com/in/abraaospx",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      headline:
        "CaronaJu: Plataforma P2P de Mobilidade Sustentável para Estudantes de Aracaju",
      author: [
        { "@type": "Person", name: "Gabriel David Vacirca" },
        { "@type": "Person", name: "Paulo Rafael" },
        { "@id": "https://abraao-dev.tech/#person" },
        { "@type": "Person", name: "Carol Zambanini" },
        { "@type": "Person", name: "Pedro Henrique" },
      ],
      datePublished: "2026-05-06",
      publisher: {
        "@type": "Organization",
        name: "Sociedade Brasileira de Computação (SBC) — CLIHC 2026",
      },
      url: "https://sol.sbc.org.br/index.php/clihc_estendido/issue/archive",
    },
  ],
};

const safeStructuredData = JSON.stringify(structuredData).replace(
  /</g,
  "\\u003c"
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-theme="light"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeStructuredData }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
