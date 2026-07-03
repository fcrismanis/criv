# Métricas

Definições de cálculo. [dashboard.md](./dashboard.md) mostra; [kpis.md](./kpis.md) compara vs meta. Esta doc define fórmula.

## Fórmulas (mock, sem cálculo real ainda)

| Métrica | Fórmula |
|---|---|
| Taxa de conversão por estágio | count(estágio N+1) / count(estágio N) no período |
| Tempo médio por estágio | média(dataEntradaEstágio N+1 − dataEntradaEstágio N) |
| Valor em pipeline | Σ `valorEstimado` de Oportunidade em estágio aberto |
| Valor fechado | Σ `valorFechado` de Oportunidade `ganha` no período |
| Score médio de diagnóstico | média(`score`) de Lead com score não-nulo |
| Churn rate | count(Cliente `churn` no período) / count(Cliente `ativo` no início do período) |
| NRR | (receita recorrente início + upsell − churn) / receita recorrente início |
| Health score médio | média(`healthScore`) de Cliente `ativo` — ver [customer-success.md](./customer-success.md) |

## Granularidade

- Todas métricas calculáveis por: geral, por responsável, por origem de Lead, por período (mês/trimestre).

## Regras

- Métrica é sempre derivada — nunca campo persistido em entidade base.
- Cálculo real fica pra fase de banco (Supabase) + jobs agendados — fora de escopo aqui.

## Relacionamentos

- Consumida por [dashboard.md](./dashboard.md) (visão geral) e [kpis.md](./kpis.md) (meta vs realizado).
