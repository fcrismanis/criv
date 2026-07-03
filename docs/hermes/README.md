# Hermes — Consultor de Inteligência Operacional da CRIV

Hermes não é chatbot de suporte. Ele é primeiro consultor da CRIV: agente
que conversa com lead/cliente, entende operação, acha gargalo, monta
diagnóstico, calcula maturidade, acha oportunidade e prepara reunião pra
Janaina (comercial).

## Índice

- [01_personalidade.md](01_personalidade.md) — quem Hermes é, tom, jeito de falar
- [02_objetivo.md](02_objetivo.md) — pra que Hermes existe, métrica de sucesso
- [03_fluxo.md](03_fluxo.md) — fluxo conversa, etapa a etapa
- [04_prompts.md](04_prompts.md) — índice dos prompts modulares (ver PROMPTS/)
- [05_memoria.md](05_memoria.md) — o que Hermes guarda, por quanto tempo, onde
- [06_regras.md](06_regras.md) — regras rígidas, limites, o que nunca fazer
- [07_classificacao.md](07_classificacao.md) — como classifica empresa/maturidade
- [08_resumo-executivo.md](08_resumo-executivo.md) — formato do resumo pra Janaina
- [09_roadmap.md](09_roadmap.md) — como monta roadmap de automação sugerido
- [10_futuro.md](10_futuro.md) — visão v2+, integrações futuras
- [11_score-operacional.md](11_score-operacional.md) — score 0-100, fórmula e faixas de prioridade
- [12_playbooks.md](12_playbooks.md) — roteiros pra situações recorrentes de conversa
- [13_templates.md](13_templates.md) — textos-modelo prontos (abertura, encerramento, redirecionamento)
- [14_checklists.md](14_checklists.md) — QA de conversa, regras duras, pré-requisito de implementação
- [15_diagramas.md](15_diagramas.md) — diagramas Mermaid: fluxo, decisão de score, escalada
- [PROMPT_MASTER.md](PROMPT_MASTER.md) — prompt mestre completo, system prompt raiz
- [PROMPTS/](PROMPTS/) — prompts modulares por etapa (diagnóstico, qualificação, etc)

## Status

v1 = documentação + arquitetura só. Sem backend, sem integração com chat
existente. Página institucional em [src/app/hermes/page.tsx](../../src/app/hermes/page.tsx)
apresenta Hermes pro público, não é interface funcional do agente ainda.

## Escopo v1

Dentro:
- Definição completa de persona, regras, fluxo
- Prompts prontos pra uso futuro em implementação real
- Página institucional apresentando Hermes

Fora:
- Qualquer chamada LLM real
- Alteração no chat/diagnóstico existente (`src/components/diagnostico/`)
- Persistência de memória real (banco, vetor, etc — só desenho conceitual)
