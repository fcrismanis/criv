# KPIs

Metas por período pro time comercial + sucesso. Doc only, sem cálculo real.

## KPIs comerciais

| KPI | Definição | Meta (mock) |
|---|---|---|
| Leads novos/mês | count Lead criado no mês | 20 |
| Taxa Lead → Reunião | % Lead que chega em `reuniao` | 30% |
| Taxa Reunião → Proposta | % Reunião que vira Proposta | 60% |
| Taxa Proposta → Implantação | % Proposta ganha (fecha) | 40% |
| Ciclo médio de venda | dias Lead → Implantação | 21 dias |
| Ticket médio | `valorFechado` / Oportunidades ganhas | R$ 18.000 |

## KPIs de sucesso/CS

| KPI | Definição | Meta (mock) |
|---|---|---|
| Churn rate | % Cliente `churn` no período | < 5%/trimestre |
| NRR (Net Revenue Retention) | receita recorrente + upsell − churn | > 100% |
| Health score médio | ver [customer-success.md](./customer-success.md) | > 75 |
| Tempo médio de implantação | ver [implantacao.md](./implantacao.md) | 30 dias |

## Regras

- KPI é meta fixa por período (mês/trimestre), diferente de [métricas](./metricas.md) que são cálculo contínuo.
- Painel de KPI compara meta vs realizado — visual mock, sem alerta automático nesta fase.
- Fonte dos números: agregação sobre [dashboard.md](./dashboard.md) + [metricas.md](./metricas.md).

## Relacionamentos

- KPI consome dados de [pipeline.md](./pipeline.md), [oportunidade.md](./oportunidade.md), [cliente.md](./cliente.md).
