# Reuniões

Reunião comercial ou de sucesso vinculada a Lead/Oportunidade/Cliente.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| tipo | enum | `descoberta`, `apresentacao-proposta`, `kickoff-implantacao`, `check-in-sucesso` |
| entidadeTipo | enum | `lead`, `oportunidade`, `cliente` |
| entidadeId | string | ref |
| data | datetime | |
| duracaoMin | number | |
| responsavel | string | e-mail |
| participantes | string[] | e-mails externos |
| status | enum | `agendada`, `realizada`, `no-show`, `remarcada`, `cancelada` |
| notas | string \| null | resumo pós-reunião |
| origem | enum | `/agendar`, `manual`, `hermes` |

## Regras

- Reunião nasce em `/agendar` (form público) ou criada manual pelo comercial.
- Reunião `realizada` gera entrada em [historico.md](./historico.md) (`tipo: reuniao`).
- Reunião `realizada` sem próxima ação em 48h dispara [Tarefa](./tarefas.md) de follow-up.
- `no-show` não avança estágio no [pipeline.md](./pipeline.md) — permanece, tarefa de reagendar criada.
- Reunião aparece em [agenda.md](./agenda.md) enquanto `agendada` e data futura.

## Relacionamentos

- N Reuniões → 1 entidade (Lead, Oportunidade, Cliente).
- 1 Reunião → 0-1 entrada em [historico.md](./historico.md).
- 1 Reunião → 0-1 [Tarefa](./tarefas.md) de follow-up.
