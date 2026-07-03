# Schema — Visão Geral

## Domínios

```
COMERCIAL     Leads, Oportunidades, Propostas, Reuniões, Clientes
ENTREGA       Projetos, Tarefas
IA/HERMES     Agentes, Prompts, Knowledge, Diagnósticos
CONTEÚDO      Toolkits, Automações
CROSS         Histórico (audit trail, referencia qualquer entidade acima)
```

## ER (alto nível)

```
Lead ──1:N── Oportunidade ──1:N── Proposta
 │                │                    │
 │                └──1:1(ao ganhar)── Projeto ──1:1(origem)── Cliente
 │
 ├──1:1── Diagnóstico
 ├──1:N── Reunião
 └──1:N── (Histórico, Tarefas)

Cliente ──1:N── Projeto
Cliente ──1:N── Oportunidade (upsell/recorrência)

Agente ──1:N── Prompt
Agente ──1:N── execução → Histórico (autor = agente)
Agente ──N:N── Knowledge (consulta)

Diagnóstico ──N:1── Lead
Diagnóstico ──1:N── Automação (recomendadas)

Toolkit ──N:N── Automação (toolkit pode referenciar/gerar automação)

Histórico ──N:1── (Lead | Oportunidade | Cliente | Projeto | Reunião | Proposta | Diagnóstico)
```

## Decisões de design

1. **Histórico é polimórfico** (`entidade_tipo` + `entidade_id`), não uma tabela por entidade. Evita 8 tabelas de log idênticas; trade-off é perder FK real no banco — aceito porque é audit trail somente-leitura.
2. **Proposta vira entidade própria**, não campo solto em Oportunidade. Motivo: precisa versionar (proposta v1 recusada, v2 negociada, v3 aceita) e ter ciclo de vida (rascunho → enviada → aceita/recusada) independente do estágio da Oportunidade.
3. **Reunião vira entidade própria**, não só Tarefa. Motivo: reunião tem campos específicos (pauta, ata, gravação, participantes) que Tarefa genérica não modela bem; Tarefa continua existindo pra follow-ups simples.
4. **Diagnóstico separado de Lead**, 1:1. Hoje `score` e `resumoHermes` vivem dentro de Lead (ver [../crm/lead.md](../crm/lead.md)); nesse schema viram derivados de Diagnóstico completo, Lead só guarda `diagnosticoId` + `score` cacheado (leitura rápida sem join).
5. **Agente, Prompt, Knowledge são infraestrutura do Hermes**, não dado de cliente. Multi-tenant futuro (múltiplos agentes, não só Hermes) já cabe: Agente é entidade, Hermes é 1 registro nela.
6. **Toolkit e Automação são conteúdo/catálogo**, não dado transacional — hoje são arquivos `.md` estáticos (ver [../automacoes/README.md](../automacoes/README.md), [../toolkits/](../toolkits/)); nesse schema ganham tabela pra permitir catálogo dinâmico + referência cruzada com Diagnóstico (recomendação automática) sem quebrar a fonte `.md` como conteúdo canônico (campo `fonteMd` aponta pro arquivo original).
7. **Sem exclusão física em nenhuma entidade comercial** — todas usam status terminal (`churn`, `perdido`, `cancelado`) + soft state. Só Histórico é append-only puro.
8. **Enums centralizados** — todo enum de status/estágio referencia [../crm/status.md](../crm/status.md) como fonte única; novas entidades (Diagnóstico, Reunião, Proposta, Agente) estendem esse arquivo, não criam fonte paralela.

## Convenções de tipo (usadas em tables.md)

| Tipo | Significado |
|---|---|
| `string` | texto livre ou uuid quando é `id`/`*Id` |
| `enum` | conjunto fechado, ver [../crm/status.md](../crm/status.md) |
| `number` | inteiro ou decimal conforme contexto |
| `datetime` | timestamp completo |
| `date` | só data |
| `T \| null` | opcional, nulo até condição ocorrer |
| `T[]` | array de ids ou valores |
