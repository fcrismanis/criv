# Status

Enums de estado por entidade. Fonte única pra evitar strings soltas divergentes.

## Estágio do Pipeline (Lead/Oportunidade)

`lead` | `diagnostico` | `resumo-hermes` | `reuniao` | `proposta` | `implantacao` | `sucesso` | `perdido`

Ver detalhe em [pipeline.md](./pipeline.md).

## Status de Cliente

`ativo` | `inativo` | `churn`

## Status de Projeto

`planejamento` | `em-andamento` | `pausado` | `concluido` | `cancelado`

## Status de Tarefa

`pendente` | `em-andamento` | `concluida` | `atrasada` | `cancelada`

## Motivos de Perda (Oportunidade)

`preco` | `timing` | `concorrente` | `sem-orcamento` | `sem-resposta` | `nao-fit` | `outro`

## Origem de Lead

`site` | `diagnostico` | `indicacao` | `outbound` | `hermes`
