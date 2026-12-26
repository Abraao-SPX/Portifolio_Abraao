# DESIGN.md — Portifolio_Abraao (Precision Blueprint Engineering Showcase)

## 1. Direção Estética & Polinização Cruzada
Portfólio autoral de engenharia de software e pesquisa aplicada de **Abraão Paixão (`abraao-dev.tech`)**, estruturado sobre uma única direção coerente: **clareza arquitetural em Light Mode por padrão**, com Dark Mode mineral opcional e zero ruído decorativo.

Referências cruzadas:
1. **Editorial Técnico de Alto Contraste** (off-white frio sutil `#F4F6FA`, tinta ardósia escura `#18212F`, respiro generoso e hierarquia clara entre display, texto e dados).
2. **Instrumentação de Engenharia** (dados em `tabular-nums`, bordas hairline de `1px`, grade blueprint sutil para diagramas vetoriais reais `ProjectDiagrams` e filtros objetivos).
3. **Acervo Interativo** (lightbox de estudo de caso, buscador por 3 filtros e lista local de cases salvos persistida em `localStorage`).

## 2. Tokens Semânticos (Regra 60-30-10 & Tailwind v4 `@theme inline`)
Todos os tokens são declarados em `src/app/globals.css` e expostos ao Tailwind v4 via `@theme inline` (`--color-*`, `--font-*`), evitando cores soltas em componentes.

- **Tema padrão: Light Mode (`data-theme="light"`)**
  - `--bg-canvas`: `#F4F6FA` (60% — off-white frio sutil, sem `#FFFFFF` puro no fundo)
  - `--bg-subtle`: `#E9EEF6` (faixa tonal alternada)
  - `--surface`: `#FCFDFE` / `--surface-muted`: `#EFF3F8` / `--surface-elevated`: `#EDF1F7` / `--surface-hover`: `#F8FAFD` (30%)
  - `--border`: `rgba(24, 33, 47, 0.1)` / `--border-strong`: `rgba(24, 33, 47, 0.18)`
  - `--border-input`: `rgba(24, 33, 47, 0.49)` (contraste não-textual ≥ 3.0:1 sobre `--surface` e `--bg-canvas`)
  - `--ink`: `#18212F` (`14.96:1`) / `--ink-secondary`: `#394555` (`9.00:1`) / `--ink-muted`: `#5A6678` (`5.38:1`)
  - `--accent`: `#0043A8` (10% — hover `#003382`, sombra contextual `0 10px 20px rgba(0, 67, 168, 0.22)`)
  - `--on-accent`: `#FFFFFF` (`8.87:1` sobre `--accent`)
  - Semânticos de apoio: `--sage: #157347` e `--amber: #8A4B00` (≥ `5.5:1` sobre `--amber-soft`)
- **Tema alternativo: Dark Mode Mineral (`data-theme="dark"`)**
  - `--bg-canvas`: `#111318` / `--bg-subtle`: `#151821` (carvão mineral frio; sem `#000000` puro nem `#0F172A`)
  - `--surface`: `#1B1F2B` / `--surface-muted`: `#141720` / `--surface-elevated`: `#222838` / `--surface-hover`: `#272E40`
  - `--border`: `rgba(241, 245, 249, 0.09)` / `--border-strong`: `rgba(241, 245, 249, 0.18)`
  - `--border-input`: `rgba(241, 245, 249, 0.36)` (contraste não-textual ≥ 3.1:1)
  - `--ink`: `#F1F5F9` / `--ink-secondary`: `#CBD5E1` / `--ink-muted`: `#94A3B8`
  - `--accent`: `#5B9BFF` (hover `#7CB0FF`, sombra contextual `0 8px 16px rgba(91, 155, 255, 0.18)`)
  - `--on-accent`: `#0B1322` (`6.70:1` sobre `--accent`)
  - Semânticos de apoio: `--sage: #4ADE80` e `--amber: #FBBF24`
- **Prevenção de FOUC**: script síncrono no `<head>` em `src/app/layout.tsx` lê `abraao_theme_v6` e `abraao_locale` do `localStorage` e aplica `data-theme` e `lang` antes da primeira pintura (`suppressHydrationWarning` em `<html>`).

## 3. Tipografia
- **Display & Interface**: `Geist Sans` (`--font-geist-sans`)
- **Ênfase Editorial (pontual em headlines e monograma `A.`)**: `Instrument Serif` italic (`--font-serif-editorial`)
- **Técnica & Métricas**: `Geist Mono` (`--font-geist-mono`) com `tabular-nums`
- `font-synthesis: none;` no `body`, `text-wrap: balance` em `h1–h3` e `text-wrap: pretty` em `p`.

## 4. Movimento & Acessibilidade
- Curvas `--ease-out-quart` e `--ease-out-expo`, sem `transition: all`.
- Foco visível de `2px solid var(--accent)` com `outline-offset: 2px`.
- `@media (prefers-reduced-motion: reduce)` mantém `scroll-behavior: auto` e transições curtas de `160ms` em `opacity, color, background-color, border-color`, sem sobrescrever `transform` globalmente (preservando deslocamentos estáticos como `translate-y-1.5` do monograma).

## 5. Arquitetura de Seções (Sem repetição geométrica adjacente)
1. **Navbar Flutuante**: Monograma (`A.`), navegação enxuta (`Projetos`, `Encontrar`, `Pesquisa`, `Painel`, `Como Trabalho`), `Salvos` com contador, seletor `PT/EN`, alternância de tema e CTA primário.
2. **Hero Assimétrico**: Headline editorial, proposta de valor objetiva, 2 CTAs e índice interativo de sistemas reais com blueprint vetorial.
3. **Projetos em Destaque**: Cards hairline com diagramas arquiteturais reais (`ProjectDiagrams`), categoria, ano, métrica principal em `tabular-nums`, botão de salvar case e abertura de lightbox.
4. **Encontrar Projeto (3 Filtros)**: Busca por `Domínio`, `Tecnologia` e `Entrega` com contagem em tempo real e reset rápido.
5. **Painel de Engenharia & Stack**: KPIs reais em `tabular-nums` e stack agrupada por camada arquitetural.
6. **Pesquisa Científica (CLIHC 2026 / SBC)**: Destaque editorial do artigo *CaronaJu: Plataforma P2P de Mobilidade Sustentável para Estudantes de Aracaju* (publicado em `2026-05-06`, 5 autores) com cópia de BibTeX e link para os anais da SBC.
7. **Contato & Footer**: E-mail copiável (`abraao.aspx@hotmail.com`), currículo PDF local (`/Curriculo_Abraao_Silva_Paixao.pdf`), links oficiais (GitHub, LinkedIn, SBC) e colofão enxuto.
8. **Modais / Drawers**: Lightbox de estudo de caso e Drawer de cases salvos (`localStorage`).

## 6. Mídia, SEO & Segurança
- **Favicon**: `public/favicon.svg` (monograma `A.` em `#F4F6FA` / `#18212F` / `#0043A8`).
- **OG Preview**: `public/preview.png` (`1200×630`) na mesma paleta do Light Mode.
- **Currículo**: `public/Curriculo_Abraao_Silva_Paixao.pdf`.
- **JSON-LD sanitizado**: `WebSite`, `ProfilePage`, `Person` (UNINASSAU, sem links comerciais em `sameAs`) e `ScholarlyArticle` completo.
- **Cabeçalhos HTTP (`nginx.conf`)**: `server_tokens off`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` e `Content-Security-Policy` compatível com exportação estática Next.js.

## 7. Lista Negra do Projeto
- Zero `#000000` puro ou `#0F172A` no Dark Mode; zero `#FFFFFF` puro no fundo do Light Mode.
- Zero neon roxo/azul/ciano genérico, emojis decorativos na UI ou gradientes arco-íris.
- Zero barras de porcentagem arbitrárias de habilidades.
- Zero menção a candidatura de mestrado/UFS (conforme preferência registrada).
