# Lead

Entidade base do funil. Toda Oportunidade nasce de um Lead.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| nome | string | contato principal |
| empresa | string | opcional (PF ou PJ) |
| email | string | |
| telefone | string | opcional |
| origem | enum | `site`, `diagnostico`, `indicacao`, `outbound`, `hermes` |
| estagio | enum | ver [pipeline.md](./pipeline.md) |
| score | number | 0-100, vindo do Diagnóstico |
| resumoHermes | string \| null | texto gerado, ver [historico.md](./historico.md) |
| responsavel | string | e-mail do comercial dono do lead |
| criadoEm | datetime | |
| atualizadoEm | datetime | |

## Regras

- Lead sempre nasce em estágio `Lead`, mesmo vindo de outbound.
- `score` só existe após Diagnóstico completo; antes disso `null`.
- Lead perdido mantém histórico completo (soft, não deleta).
- Um Lead pode gerar múltiplas Oportunidades ao longo do tempo (ex: cliente recorrente).

## Relacionamentos

- 1 Lead → N [Oportunidade](./oportunidade.md)
- 1 Lead → N entradas em [historico.md](./historico.md)
- 1 Lead → N [tarefas.md](./tarefas.md) (follow-ups)
- Lead que fecha vira referência em [cliente.md](./cliente.md)

## Componente mock

`LeadCard` — ver [../../src/components/crm/lead-card.tsx](../../src/components/crm/lead-card.tsx).
