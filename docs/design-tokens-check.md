# Conferência 1:1 de Design Tokens

Referência: `docs/stitch/stitch_moveeis_editorial_b2b_website/moveeis.com_design_system.md`  
Implementação: `src/app/globals.css` (`:root` + `@theme inline`) e `src/app/layout.tsx` (`next/font/google`).

## Cores Base

| Token (`design_system.md`) | Valor Esperado | CSS Var (`globals.css`) | Classe Tailwind (`@theme`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| `warm-ivory` | `#F4F1EA` | `--color-warm-ivory` | `warm-ivory` | OK |
| `soft-sand` | `#EBE6DC` | `--color-soft-sand` | `soft-sand` | OK |
| `obsidian-charcoal` | `#161514` | `--color-obsidian-charcoal` | `obsidian-charcoal` | OK |
| `stone-charcoal` | `#1E1B1A` | `--color-stone-charcoal` | `stone-charcoal` | OK |
| `warm-graphite` | `#635D58` | `--color-warm-graphite` | `warm-graphite` | OK |
| `subdued-graphite` | `#57524E` | `--color-subdued-graphite` | `subdued-graphite` | OK |
| `solar-amber` | `#F9B800` | `--color-solar-amber` | `solar-amber` | OK |
| `freijo-wood` | `#C49664` | `--color-freijo-wood` | `freijo-wood` | OK |
| `hairline-stone` | `#DED9CF` | `--color-hairline-stone` | `hairline-stone` | OK |
| `dark-hairline` | `#32302F` | `--color-dark-hairline` | `dark-hairline` | OK |

## Cores Semânticas (Light & Dark)

| Token (`design_system.md`) | Valor Esperado | CSS Var (`globals.css`) | Classe Tailwind (`@theme`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| `light.surface` | `#F4F1EA` | `--color-light-surface` | `light-surface` | OK |
| `light.on-surface` | `#1E1B1A` | `--color-light-on-surface` | `light-on-surface` | OK |
| `light.surface-container` | `#EBE6DC` | `--color-light-surface-container` | `light-surface-container` | OK |
| `light.on-surface-container` | `#1E1B1A` | `--color-light-on-surface-container` | `light-on-surface-container` | OK |
| `light.on-surface-variant` | `#635D58` | `--color-light-on-surface-variant` | `light-on-surface-variant` | OK |
| `light.primary` | `#161514` | `--color-light-primary` | `light-primary` | OK |
| `light.on-primary` | `#F4F1EA` | `--color-light-on-primary` | `light-on-primary` | OK |
| `light.accent` | `#F9B800` | `--color-light-accent` | `light-accent` | OK |
| `light.on-accent` | `#161514` | `--color-light-on-accent` | `light-on-accent` | OK |
| `light.outline` | `#DED9CF` | `--color-light-outline` | `light-outline` | OK |
| `dark.surface` | `#161514` | `--color-dark-surface` | `dark-surface` | OK |
| `dark.on-surface` | `#F4F1EA` | `--color-dark-on-surface` | `dark-on-surface` | OK |
| `dark.surface-container` | `#1E1B1A` | `--color-dark-surface-container` | `dark-surface-container` | OK |
| `dark.on-surface-container` | `#F4F1EA` | `--color-dark-on-surface-container` | `dark-on-surface-container` | OK |
| `dark.on-surface-variant` | `#AEAAA9` | `--color-dark-on-surface-variant` | `dark-on-surface-variant` | OK |
| `dark.outline` | `#32302F` | `--color-dark-outline` | `dark-outline` | OK |

## Tipografia (`next/font/google`)

| Voz (`design_system.md`) | Fonte / Pesos | CSS Var (`layout.tsx`) | Classe Tailwind (`@theme`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| Sans Editorial & UI | `Plus Jakarta Sans` (400, 500, 600) | `--font-plus-jakarta-sans` | `font-sans` | OK |
| Serif Ênfase | `Instrument Serif` (400 italic) | `--font-instrument-serif` | `font-serif` | OK |
| Mono Índices & KPIs | `JetBrains Mono` (500) | `--font-jetbrains-mono` | `font-mono` | OK |

## Espaçamento, Raios & Elevação

| Token (`design_system.md`) | Valor Esperado | CSS Var (`globals.css`) | Classe Tailwind (`@theme`) | Status |
| :--- | :--- | :--- | :--- | :--- |
| `gutter-xs` | `4px` | `--spacing-gutter-xs` | `gutter-xs` | OK |
| `gutter-sm` | `8px` | `--spacing-gutter-sm` | `gutter-sm` | OK |
| `gutter-md` | `16px` | `--spacing-gutter-md` | `gutter-md` | OK |
| `gutter-lg` | `24px` | `--spacing-gutter-lg` | `gutter-lg` | OK |
| `gutter-xl` | `32px` | `--spacing-gutter-xl` | `gutter-xl` | OK |
| `section-sm` | `64px` | `--spacing-section-sm` | `section-sm` | OK |
| `section-md` | `96px` | `--spacing-section-md` | `section-md` | OK |
| `section-lg` | `128px` | `--spacing-section-lg` | `section-lg` | OK |
| `page-margin` | `48px` | `--spacing-page-margin` | `page-margin` | OK |
| `rounded.none` / `xs` / `sm` / `md` | `0px` / `2px` / `4px` / `12px` | `--radius-{none,xs,sm,md}` | `rounded-{none,xs,sm,md}` | OK |
| `shadow-elevated` | `0 16px 40px -12px rgba(22, 21, 20, 0.12)` | `--shadow-elevated` | `shadow-elevated` | OK |
