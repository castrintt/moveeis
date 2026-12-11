# Ecosystem: origem de terceiros

Pasta de skills lida pelo Antigravity neste projeto: `.agents/skills/<nome>/SKILL.md` (confirmado pelo `specify init` com integração `agy`, que escreve as skills `speckit-*` ali). Regras: `.agents/rules/`.

| Item | Origem | SHA pinado | Licença | Destino |
|---|---|---|---|---|
| spec-kit | https://github.com/github/spec-kit | `b10918fb7769002c678cfdd1c0f18de8b5f4b26e` (v1.5.1.dev0) | MIT | `.specify/`, `.agents/skills/speckit-*` |
| trailofbits/skills: `differential-review`, `sharp-edges`, `fp-check` | https://github.com/trailofbits/skills | `c8b882174a4a67ef0ff56ea9eb1f02fd62e764e5` | CC BY-SA 4.0 | `.agents/skills/{differential-review,sharp-edges,fp-check}` |
| claude-code-security-review (adaptado) | https://github.com/anthropics/claude-code-security-review | `0c6a49f1fa56a1d472575da86a94dbc1edb78eda` | MIT | `.agents/skills/security-review` |
| ponytail | https://github.com/DietrichGebert/ponytail | `2f9ecb8af28c4a9382bf2004710a1b1078dc1ffb` | MIT | `.agents/skills/ponytail*`, `.agents/rules/ponytail.md`, `AGENTS.md` |

## Notas

- **trailofbits**: só 3 plugins copiados (revisão diferencial, APIs propensas a erro, verificação de falso positivo). Os demais foram descartados por serem específicos de outras stacks. Nenhum hook foi copiado (os plugins escolhidos não têm). Arquivos copiados: `.md`, `.yaml`, `.svg`; scripts executáveis do trailofbits não existem nesses plugins (já `.specify/scripts/bash/*.sh` do spec-kit são executáveis por design). O `LICENSE` (CC BY-SA 4.0, exige atribuição e compartilhamento pela mesma licença nas obras derivadas) acompanha cada skill.
- **security-review**: adaptado de `.claude/commands/security-review.md`. Removidos os blocos `!` de injeção de shell; no lugar, passos explícitos com git somente leitura. Alteração é derivada sob MIT (`LICENSE` incluído).
- **ponytail**: `AGENTS.md` da raiz é o do ponytail (não havia um anterior). Skills `ponytail*` copiadas de `skills/`.
- **Atualizar**: refazer o clone no SHA novo, revisar o diff e atualizar esta tabela. Não executar scripts de terceiros sem leitura.
