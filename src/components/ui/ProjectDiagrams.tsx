"use client";

import React, { useId } from "react";
import type { Locale, ProjectItem } from "@/content/portfolio-data";

export interface ProjectDiagramProps {
  type: ProjectItem["diagramType"];
  locale: Locale;
  variant?: "card" | "modal";
}

type NodeTone = "neutral" | "accent" | "sage" | "amber" | "elevated";
type ArrowTone = "muted" | "accent" | "sage" | "amber";

const NODE_STYLES: Record<
  NodeTone,
  { fill: string; stroke: string; dot: string; strokeWidth?: number }
> = {
  neutral: {
    fill: "var(--surface)",
    stroke: "var(--border-strong)",
    dot: "var(--ink-muted)",
    strokeWidth: 1,
  },
  elevated: {
    fill: "var(--surface-elevated)",
    stroke: "var(--border-strong)",
    dot: "var(--ink-muted)",
    strokeWidth: 1,
  },
  accent: {
    fill: "var(--accent-soft)",
    stroke: "var(--accent-border)",
    dot: "var(--accent)",
    strokeWidth: 1.25,
  },
  sage: {
    fill: "var(--sage-soft)",
    stroke: "var(--sage-border)",
    dot: "var(--sage)",
    strokeWidth: 1.25,
  },
  amber: {
    fill: "var(--amber-soft)",
    stroke: "var(--amber-border)",
    dot: "var(--amber)",
    strokeWidth: 1.25,
  },
};

const ARROW_COLOR: Record<ArrowTone, string> = {
  muted: "var(--ink-muted)",
  accent: "var(--accent)",
  sage: "var(--sage)",
  amber: "var(--amber)",
};

const DIAGRAM_A11Y: Record<
  ProjectItem["diagramType"],
  Record<Locale, { title: string; desc: string }>
> = {
  "p2p-mesh": {
    pt: {
      title: "Arquitetura do CaronaJu",
      desc: "Motorista e caroneiro no app Flutter comunicam-se via JWT e REST com o módulo de vínculo acadêmico e rotas, conectado ao matching de horários, API Node.js e banco MySQL.",
    },
    en: {
      title: "CaronaJu Architecture",
      desc: "Driver and rider in the Flutter app communicate over JWT and REST with the verified routes module, linked to schedule matching, the Node.js API, and MySQL.",
    },
  },
  "kafka-cqrs": {
    pt: {
      title: "Arquitetura CQRS e Kafka do Transaction Event Processor",
      desc: "A API de comando publica eventos no Apache Kafka com 6 partições, consumidos de forma idempotente para gravar no PostgreSQL (escrita) e projetar no Redis (leitura), servindo a API de leitura abaixo de 1ms.",
    },
    en: {
      title: "Transaction Event Processor CQRS and Kafka Architecture",
      desc: "The Command API publishes events to Apache Kafka with 6 partitions, consumed idempotently to persist in PostgreSQL (write) and project into Redis (read) for the sub-millisecond Query API.",
    },
  },
  "doc-pipeline": {
    pt: {
      title: "Pipeline editorial do PrintWeb",
      desc: "Notas em Markdown seguem via REST com rate limiting Bucket4j para o back-end Spring Boot com IA, que gera HTML editorial com preview e exportação para PDF.",
    },
    en: {
      title: "PrintWeb Editorial Pipeline",
      desc: "Markdown notes flow over REST with Bucket4j rate limiting to the Spring Boot and AI back-end, producing editorial HTML with live preview and PDF export.",
    },
  },
  "inclusive-engine": {
    pt: {
      title: "Arquitetura do IncluEdu Engine",
      desc: "O plano educacional individualizado (PEI/PDI) é enviado via REST ao motor Spring Boot com IA, persistindo o histórico no PostgreSQL e gerando atividades adaptadas.",
    },
    en: {
      title: "IncluEdu Engine Architecture",
      desc: "The individualized education plan (IEP profile) is sent via REST to the Spring Boot and AI engine, persisting audit history in PostgreSQL and generating adapted worksheets.",
    },
  },
  "oci-biometrics": {
    pt: {
      title: "Arquitetura de Validação Biométrica na OCI ARM64",
      desc: "Requisições do cliente passam por HTTPS e WAF na Cloudflare até a API FastAPI na OCI ARM64, executando modelos ONNX (MiniFASNet e SFace) para emitir um token seguro sem reter fotos.",
    },
    en: {
      title: "Biometric Validation Architecture on OCI ARM64",
      desc: "Client requests traverse HTTPS and Cloudflare WAF to FastAPI on OCI ARM64, running ONNX models (MiniFASNet and SFace) to issue a signed token with zero stored photos.",
    },
  },
  "mobile-sync": {
    pt: {
      title: "Arquitetura do NeuroFlow",
      desc: "O aplicativo Flutter autentica via JWT e REST na API Node.js/Express, que acessa o banco MySQL através do Sequelize ORM e migrations versionadas.",
    },
    en: {
      title: "NeuroFlow Architecture",
      desc: "The Flutter app authenticates over JWT and REST with the Node.js/Express API, which accesses MySQL through Sequelize ORM and versioned migrations.",
    },
  },
};

function DiagramDefs({ prefix }: { prefix: string }) {
  const tones: ArrowTone[] = ["muted", "accent", "sage", "amber"];
  return (
    <defs>
      {tones.map((tone) => (
        <marker
          key={tone}
          id={`${prefix}-arrow-${tone}`}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.6 L 8.6 5 L 1 8.4 z" fill={ARROW_COLOR[tone]} />
        </marker>
      ))}
    </defs>
  );
}

interface DiagramNodeProps {
  x: number;
  y: number;
  width: number;
  height: number;
  rx?: number;
  tone?: NodeTone;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  dot?: "accent" | "sage" | "amber";
  align?: "center" | "left";
  children?: React.ReactNode;
}

function DiagramNode({
  x,
  y,
  width,
  height,
  rx = 10,
  tone = "neutral",
  eyebrow,
  title,
  subtitle,
  dot,
  align = "center",
  children,
}: DiagramNodeProps) {
  const style = NODE_STYLES[tone];
  const centerX = width / 2;

  const hasCustomChildren = Boolean(children);
  const textX = align === "left" ? (dot ? 24 : 12) : centerX;
  const anchor = align === "left" ? "start" : "middle";

  // Compute balanced vertical baselines when not rendering custom children
  let eyebrowY = 18;
  let titleY = height / 2 + 4;
  let subtitleY = height / 2 + 17;

  if (eyebrow && subtitle) {
    eyebrowY = height * 0.27;
    titleY = height * 0.56;
    subtitleY = height * 0.81;
  } else if (eyebrow && !subtitle) {
    eyebrowY = height * 0.35;
    titleY = height * 0.68;
  } else if (!eyebrow && subtitle) {
    titleY = height * 0.43;
    subtitleY = height * 0.72;
  }

  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        width={width}
        height={height}
        rx={rx}
        fill={style.fill}
        stroke={style.stroke}
        strokeWidth={style.strokeWidth}
      />
      {dot && !hasCustomChildren && (
        <circle
          cx={13}
          cy={subtitle ? titleY - 3.5 : height / 2}
          r={3.5}
          fill={ARROW_COLOR[dot]}
        />
      )}
      {hasCustomChildren ? (
        children
      ) : (
        <>
          {eyebrow && (
            <text
              x={textX}
              y={eyebrowY}
              textAnchor={anchor}
              fill="var(--ink-secondary)"
              fontSize="10"
              fontWeight="600"
              letterSpacing="0.03em"
              fontFamily="var(--font-geist-mono)"
            >
              {eyebrow}
            </text>
          )}
          <text
            x={textX}
            y={titleY}
            textAnchor={anchor}
            fill="var(--ink)"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-geist-sans)"
          >
            {title}
          </text>
          {subtitle && (
            <text
              x={textX}
              y={subtitleY}
              textAnchor={anchor}
              fill="var(--ink-secondary)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
            >
              {subtitle}
            </text>
          )}
        </>
      )}
    </g>
  );
}

interface ArrowLineProps {
  prefix: string;
  tone?: ArrowTone;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  d?: string;
  dashed?: boolean;
  withHead?: boolean;
  withStartHead?: boolean;
  label?: string;
  labelX?: number;
  labelY?: number;
  labelWidth?: number;
}

function ArrowLine({
  prefix,
  tone = "muted",
  x1,
  y1,
  x2,
  y2,
  d,
  dashed = false,
  withHead = true,
  withStartHead = false,
  label,
  labelX,
  labelY,
  labelWidth,
}: ArrowLineProps) {
  const stroke = ARROW_COLOR[tone];
  const markerEnd = withHead ? `url(#${prefix}-arrow-${tone})` : undefined;
  const markerStart = withStartHead
    ? `url(#${prefix}-arrow-${tone})`
    : undefined;
  const dashArray = dashed ? "4 3" : undefined;

  const computedLabelX =
    labelX ??
    (x1 !== undefined && x2 !== undefined ? (x1 + x2) / 2 : 0);
  const computedLabelY =
    labelY ??
    (y1 !== undefined && y2 !== undefined ? (y1 + y2) / 2 - 14 : 0);
  const computedLabelWidth =
    labelWidth ?? (label ? Math.max(44, label.length * 6.4 + 14) : 0);

  return (
    <g>
      {d ? (
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={dashArray}
          markerEnd={markerEnd}
          markerStart={markerStart}
        />
      ) : (
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={dashArray}
          markerEnd={markerEnd}
          markerStart={markerStart}
        />
      )}
      {label && (
        <g transform={`translate(${computedLabelX}, ${computedLabelY})`}>
          <rect
            x={-computedLabelWidth / 2}
            y={-10}
            width={computedLabelWidth}
            height={20}
            rx={6}
            fill="var(--surface-elevated)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x={0}
            y={3.5}
            textAnchor="middle"
            fill="var(--ink-secondary)"
            fontSize="10"
            fontWeight="500"
            fontFamily="var(--font-geist-mono)"
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
}

function DiagramBadge({
  x,
  y,
  width,
  text,
}: {
  x: number;
  y: number;
  width: number;
  text: string;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x={0}
        y={0}
        width={width}
        height={24}
        rx={6}
        fill="var(--surface-elevated)"
        stroke="var(--border-strong)"
        strokeDasharray="3 2"
      />
      <text
        x={width / 2}
        y={15.5}
        textAnchor="middle"
        fill="var(--ink-secondary)"
        fontSize="10"
        fontWeight="600"
        fontFamily="var(--font-geist-mono)"
      >
        {text}
      </text>
    </g>
  );
}

export function ProjectDiagram({
  type,
  locale,
  variant = "card",
}: ProjectDiagramProps) {
  const rawId = useId();
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const titleId = `${idPrefix}-title`;
  const descId = `${idPrefix}-desc`;
  const a11y = DIAGRAM_A11Y[type][locale];
  const isPt = locale === "pt";

  const sizeClass =
    variant === "modal" ? "h-44 sm:h-56 w-full" : "h-32 sm:h-36 w-full";

  return (
    <svg
      viewBox="0 0 560 156"
      preserveAspectRatio="xMidYMid meet"
      className={sizeClass}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
    >
      <title id={titleId}>{a11y.title}</title>
      <desc id={descId}>{a11y.desc}</desc>
      <DiagramDefs prefix={idPrefix} />

      {type === "p2p-mesh" && (
        <>
          {/* Merge curves from Driver & Rider into JWT/REST */}
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            d="M 106 36 C 122 36, 120 62, 134 62"
            withHead={false}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            d="M 106 88 C 122 88, 120 62, 134 62"
            withHead={false}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={134}
            y1={62}
            x2={204}
            y2={62}
            label="JWT/REST"
            labelX={168}
            labelY={40}
            labelWidth={62}
          />
          {/* Core flow */}
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={328}
            y1={62}
            x2={358}
            y2={62}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="muted"
            x1={460}
            y1={62}
            x2={484}
            y2={62}
          />
          {/* Schedule Matching link */}
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            d="M 266 94 L 266 112"
            dashed
            withHead
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            d="M 358 128 L 409 128 L 409 94"
            dashed
            withHead
          />

          <DiagramNode
            x={10}
            y={15}
            width={96}
            height={42}
            rx={9}
            dot="accent"
            align="left"
            title={isPt ? "Motorista" : "Driver"}
          />
          <DiagramNode
            x={10}
            y={67}
            width={96}
            height={42}
            rx={9}
            dot="sage"
            align="left"
            title={isPt ? "Caroneiro" : "Rider"}
          />

          <DiagramNode
            x={204}
            y={30}
            width={124}
            height={64}
            tone="accent"
            eyebrow={isPt ? "AUTENTICAÇÃO" : "IDENTITY"}
            title={isPt ? "Vínculo & Rotas" : "Verified Routes"}
            subtitle={isPt ? "Campus & E-mail" : "Campus & Email"}
          />

          <DiagramNode
            x={204}
            y={112}
            width={154}
            height={32}
            rx={8}
            tone="sage"
            title={isPt ? "Matching Horários" : "Schedule Matching"}
          />

          <DiagramNode
            x={358}
            y={30}
            width={102}
            height={64}
            title="API Node.js"
            subtitle="Express · REST"
          />

          <DiagramNode
            x={484}
            y={30}
            width={66}
            height={64}
            tone="elevated"
            title="MySQL"
            subtitle={isPt ? "Rotas" : "Routes"}
          />
        </>
      )}

      {type === "kafka-cqrs" && (
        <>
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={92}
            y1={78}
            x2={114}
            y2={78}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={218}
            y1={78}
            x2={240}
            y2={78}
          />
          {/* CQRS Split: Write (PostgreSQL) & Read Projection (Redis) */}
          <ArrowLine
            prefix={idPrefix}
            tone="muted"
            d="M 326 68 C 338 68, 336 42, 350 42"
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            d="M 326 88 C 338 88, 336 114, 350 114"
          />
          {/* Read Side to Query API */}
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={444}
            y1={114}
            x2={466}
            y2={114}
          />

          <DiagramNode
            x={8}
            y={46}
            width={84}
            height={64}
            eyebrow="SPRING"
            title={isPt ? "API Comando" : "Command API"}
            subtitle="POST /tx"
          />

          <DiagramNode
            x={114}
            y={36}
            width={104}
            height={84}
            tone="accent"
            title="Kafka"
          >
            <text
              x={52}
              y={20}
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="11.5"
              fontWeight="600"
              fontFamily="var(--font-geist-sans)"
            >
              Kafka
            </text>
            <text
              x={52}
              y={34}
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontSize="10"
              fontFamily="var(--font-geist-mono)"
            >
              {isPt ? "6 part." : "6 part."}
            </text>
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <rect
                key={idx}
                x={12 + idx * 14}
                y={44}
                width={10}
                height={26}
                rx={3}
                fill={idx % 2 === 0 ? "var(--accent)" : "var(--surface)"}
                fillOpacity={idx % 2 === 0 ? 0.72 : 1}
                stroke="var(--accent-border)"
                strokeWidth="1"
              />
            ))}
          </DiagramNode>

          <DiagramNode
            x={240}
            y={46}
            width={86}
            height={64}
            title="Consumer"
            subtitle="Idempot."
          />

          <DiagramNode
            x={350}
            y={18}
            width={94}
            height={48}
            rx={9}
            title="PostgreSQL"
            subtitle={isPt ? "Escrita" : "Write"}
          />

          <DiagramBadge
            x={466}
            y={30}
            width={86}
            text="Write ≠ Read"
          />

          <DiagramNode
            x={350}
            y={90}
            width={94}
            height={48}
            rx={9}
            tone="sage"
            title="Redis"
            subtitle={isPt ? "Proj. Leitura" : "Read Proj."}
          />

          <DiagramNode
            x={466}
            y={82}
            width={86}
            height={64}
            tone="sage"
            title={isPt ? "API Leitura" : "Query API"}
            subtitle="< 1ms GET"
          />
        </>
      )}

      {type === "doc-pipeline" && (
        <>
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={116}
            y1={84}
            x2={224}
            y2={84}
            label="REST + Bucket4j"
            labelX={170}
            labelY={58}
            labelWidth={102}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={336}
            y1={84}
            x2={358}
            y2={84}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="muted"
            x1={454}
            y1={84}
            x2={474}
            y2={84}
          />

          <DiagramNode
            x={8}
            y={52}
            width={108}
            height={64}
            title={isPt ? "Notas Markdown" : "Raw Notes"}
            subtitle={isPt ? "Rascunho" : "Markdown"}
          />

          <DiagramNode
            x={224}
            y={46}
            width={112}
            height={76}
            tone="sage"
            eyebrow={isPt ? "MOTOR IA" : "AI ENGINE"}
            title={isPt ? "Spring Boot + IA" : "Spring Boot + AI"}
            subtitle="LLM · Rate Limit"
          />

          <DiagramNode
            x={358}
            y={52}
            width={96}
            height={64}
            title={isPt ? "HTML Editorial" : "Editorial HTML"}
            subtitle={isPt ? "Preview React" : "Live Preview"}
          />

          <DiagramNode
            x={474}
            y={52}
            width={78}
            height={64}
            tone="sage"
            title="PDF Export"
            subtitle="printweb.me"
          />
        </>
      )}

      {type === "inclusive-engine" && (
        <>
          <ArrowLine
            prefix={idPrefix}
            tone="amber"
            x1={120}
            y1={78}
            x2={192}
            y2={78}
            label="REST"
            labelX={156}
            labelY={56}
            labelWidth={46}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="muted"
            d="M 326 66 C 350 66, 354 42, 378 42"
          />
          <ArrowLine
            prefix={idPrefix}
            tone="amber"
            d="M 326 90 C 350 90, 354 114, 378 114"
          />

          <DiagramNode
            x={10}
            y={46}
            width={110}
            height={64}
            title={isPt ? "Plano PEI/PDI" : "IEP Profile"}
            subtitle={isPt ? "Perfil do Aluno" : "Student Plan"}
          />

          <DiagramNode
            x={192}
            y={42}
            width={134}
            height={72}
            tone="amber"
            eyebrow="INCLUEDU ENGINE"
            title={isPt ? "Spring Boot + IA" : "Spring Boot + AI"}
            subtitle={isPt ? "Adaptação · Regras" : "Rules · Adaptation"}
          />

          <DiagramNode
            x={378}
            y={16}
            width={170}
            height={52}
            rx={9}
            title="PostgreSQL"
            subtitle={isPt ? "Histórico & Auditoria" : "Audit & History"}
          />

          <DiagramNode
            x={378}
            y={88}
            width={170}
            height={52}
            rx={9}
            tone="amber"
            title={isPt ? "Atividade Adapt." : "Adapted Sheet"}
            subtitle={isPt ? "Material Acessível" : "Accessible Material"}
          />
        </>
      )}

      {type === "oci-biometrics" && (
        <>
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={64}
            y1={78}
            x2={140}
            y2={78}
            label="HTTPS/WAF"
            labelX={102}
            labelY={54}
            labelWidth={70}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={218}
            y1={78}
            x2={236}
            y2={78}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="accent"
            x1={322}
            y1={78}
            x2={340}
            y2={78}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={454}
            y1={78}
            x2={472}
            y2={78}
          />

          <DiagramNode
            x={8}
            y={48}
            width={56}
            height={60}
            title="Client"
            subtitle="App"
          />

          <DiagramNode
            x={140}
            y={48}
            width={78}
            height={60}
            title="Cloudflare"
            subtitle="Zero-Trust"
          />

          <DiagramNode
            x={236}
            y={44}
            width={86}
            height={68}
            tone="accent"
            eyebrow="OCI ARM64"
            title="FastAPI"
            subtitle="864 MB"
          />

          <DiagramNode
            x={340}
            y={42}
            width={114}
            height={72}
            tone="accent"
            eyebrow="ONNX RUNTIME"
            title="MiniFASNet"
            subtitle="+ SFace 128D"
          />

          <DiagramNode
            x={472}
            y={46}
            width={80}
            height={64}
            tone="sage"
            eyebrow={isPt ? "LGPD" : "PRIVACY"}
            title="Token"
            subtitle={isPt ? "0 foto" : "0 photo"}
          />
        </>
      )}

      {type === "mobile-sync" && (
        <>
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={110}
            y1={78}
            x2={192}
            y2={78}
            label="JWT/REST"
            labelX={151}
            labelY={54}
            labelWidth={64}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="sage"
            x1={322}
            y1={78}
            x2={346}
            y2={78}
          />
          <ArrowLine
            prefix={idPrefix}
            tone="muted"
            x1={450}
            y1={78}
            x2={474}
            y2={78}
          />

          <DiagramNode
            x={10}
            y={46}
            width={100}
            height={64}
            title={isPt ? "App Flutter" : "Flutter App"}
            subtitle={isPt ? "Rotina Calma" : "Calm Routine"}
          />

          <DiagramNode
            x={192}
            y={42}
            width={130}
            height={72}
            tone="sage"
            eyebrow="API REST"
            title="Node.js / Express"
            subtitle="Bcrypt 10r"
          />

          <DiagramNode
            x={346}
            y={46}
            width={104}
            height={64}
            title="Sequelize ORM"
            subtitle="Migrations"
          />

          <DiagramNode
            x={474}
            y={46}
            width={76}
            height={64}
            tone="elevated"
            title="MySQL"
            subtitle={isPt ? "Dados" : "Storage"}
          />
        </>
      )}
    </svg>
  );
}
