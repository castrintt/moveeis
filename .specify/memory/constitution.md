# Moveeis Constitution

## Core Principles

### I. Next.js + TypeScript Strict
Todo código é TypeScript com `strict: true`. Proibido `any` implícito, `@ts-ignore` e `@ts-nocheck`. Typecheck, lint e build devem passar antes de qualquer merge.

### II. Acessibilidade (NON-NEGOTIABLE)
Meta WCAG 2.2 AA: HTML semântico, contraste mínimo, foco visível, navegação por teclado, textos alternativos e labels em formulários. Componentes interativos usam elementos nativos antes de ARIA.

### III. Movimento Respeitoso
Toda animação/transição respeita `prefers-reduced-motion: reduce` (desativar ou reduzir a fade simples). Nenhum conteúdo essencial depende de animação.

### IV. Sem Secrets no Repositório
Nenhuma chave, token ou senha em código, docs ou logs. Configuração via variáveis de ambiente validadas (ex.: Zod); `.env*` fora do git (apenas `.env.example`). Nunca logar PII.

### V. YAGNI e Simplicidade
Implementar só o que a spec pede. Sem abstração ou dependência não solicitada; reutilizar antes de criar; a menor mudança funcional vence.

### VI. Segurança por Padrão
Input não confiável: validar e sanitizar. Headers de segurança (CSP, HSTS, X-Frame-Options), HTTPS, rate limiting em endpoints públicos. Código/hooks de terceiros só entram após revisão e SHA pinado (ver `docs/ECOSYSTEM.md`).

## Governança
Esta constituição prevalece sobre outras práticas. Emendas exigem justificativa documentada e incremento de versão.

**Version**: 1.0.0 | **Ratified**: 2026-12-10 | **Last Amended**: 2026-12-10
