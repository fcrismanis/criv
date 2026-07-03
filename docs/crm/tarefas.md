# Tarefas

Follow-ups e ações pendentes do time (comercial, projetos, sucesso).

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| titulo | string | ex: "Ligar pra confirmar reunião" |
| entidadeTipo | enum | `lead`, `oportunidade`, `cliente`, `projeto` |
| entidadeId | string | ref |
| responsavel | string | e-mail |
| prazo | date | |
| status | enum | ver [status.md](./status.md) |
| criadoEm | datetime | |

## Regras

- Tarefa vencida (`prazo` < hoje, status ≠ concluída) aparece destacada no dashboard.
- Mudança de estágio no pipeline pode gerar tarefa automática (ex: entrar em `Proposta` → tarefa "enviar proposta em 48h").
- Concluir tarefa gera entrada em [historico.md](./historico.md).

## Relacionamentos

- N Tarefas → 1 entidade (Lead, Oportunidade, Cliente, Projeto).
