# Dashboard

Visão geral operacional do CRM. Consumido pela home do `/crm`.

## Métricas core

- **Leads ativos** — total em estágio ≠ Perdido/Sucesso.
- **Taxa de conversão por estágio** — % que avança Lead → Sucesso.
- **Tempo médio por estágio** — dias parado em cada estágio do pipeline.
- **Valor em pipeline** — soma `valorEstimado` de Oportunidades abertas.
- **Valor fechado (mês/trimestre)** — soma `valorFechado`.
- **Score médio de diagnóstico** — média de `score` dos Leads.
- **Projetos em andamento** — count de [Projeto](./projeto.md) com status `em-andamento`.

## Visualizações mock

- `StageCard` por estágio do pipeline (contagem + valor).
- `ScoreCard` com score médio + distribuição.
- `Timeline` com atividades recentes (cross-entidade).
- `Activity` feed lateral (últimas N ações).

## Fonte dos dados (fase atual)

100% mock, arrays estáticos em `src/app/crm/page.tsx`. Sem cálculo real, sem fetch.

## Fase futura

Agregação viria de queries no banco (Supabase) + jobs de cálculo agendado. Fora de escopo aqui.
