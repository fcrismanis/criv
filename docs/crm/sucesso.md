# Sucesso

Estágio final positivo do pipeline. Cliente ativo, projeto entregue, relação recorrente.

## Critério de entrada

- [Projeto](./projeto.md) com status `concluido`.
- Cliente confirmado `ativo` em [cliente.md](./cliente.md).

## O que muda ao entrar em Sucesso

| Antes (Implantação) | Depois (Sucesso) |
|---|---|
| Dono: Projetos | Dono: Sucesso/CS |
| Foco: entrega | Foco: retenção, upsell, renovação |
| Reunião tipo `kickoff-implantacao` | Reunião tipo `check-in-sucesso` |

## Sinais de saúde (resumo — detalhe em [customer-success.md](./customer-success.md))

- Health score.
- Uso do produto/serviço entregue (se aplicável).
- Satisfação (`satisfacaoCliente` de [implantacao.md](./implantacao.md)).

## Regras

- Sucesso não é estado terminal — Cliente pode gerar nova Oportunidade (upsell), volta pro pipeline em paralelo.
- Cliente em Sucesso que regride (uso caindo, insatisfação) pode virar `churn` — ver [status.md](./status.md).
- Toda entrada em Sucesso gera entrada em [historico.md](./historico.md) (`tipo: mudanca-estagio`).

## Relacionamentos

- 1 Sucesso ↔ 1 [Cliente](./cliente.md) `ativo`.
- Gestão contínua em [customer-success.md](./customer-success.md).
