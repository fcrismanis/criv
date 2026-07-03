# Customer Success

Gestão contínua do Cliente pós-entrega. Time CS, não Comercial nem Projetos.

## Campos (sobre Cliente, extensão)

| Campo | Tipo | Notas |
|---|---|---|
| healthScore | number | 0-100, calculado (mock) |
| ultimoCheckIn | date | última `check-in-sucesso` (ver [reunioes.md](./reunioes.md)) |
| riscoChurn | enum | `baixo`, `medio`, `alto` |
| oportunidadeUpsell | boolean | sinalizado por CS |
| renovacaoPrevista | date \| null | se contrato recorrente |

## Cálculo mock do healthScore

Soma ponderada (ilustrativa, sem fórmula real nesta fase):

- Satisfação (`satisfacaoCliente`) — peso alto.
- Frequência de check-in em dia — peso médio.
- Tickets de suporte abertos (`suporte@criv.dev`) — peso negativo.

## Regras

- `riscoChurn: alto` dispara [Tarefa](./tarefas.md) urgente pro responsável CS.
- Check-in de sucesso é reunião periódica — cadência mock trimestral.
- Upsell sinalizado gera nova [Oportunidade](./oportunidade.md), Cliente permanece `ativo`.
- Toda mudança de `healthScore` ou `riscoChurn` gera entrada em [historico.md](./historico.md).

## Visualizações mock

- Card de health score por Cliente (cor por faixa: verde/amarelo/vermelho).
- Lista de Clientes em risco alto, ordenada por `renovacaoPrevista`.

## Relacionamentos

- 1 Customer Success ↔ 1 [Cliente](./cliente.md) `ativo`.
- Alimenta KPIs de churn/NRR — ver [kpis.md](./kpis.md).
