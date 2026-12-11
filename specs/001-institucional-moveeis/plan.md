# Implementation Plan: Página Institucional moveeis.com

**Branch**: `001-institucional-moveeis` | **Date**: 2026-12-10 | **Spec**: [spec.md](file:///home/castro/Documentos/Personal/moveeis/specs/001-institucional-moveeis/spec.md)
**Input**: Feature specification from `/specs/001-institucional-moveeis/spec.md`

## Summary

Implementação da página institucional `moveeis.com` em Next.js App Router (SSG) com TypeScript `strict: true` e Tailwind CSS, seguindo fielmente o design system editorial B2B (`moveeis.com_design_system.md`) e a estrutura de 8 seções extraída de `moveeis.com_institucional/code.html`. A camada de motion utiliza Lenis + GSAP ScrollTrigger para transições coreografadas estilo `floema.com` (pin/overlap/parallax, fade de títulos e troca de cor de fundo), com desativação completa e visibilidade imediata garantida quando `prefers-reduced-motion: reduce`.

## Technical Context

**Language/Version**: TypeScript 5.x (`strict: true`, proibido `any` implícito, `@ts-ignore` e `@ts-nocheck`)  
**Primary Dependencies**: Next.js (App Router, SSG), React, Tailwind CSS, `lenis`, `gsap` (`ScrollTrigger`), `zod` (validação de env, se necessário)  
**Fonts**: `next/font/google` (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`)  
**Storage**: N/A (conteúdo estático tipado em `src/data/`)  
**Testing**: Typecheck (`tsc --noEmit`), Lint (`eslint`), Build estático (`next build`), Auditoria Lighthouse & Axe/WCAG 2.2 AA  
**Target Platform**: Web (Desktop & Mobile responsivos, SSG)  
**Performance Goals**: Lighthouse Performance >= 85, Accessibility >= 95, CLS < 0.1  
**Constraints**: `prefers-reduced-motion: reduce` desativa toda animação e mantém conteúdo 100% visível; sem secrets no repositório.

## Constitution Check

*GATE: Validado contra `.specify/memory/constitution.md` (v1.0.0).*

- **I. Next.js + TypeScript Strict**: `strict: true` no `tsconfig.json`, tipos explícitos para todos os dados e props de componentes.
- **II. Acessibilidade (NON-NEGOTIABLE)**: HTML semântico (`<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`), contraste WCAG 2.2 AA, foco visível, navegação por teclado em `#metodo` e CTAs das trilhas B2B em `#diagnostico`.
- **III. Movimento Respeitoso**: Hook/provider de motion verifica `window.matchMedia('(prefers-reduced-motion: reduce)')`; quando ativo, não inicializa Lenis nem `ScrollTrigger` e garante `opacity: 1` / `transform: none`.
- **IV. Sem Secrets no Repositório**: Nenhuma chave ou token hardcoded; variáveis de ambiente validadas com Zod se necessário.
- **V. YAGNI e Simplicidade**: Sem CMS, banco de dados ou abstrações não solicitadas.
- **VI. Segurança por Padrão**: Links externos e âncoras de conversão (`#contato-industria`, `#contato-ecommerce`) sem exposição de dados sensíveis; headers de segurança configurados em `next.config` com CSP `img-src 'self' data: blob:` (sem `lh3.googleusercontent.com` em `remotePatterns` ou CSP) e todas as imagens servidas localmente de `/images/*.jpg`.

## Lista de Seções Extraída do `code.html`

1. **`<header>` (`SiteHeader`)**: Barra sticky (`bg-light-surface`, `border-b border-light-outline`), wordmark `moveeis`, navegação principal (`#metodo`, `#resultados`, `#categorias`, `#polo-uba`, `#diagnostico`) e CTA secundário para `#diagnostico`.
2. **Hero (`HeroSection`)**: Superfície clara (`bg-light-surface`), título monumental `display-hero` com ênfase em `Instrument Serif`, subtítulo `body-lg`, CTA primário `#diagnostico` e card elevado (`card-elevated`) com destaque/KPI.
3. **Método (`MethodSection` - `#metodo`)**: Superfície escura (`bg-dark-surface text-dark-on-surface`), lista interativa de 4 capítulos `01`–`04` (`#method-chapters`) e painel de preview dinâmico (`#preview-chapter-badge` com `CAPÍTULO 0X / 04`, `#preview-chapter-title`, `#preview-chapter-desc`).
4. **Resultados (`ResultsSection` - `#resultados`)**: Superfície clara (`bg-light-surface`), métricas monumentais (`kpi-monumental`) e cards de ação/casos (`card-action`) em `bg-light-surface-container`.
5. **Categorias (`CategoriesSection` - `#categorias`)**: Superfície clara (`bg-light-surface`), galeria horizontal guiada pelo scroll (pinned horizontal lookbook) no desktop com os 5 painéis arquitetônicos (`01`..`05`), contador ativo (`01 — 05`) e régua horizontal `1px` em `#F9B800`; no mobile (`<1024px`) e `prefers-reduced-motion: reduce`, fluxo vertical responsivo com os 5 cards editoriais completos.
6. **Polo Ubá (`PoloUbaSection` - `#polo-uba`)**: Superfície escura (`bg-obsidian-charcoal text-dark-on-surface`), narrativa sobre o polo moveleiro de Ubá (MG) e CTA com ícone (`button-with-icon`) para `#diagnostico`.
7. **Diagnóstico (`DiagnosticSection` - `#diagnostico`)**: Superfície clara (`bg-light-surface`), sem `<form>`, com 2 trilhas de conversão B2B em grid 2 colunas: coluna primária para Fabricantes de Móveis (`#contato-industria`) e coluna secundária `#canais` para Canais & E-commerces (`#contato-ecommerce`).
8. **`<footer>` (`SiteFooter`)**: Superfície `bg-solar-amber text-obsidian-charcoal`, rodapé monumental com wordmark e links institucionais.

## Arquitetura de Motion (Lenis + GSAP ScrollTrigger — Estilo Floema)

- **Orquestração Central (`SmoothScrollProvider` + `useSectionChoreography`)**:
  - Inicializa `Lenis` sincronizado com `gsap.ticker` e `ScrollTrigger.update()`.
  - **Transições entre seções**:
    - *Pin / Overlap*: Seções-chave (ex.: transição `Hero` -> `#metodo` e `#polo-uba`) utilizam `ScrollTrigger` com `pin` ou sobreposição controlada (`z-index` + `yPercent`) sem alterar o fluxo de leitura quando reduzido.
    - *Parallax*: Imagens e cards elevados aplicam deslocamento sutil (`yPercent`) via `scrub: true`.
    - *Fade de Títulos*: Títulos `display-*` e `headline-*` animam entrada suave (`fromTo` com `autoAlpha` e `y`) apenas quando motion está habilitado.
    - *Troca de Cor de Fundo*: Transições de superfície entre `warm-ivory` (`#F4F1EA`) e `obsidian-charcoal` (`#161514`) sincronizadas com `ScrollTrigger` (`onEnter` / `onLeaveBack`).
  - **6 Motions Adicionais Padrão `floema.com` (M1–M6)**:
    - **M1 (`#metodo`)**: Scrollytelling com `ScrollTrigger` pin no desktop avançando pelos capítulos `01->04`, régua vertical 1px de progresso em `#F9B800` e curtain wipe (`clip-path` + `scale`) na troca da foto de cada capítulo (`/images/method-01-catalogo.jpg`..`method-04-operacao.jpg`), preservando o clique manual.
    - **M2 (`#categorias`)**: Galeria Horizontal Guiada pelo Scroll (Pinned Horizontal Lookbook estilo `floema.com`) com as imagens locais `/images/cat-01-guarda-roupas.jpg`..`cat-05-escritorio.jpg`. No desktop (`min-width: 1024px` e `prefers-reduced-motion: no-preference`): sem card flutuante de cursor e sem miniaturas duplicadas; `#categorias` faz pin (`ScrollTrigger` `pin: true`, `anticipatePin: 1`, `invalidateOnRefresh: true`) e o scroll vertical conduz um trilho horizontal contínuo com os 5 painéis arquitetônicos (`01`..`05`), cada um com moldura fotográfica grande (`aspect 16:10` / `~50vh`) com parallax interno no eixo X na imagem, numeração `01`..`05`, título e subtítulo, acompanhado de contador ativo (`01 — 05`) e régua horizontal `1px` de progresso em `#F9B800` (`scaleX` `0->1`); sem transform concorrente (`scale`/`yPercent`) diretamente em `#categorias` durante/após o pin para evitar conflito com `pin-spacer`. No mobile (`<1024px`) e `prefers-reduced-motion: reduce`: sem pin horizontal; renderiza os 5 cards editoriais completos (foto + número + título + subtítulo) em fluxo vertical responsivo limpo, sem overflow horizontal e 100% visível.
    - **M3 (`Hero` + `Case CEL Móveis`)**: Curtain unmask (`clip-path: inset(100% 0 0 0)` -> `inset(0% 0 0 0)` + `scale: 1.12 -> 1.0`) nas imagens locais `/images/hero-aparador.jpg` e `/images/case-cel-moveis.jpg`.
    - **M4 (`#resultados`)**: Contagem editorial `tabular-nums` nos KPIs (`+177%`, `+89,62%`, `12 Meses`) e deslocamento diagonal da seta `↗`.
    - **M5 (`#polo-uba`)**: Word-by-word scroll scrub highlight (`#57524E` -> `#F4F1EA`) na citação executiva, preservando acessibilidade para screen readers (ex.: texto integral acessível via `aria-label` ou `sr-only` e spans visuais com `aria-hidden="true"`).
    - **M6 (`Chrome/Footer`)**: Uncover físico do `SiteFooter` (`#F9B800`) sob `#diagnostico`, barra 1px de progresso de leitura no `SiteHeader` (`scaleX` 0->1) e micro-interações táteis em CTAs/setas.
- **Fallback `prefers-reduced-motion: reduce`**:
  - Checado antes de qualquer `gsap.context()` ou `new Lenis()`.
  - Se `reduce === true`: retorna imediatamente, não registra `ScrollTrigger`, desativa M1–M6, não aplica `opacity: 0` ou `clip-path` oculto inicial em CSS, e âncoras usam scroll nativo instantâneo com conteúdo 100% visível e `CLS < 0.1`.

## Contratos de Componentes

```ts
// src/types/institutional.ts

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export interface MethodChapter {
  id: string;
  number: string; // "01" .. "04"
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string; // ex: "/images/method-01-catalogo.jpg"
  imageAlt: string;
}

export interface ResultMetric {
  id: string;
  value: string; // ex: "+177%"
  label: string;
  description: string;
  category: string;
}

export interface FurnitureCategory {
  id: string;
  title: string;
  subtitle: string;
  slug?: string;
  imageSrc: string; // ex: "/images/cat-01-guarda-roupas.jpg"
  imageAlt: string;
}

export interface DiagnosticTrack {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: `#${string}`;
  variant: "primary" | "secondary";
}

export interface MotionConfig {
  isReducedMotion: boolean;
}
```

- **`SiteHeader`**: Props `{ navItems: NavItem[]; ctaLabel: string; ctaHref: string }`.
- **`HeroSection`**: Props `{ headline: string; highlightSerif: string; subtitle: string; ctaLabel: string; kpiBadge: string; kpiValue: string }`.
- **`MethodSection`**: Props `{ chapters: MethodChapter[] }`. Gerencia estado `activeChapterId` acessível via `button` + `aria-selected`/`aria-controls`.
- **`ResultsSection`**: Props `{ metrics: ResultMetric[] }`.
- **`CategoriesSection`**: Props `{ categories: FurnitureCategory[] }`.
- **`PoloUbaSection`**: Props `{ title: string; description: string; ctaLabel: string }`.
- **`DiagnosticSection`**: Props `{ tracks: DiagnosticTrack[] }`. Renderiza as duas trilhas de conversão B2B (`#contato-industria` e `#contato-ecommerce` em `#canais`) sem `<form>`.
- **`SiteFooter`**: Props `{ links: NavItem[]; copyright: string }`.

## Estrutura `src/`

```text
src/
├── app/
│   ├── layout.tsx          # Fontes next/font, metadata SEO, SmoothScrollProvider
│   ├── page.tsx            # Página institucional SSG (composição das 8 seções)
│   └── globals.css         # Tokens Tailwind + regras base + @media (prefers-reduced-motion)
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx
│   │   └── SiteFooter.tsx
│   ├── motion/
│   │   ├── SmoothScrollProvider.tsx
│   │   └── useSectionChoreography.ts
│   └── sections/
│       ├── HeroSection.tsx
│       ├── MethodSection.tsx
│       ├── ResultsSection.tsx
│       ├── CategoriesSection.tsx
│       ├── PoloUbaSection.tsx
│       └── DiagnosticSection.tsx
├── data/
│   └── institutional.ts    # Conteúdo estático tipado extraído do code.html
└── types/
    └── institutional.ts    # Contratos TypeScript strict
```

## Metas de Qualidade e Verificação

- **Lighthouse Performance >= 85**: SSG puro, fontes otimizadas via `next/font`, imagens com dimensões explícitas (`width`/`height` ou `aspect-ratio`), carregamento de GSAP/Lenis apenas no cliente.
- **Lighthouse Accessibility >= 95**: Contraste validado (Obsidian `#161514` sobre Warm Ivory `#F4F1EA` e Solar Amber `#F9B800`), landmarks semânticos, foco visível e CTAs acessíveis.
- **CLS < 0.1**: Reserva de espaço para imagens/cards, fontes com `display: swap` e animações exclusivamente em propriedades compostas (`transform`, `opacity`).

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
| :--- | :--- | :--- |
| Conteúdo invisível se JS falhar ou `prefers-reduced-motion: reduce` | Alto (quebra leitura e WCAG) | Nunca iniciar elementos com `opacity: 0` no CSS estático; aplicar `gsap.from()` apenas dentro de `gsap.context()` após checar `reducedMotion === false`. |
| CLS elevado por `ScrollTrigger` pin/espaçamento | Médio (falha meta CLS < 0.1) | Definir alturas/aspect-ratios explícitos antes do pin e chamar `ScrollTrigger.refresh()` após carregamento de fontes. |
| Degradação de Performance mobile por animações pesadas | Médio (falha Perf >= 85) | Animar apenas `transform` e `opacity` (`will-change` pontual), usar `gsap.matchMedia()` para simplificar pins em viewports estreitos. |
| Conflito entre Lenis e navegação por âncoras/teclado | Baixo/Médio | Interceptar cliques de âncora usando `lenis.scrollTo()` quando ativo e manter foco nativo no elemento alvo. |
