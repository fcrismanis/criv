# Database — CRIV OS

Arquitetura de dados unificada CRIV (CRM + Hermes + Diagnóstico + Toolkits + Automações). Só desenho. Sem migration, sem SQL, sem engine escolhida ainda (candidato: Supabase/Postgres).

## Escopo

Modela 12 entidades núcleo:

| Entidade | Domínio | Doc existente |
|---|---|---|
| Leads | Comercial | [../crm/lead.md](../crm/lead.md) |
| Clientes | Comercial | [../crm/cliente.md](../crm/cliente.md) |
| Diagnósticos | Hermes/Comercial | [../../src/config/diagnostico.ts](../../src/config/diagnostico.ts) |
| Projetos | Entrega | [../crm/projeto.md](../crm/projeto.md) |
| Reuniões | Comercial | novo (era campo solto em tarefas/pipeline) |
| Propostas | Comercial | novo (era campo `propostaUrl` em oportunidade) |
| Agentes | Hermes/IA | [../hermes/README.md](../hermes/README.md) |
| Histórico | Cross | [../crm/historico.md](../crm/historico.md) |
| Knowledge | Hermes/IA | [../hermes/05_memoria.md](../hermes/05_memoria.md) |
| Prompts | Hermes/IA | [../hermes/04_prompts.md](../hermes/04_prompts.md) |
| Toolkits | Conteúdo | [../../docs/toolkits/](../../docs/toolkits/) |
| Automações | Conteúdo | [../automacoes/README.md](../automacoes/README.md) |

Oportunidade (`../crm/oportunidade.md`) já existe e permanece — Propostas passam a ser entidade própria vinculada a ela (1 Oportunidade → N Propostas, versionamento).

## Arquivos

- [schema.md](./schema.md) — ER geral, domínios, decisões de design.
- [tables.md](./tables.md) — campos de cada uma das 12 entidades.
- [relationships.md](./relationships.md) — FKs, cardinalidade, ciclo de vida cross-entidade.

## Fora de escopo

- SQL / DDL / migrations.
- Escolha final de engine (Postgres via Supabase é assunção, não decisão travada).
- Índices, RLS, performance.
- Autenticação/autorização (papel do comercial, tech, admin — mencionado só onde afeta dono do registro).

## Fase atual

100% mock no front (`src/app/crm/`, `src/config/diagnostico.ts`). Este documento é o alvo de arquitetura pra quando dado sair de mock e vira banco real.
