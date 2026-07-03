# Cliente

Lead que fechou pelo menos uma Oportunidade. Entidade de relacionamento pós-venda.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| leadOrigemId | string | referência ao Lead que originou |
| nome | string | |
| empresa | string | |
| email | string | |
| status | enum | `ativo`, `inativo`, `churn` |
| projetos | string[] | ids de [Projeto](./projeto.md) |
| valorTotalContratado | number | soma de Oportunidades ganhas |
| criadoEm | datetime | data de virada Lead → Cliente |

## Regras

- Cliente só existe após Oportunidade em estágio `Implantação` ou `Sucesso`.
- `churn` é status terminal, requer motivo registrado em [historico.md](./historico.md).
- Cliente pode ter múltiplos Projetos simultâneos.

## Relacionamentos

- 1 Cliente ← 1 [Lead](./lead.md) (origem)
- 1 Cliente → N [Projeto](./projeto.md)
- 1 Cliente → N [Oportunidade](./oportunidade.md) (histórico de contratos, incl. upsell)
- 1 Cliente → N entradas em [historico.md](./historico.md)
