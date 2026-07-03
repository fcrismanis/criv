# Projeto

Trabalho de implantação vinculado a um Cliente + Oportunidade fechada.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| clienteId | string | ref [Cliente](./cliente.md) |
| oportunidadeId | string | ref [Oportunidade](./oportunidade.md) |
| nome | string | ex: "Automação de Atendimento — Loja X" |
| status | enum | `planejamento`, `em-andamento`, `pausado`, `concluido`, `cancelado` |
| escopo | string | resumo do que foi contratado |
| dataInicio | date | |
| dataPrevistaFim | date | |
| dataFimReal | date \| null | |
| responsavelTecnico | string | e-mail do time de projetos |

## Regras

- Projeto nasce quando Oportunidade entra em estágio `Implantação`.
- Projeto `concluido` dispara Cliente/Oportunidade pra `Sucesso` no pipeline.
- Um Cliente pode ter N Projetos ativos ao mesmo tempo (multi-produto).

## Relacionamentos

- 1 Projeto ← 1 [Cliente](./cliente.md)
- 1 Projeto ← 1 [Oportunidade](./oportunidade.md)
- 1 Projeto → N [tarefas.md](./tarefas.md)
- 1 Projeto → N entradas em [historico.md](./historico.md)
