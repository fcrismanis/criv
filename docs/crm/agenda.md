# Agenda

Visão de calendário do time — todos compromissos futuros (reuniões, tarefas com prazo).

## Campos (item de agenda)

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| tipo | enum | `reuniao`, `tarefa`, `follow-up` |
| refId | string | id da [Reunião](./reunioes.md) ou [Tarefa](./tarefas.md) |
| titulo | string | |
| data | datetime | |
| responsavel | string | e-mail |
| entidadeTipo | enum | `lead`, `oportunidade`, `cliente`, `projeto` |
| entidadeId | string | |

## Regras

- Agenda é view derivada — não entidade própria. Agrega [Reunião](./reunioes.md) + [Tarefa](./tarefas.md) com data futura.
- Reunião agendada via `/agendar` entra automático na Agenda.
- Item vencido some da Agenda futura, vira entrada em [historico.md](./historico.md).
- Ordenação padrão: data crescente, agrupado por dia.

## Visualização mock

- Lista cronológica (dia a dia) — não calendário grid nesta fase.
- Filtro por responsável e por tipo.

## Relacionamentos

- Agenda = união de [Reunião](./reunioes.md).data futura + [Tarefa](./tarefas.md).prazo futuro.
