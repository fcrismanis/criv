# 04 — Prompts (índice)

Prompts do Hermes moveram pra registro central [docs/prompts/](../prompts/README.md),
separado por agente e versionado.

- System prompt raiz: [docs/prompts/hermes/system.md](../prompts/hermes/system.md)
- Prompts modulares por etapa: [docs/prompts/hermes/etapas/](../prompts/hermes/etapas/)
- Histórico de versão: [docs/prompts/hermes/CHANGELOG.md](../prompts/hermes/CHANGELOG.md)

Cada etapa cobre uma fase do fluxo ([[03_fluxo.md]]) e é injetada/ativada conforme
estágio da conversa.

| Arquivo | Etapa do fluxo | Papel |
|---|---|---|
| [../prompts/hermes/etapas/descoberta.md](../prompts/hermes/etapas/descoberta.md) | 0, 2 | Abertura + aprofundar gargalo |
| [../prompts/hermes/etapas/qualificacao.md](../prompts/hermes/etapas/qualificacao.md) | 1 | Coleta contexto empresa |
| [../prompts/hermes/etapas/diagnostico.md](../prompts/hermes/etapas/diagnostico.md) | 3 | Monta diagnóstico + maturidade |
| [../prompts/hermes/etapas/roi.md](../prompts/hermes/etapas/roi.md) | 4 | Oportunidade + estimativa ganho |
| [../prompts/hermes/etapas/comercial.md](../prompts/hermes/etapas/comercial.md) | 5 | Propõe reunião, sem fechar venda |
| [../prompts/hermes/etapas/resumo.md](../prompts/hermes/etapas/resumo.md) | 6 | Gera resumo executivo final |

## Por que modular

Prompt único gigante degrada foco do modelo. Split por etapa permite:
- Trocar/testar prompt de uma etapa sem tocar nas outras
- Reduzir tokens carregados por turno (v2, ver [[10_futuro.md]])
- Facilitar revisão humana por etapa antes de qualquer implementação real

## Uso v1

Nenhum destes prompts está conectado a modelo real. São artefato de design
pronto pra colar em implementação futura (system prompt + prompts por
etapa, orquestrados por máquina de estado simples).
