# Feature Specification: Página Institucional moveeis.com

**Feature Branch**: `001-institucional-moveeis`  
**Created**: 2026-12-10  
**Status**: Draft  
**Input**: Página institucional `moveeis.com` baseada no design system `docs/stitch/stitch_moveeis_editorial_b2b_website/moveeis.com_design_system.md` e no protótipo `docs/stitch/stitch_moveeis_editorial_b2b_website/moveeis.com_institucional/code.html`, com geração estática (SSG), animações de scroll estilo `floema.com` (Lenis + GSAP ScrollTrigger) e respeito estrito a `prefers-reduced-motion: reduce`.

## Premissas e Decisões Registradas

- **P-001 (Conteúdo e Idioma)**: A página é 100% em Português do Brasil (`pt-BR`), fiel ao texto e à estrutura semântica extraídos de `code.html`.
- **P-002 (Geração Estática)**: A página principal (`/`) é gerada estaticamente em build time (SSG), sem dependência de banco de dados ou CMS externo nesta etapa.
- **P-003 (Conversão B2B em `#diagnostico`)**: A seção `#diagnostico` apresenta duas trilhas de conversão B2B sem `<form>` nativo: `#contato-industria` (Para Fabricantes de Móveis) e `#contato-ecommerce` (Para Canais & E-commerces, em `#canais`), com links/CTAs diretos e acessíveis.
- **P-004 (Motion e Acessibilidade)**: Lenis + GSAP ScrollTrigger operam exclusivamente no cliente após hidratação, com `prefers-reduced-motion: reduce` desativando todas as animações, pins, scrubs, contagens e parallax, mantendo 100% do conteúdo visível imediatamente e `CLS < 0.1`.
- **P-005 (Assets Locais e Segurança CSP)**: Todas as imagens são servidas localmente a partir de `/images/*.jpg` (`hero-aparador.jpg`, `method-01-catalogo.jpg`..`method-04-operacao.jpg`, `case-cel-moveis.jpg`, `cat-01-guarda-roupas.jpg`..`cat-05-escritorio.jpg`), sem dependência de domínios externos (`lh3.googleusercontent.com` removido de `remotePatterns` e do CSP `img-src`, que passa a ser `'self' data: blob:`).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navegação Institucional e Leitura Editorial (Priority: P1)

Como diretor de indústria moveleira ou executivo comercial B2B, quero navegar pela página institucional da `moveeis.com` com carregamento rápido, hierarquia tipográfica clara e acesso direto às seções (`#metodo`, `#resultados`, `#categorias`, `#polo-uba`, `#diagnostico`), para compreender o posicionamento e a proposta de valor da empresa.

**Why this priority**: É a jornada central da página institucional; sem ela não há entrega de valor nem conversão.

**Independent Test**: Acessar `/` em navegador desktop e mobile, validar renderização estática de todas as 8 seções extraídas do `code.html` e testar navegação por âncoras no header.

**Acceptance Scenarios**:

1. **Given** o usuário acessa `/`, **When** a página carrega, **Then** todas as seções (`Header`, `Hero`, `#metodo`, `#resultados`, `#categorias`, `#polo-uba`, `#diagnostico`, `Footer`) são renderizadas com layout fiel ao design system e sem deslocamento de layout (CLS < 0.1).
2. **Given** o usuário clica em um link de navegação do header ou CTA, **When** a âncora é acionada, **Then** a página rola suavemente (ou salta diretamente se `prefers-reduced-motion: reduce`) até a seção alvo com foco acessível.

---

### User Story 2 - Experiência de Scroll Coreografada (Estilo Floema) e Reduced Motion (Priority: P2)

Como visitante em dispositivo moderno, quero vivenciar transições fluidas entre seções (pin/overlap/parallax, fade de títulos e troca de cor de fundo entre superfícies claras e escuras) durante o scroll, enquanto usuários com `prefers-reduced-motion: reduce` visualizam todo o conteúdo estático sem bloqueios ou elementos invisíveis.

**Why this priority**: Diferencia a marca no posicionamento editorial B2B mantendo conformidade estrita com a Constituição (Princípio III - Movimento Respeitoso).

**Independent Test**: Rolar a página com `prefers-reduced-motion: no-preference` verificando transições GSAP/Lenis, e repetir com `prefers-reduced-motion: reduce` verificando opacidade 1, ausência de pin/parallax e conteúdo 100% legível.

**Acceptance Scenarios**:

1. **Given** `prefers-reduced-motion: no-preference`, **When** o usuário rola entre as seções, **Then** Lenis suaviza o scroll e GSAP ScrollTrigger executa a coreografia completa estilo `floema.com` (M1–M6: scrollytelling com pin em `#metodo`, galeria horizontal guiada pelo scroll com pin em `#categorias`, curtain unmask em Hero e Case CEL Móveis, contagem `tabular-nums` em `#resultados`, highlight word-by-word em `#polo-uba`, uncover do `SiteFooter` e barra 1px de progresso no `SiteHeader`) sem travamentos.
2. **Given** `prefers-reduced-motion: reduce`, **When** a página é carregada e rolada, **Then** Lenis e GSAP ScrollTrigger não são ativados, nenhum elemento permanece com `opacity: 0` ou deslocado, e todo o conteúdo fica imediatamente visível.

---

### User Story 3 - Exploração do Método e Trilhas de Conversão B2B (Priority: P3)

Como executivo interessado, quero interagir com os 4 capítulos do método (`#metodo`) para visualizar seus detalhes e escolher a trilha de conversão B2B adequada em `#diagnostico` (`#contato-industria` ou `#contato-ecommerce`).

**Why this priority**: Converte o interesse editorial em lead B2B qualificado por perfil (indústria ou e-commerce).

**Independent Test**: Selecionar capítulos `01`–`04` em `#metodo` e acionar as duas trilhas de conversão em `#diagnostico`.

**Acceptance Scenarios**:

1. **Given** o usuário está na seção `#metodo`, **When** seleciona ou navega entre os capítulos `01`–`04`, **Then** o painel de preview (`CAPÍTULO 01 / 04`..`04 / 04`, `title`, `desc`) atualiza com o conteúdo correspondente.
2. **Given** o usuário está em `#diagnostico`, **When** visualiza as duas colunas de conversão, **Then** encontra a trilha primária para fabricantes (`#contato-industria`) e a trilha secundária para canais e e-commerces (`#contato-ecommerce` em `#canais`), ambas navegáveis por teclado e sem `<form>`.

---

### Edge Cases

- **JavaScript desabilitado ou hidratação lenta**: Todo o conteúdo textual e estrutural deve estar presente no HTML estático (SSG) e visível sem depender de JS para revelar opacidade.
- **Redimensionamento de viewport**: Ao alternar entre desktop e mobile, `ScrollTrigger.refresh()` deve recalcular posições sem quebrar o layout ou sobrepor seções.
- **Navegação por teclado**: Tabulação deve percorrer links, botões de capítulos do método e CTAs das trilhas de conversão em ordem lógica com foco visível.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST renderizar estaticamente (SSG) as 8 seções institucionais extraídas de `code.html`: `Header`, `Hero`, `Método (#metodo)`, `Resultados (#resultados)`, `Categorias (#categorias)`, `Polo Ubá (#polo-uba)`, `Diagnóstico (#diagnostico)` e `Footer`.
- **FR-002**: O sistema MUST aplicar os tokens de cor, tipografia (`Plus Jakarta Sans`, `Instrument Serif`, `JetBrains Mono`) e espaçamento definidos em `moveeis.com_design_system.md`.
- **FR-003**: O sistema MUST integrar Lenis + GSAP ScrollTrigger para a coreografia estilo `floema.com`, incluindo os 6 motions adicionais (M1–M6):
  - **M1 (`#metodo`)**: Scrollytelling com `ScrollTrigger` pin no desktop avançando pelos capítulos `01->04`, régua vertical 1px de progresso em `#F9B800` e curtain wipe (`clip-path` + `scale`) na troca da foto de cada capítulo, preservando o clique manual.
  - **M2 (`#categorias`)**: Galeria Horizontal Guiada pelo Scroll (Pinned Horizontal Lookbook estilo `floema.com`). No desktop (`min-width: 1024px` e `prefers-reduced-motion: no-preference`): sem card flutuante de cursor e sem miniaturas duplicadas; `#categorias` faz pin (`ScrollTrigger` `pin: true`, `anticipatePin: 1`, `invalidateOnRefresh: true`) e o scroll vertical conduz um trilho horizontal contínuo com os 5 painéis arquitetônicos (`01`..`05`), cada um com moldura fotográfica grande (`aspect 16:10` / `~50vh`) com parallax interno no eixo X na imagem, numeração `01`..`05`, título e subtítulo, acompanhado de contador ativo (`01 — 05`) e régua horizontal `1px` de progresso em `#F9B800` (`scaleX` `0->1`); remover transform concorrente (`scale`/`yPercent`) diretamente no elemento `#categorias` durante/após o pin para evitar conflito com `pin-spacer`. No mobile (`<1024px`) e `prefers-reduced-motion: reduce`: sem pin horizontal; renderiza os 5 cards editoriais completos (foto + número + título + subtítulo) em fluxo vertical responsivo limpo, sem overflow horizontal e 100% visível.
  - **M3 (`Hero` + `Case CEL Móveis`)**: Curtain unmask (`clip-path: inset(100% 0 0 0)` -> `inset(0% 0 0 0)` + `scale: 1.12 -> 1.0`).
  - **M4 (`#resultados`)**: Contagem editorial `tabular-nums` nos KPIs (`+177%`, `+89,62%`, `12 Meses`) e deslocamento diagonal da seta `↗`.
  - **M5 (`#polo-uba`)**: Word-by-word scroll scrub highlight (`#57524E` -> `#F4F1EA`) na citação executiva, preservando acessibilidade para screen readers.
  - **M6 (`Chrome/Footer`)**: Uncover físico do `SiteFooter` (`#F9B800`) sob `#diagnostico`, barra 1px de progresso de leitura no `SiteHeader` (`scaleX` 0->1) e micro-interações táteis em CTAs/setas.
- **FR-004**: O sistema MUST detectar `prefers-reduced-motion: reduce` e, quando ativo, desativar Lenis, GSAP ScrollTrigger e todos os motions M1–M6, garantindo que 100% do conteúdo permaneça visível, estático (`CLS < 0.1`) e acessível.
- **FR-005**: A seção `#metodo` MUST permitir alternar entre os 4 capítulos (`01`–`04`, exibindo `CAPÍTULO 0X / 04`) atualizando o preview textual e fotográfico (`/images/method-01-catalogo.jpg`..`method-04-operacao.jpg`) de forma acessível por mouse, teclado e scroll.
- **FR-006**: A seção `#diagnostico` MUST apresentar as duas trilhas de conversão B2B sem `<form>`: `#contato-industria` (Para Fabricantes de Móveis) e `#contato-ecommerce` (Para Canais & E-commerces, em `#canais`).
- **FR-007**: A página MUST atender às metas de qualidade: Lighthouse Performance >= 85, Accessibility >= 95 e CLS < 0.1, além de conformidade WCAG 2.2 AA.
- **FR-008**: Todas as imagens da aplicação MUST ser servidas localmente a partir de `/images/*.jpg` (`hero-aparador.jpg`, `method-01-catalogo.jpg`..`method-04-operacao.jpg`, `case-cel-moveis.jpg`, `cat-01-guarda-roupas.jpg`..`cat-05-escritorio.jpg`), sem `lh3.googleusercontent.com` em `remotePatterns` ou no CSP `img-src` (`'self' data: blob:`).

### Key Entities

- **MethodChapter**: Capítulo do método (`id`, `number`, `title`, `description`, `eyebrow`, `imageSrc`, `imageAlt`).
- **ResultMetric**: Indicador/caso de resultado (`id`, `value`, `label`, `description`, `category`).
- **FurnitureCategory**: Item do índice de categorias (`id`, `title`, `subtitle`, `slug`, `imageSrc`, `imageAlt`).
- **DiagnosticTrack**: Trilha de conversão B2B em `#diagnostico` (`id`, `eyebrow`, `title`, `description`, `ctaLabel`, `ctaHref`).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Lighthouse Performance >= 85 em build de produção estático.
- **SC-002**: Lighthouse Accessibility >= 95 e zero violações críticas de WCAG 2.2 AA.
- **SC-003**: Cumulative Layout Shift (CLS) < 0.1 durante carregamento e scroll.
- **SC-004**: 100% das seções e conteúdos permanecem visíveis e navegáveis com `prefers-reduced-motion: reduce`.
