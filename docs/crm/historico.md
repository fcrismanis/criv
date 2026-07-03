# Histórico

Timeline de atividades (audit trail) por entidade. Nunca deletado, só append.

## Campos de uma entrada

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| entidadeTipo | enum | `lead`, `oportunidade`, `cliente`, `projeto` |
| entidadeId | string | id da entidade referenciada |
| tipo | enum | `criacao`, `mudanca-estagio`, `nota`, `email`, `reuniao`, `resumo-hermes`, `tarefa-concluida` |
| descricao | string | texto livre |
| autor | string | e-mail do usuário ou `hermes` (IA) |
| criadoEm | datetime | |

## Regras

- Toda mudança de estágio no [pipeline.md](./pipeline.md) gera entrada automática.
- Resumo Hermes gerado pela IA entra como `tipo: resumo-hermes`, `autor: hermes`.
- Histórico é somente-leitura pra UI — não editável, não removível.

## Relacionamentos

- N entradas → 1 entidade (Lead, Oportunidade, Cliente ou Projeto).

## Componente mock

`Timeline` e `Activity` — ver [../../src/components/crm/timeline.tsx](../../src/components/crm/timeline.tsx) e [../../src/components/crm/activity.tsx](../../src/components/crm/activity.tsx).
