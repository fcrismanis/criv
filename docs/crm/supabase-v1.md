# CRM ligado ao Supabase (v1)

## Objetivo

`/crm` e `/crm/diagnostico` mostravam só dados mock (hardcoded no componente).
Agora, quando Supabase está configurado, essas páginas leem `leads`,
`diagnosticos`, `agendamentos` e `email_events` reais. Sem Supabase configurado
(ou sem nenhum lead ainda salvo), o mock original continua aparecendo — nenhum
comportamento anterior quebra.

## Arquivos

- `src/lib/supabase/crm-repo.ts` — camada de leitura server-only: `listLeads`,
  `listDiagnosticos`, `listAgendamentos`, `listEmailEvents`, `calcularPrioridade`.
- `src/app/crm/page.tsx` — dashboard principal (leads, score médio, atividade
  recente, histórico). Virou server component `async`.
- `src/app/crm/diagnostico/page.tsx` — tabela de diagnósticos. Virou server
  component `async`.
- `src/components/crm/lead-card.tsx` — `LeadMock` ganhou campos opcionais
  `prioridade` e `status`; sem eles (mock antigo), o card renderiza igual a
  antes — nenhuma mudança visual para quem já usa mock.

Nenhum outro componente de `src/components/crm/` mudou.

## Queries criadas

Todas em `src/lib/supabase/crm-repo.ts`, mesmo padrão de
`src/lib/supabase/diagnostico-repo.ts` (client server-only via service role,
`console.warn` + retorno vazio em erro, nunca lança exceção):

```ts
listLeads(limit = 50)
  // select * from leads order by created_at desc limit :limit

listDiagnosticos(limit = 50)
  // select * from diagnosticos order by created_at desc limit :limit

listAgendamentos(limit = 50)
  // select * from agendamentos order by created_at desc limit :limit

listEmailEvents(limit = 50)
  // select * from email_events order by created_at desc limit :limit
```

Sem joins no banco — junção lead ↔ diagnóstico ↔ agendamento ↔ email_event é
feita em memória (`Map` por `id`/`lead_id`) depois das 4 queries, porque o
volume esperado (dezenas/centenas de linhas) não justifica RPC/view agora.

## Prioridade

Não existe coluna `prioridade` nas tabelas. `calcularPrioridade(score, urgencia)`
deriva a prioridade do lead a partir do `score` do diagnóstico e do campo
`urgencia` salvo em `respostas` (jsonb):

- `urgencia === "imediata"` ou `score >= 80` → **alta**
- `urgencia === "1-3-meses"` ou `score >= 60` → **media**
- caso contrário → **baixa**

Calculada em `/crm/page.tsx` ao montar `LeadMock[]`, exibida como badge extra
no `LeadCard` (só aparece quando o dado existe — mock antigo sem prioridade
continua sem esse badge).

## `/crm` — o que passou a ser real

- **Leads**: `leads` reais (nome, empresa, origem), com `score` e `status` do
  diagnóstico mais recente daquele lead, e `prioridade` calculada.
- **Score médio**: média de `diagnosticos.score` (não-nulos) de todos os
  diagnósticos retornados.
- **Histórico / Atividade recente**: feed unificado de `diagnosticos` +
  `agendamentos` + `email_events`, ordenado por `created_at` desc, formatado
  em texto (ex: `"Diagnóstico concluído — Loja Boa Vista (score 82)"`,
  `"E-mail diagnostico_enviado para lead@empresa.com (enviado)"`).

**Não migrado** (continua 100% mock, fora do escopo pedido): pipeline de
estágios (`Pipeline`) e `Oportunidades` — não existe tabela de
estágios/oportunidades no schema atual (`docs/database/supabase-v1.sql`);
criar isso é decisão de modelagem separada, não uma leitura direta de tabela
existente.

## `/crm/diagnostico` — o que passou a ser real

Tabela inteira (nome, empresa, segmento, score, data, status) agora vem de
`diagnosticos` + `leads` (nome/empresa/segmento preferem o lead vinculado;
caem para `respostas` se `lead_id` for nulo).

## Fallback

- `isSupabaseConfigured()` (já existente, `NEXT_PUBLIC_SUPABASE_URL` +
  `SUPABASE_SERVICE_ROLE_KEY`) `false` → mock direto, nem chama o Supabase.
- Supabase configurado mas `leads` vazio (banco novo/zerado) → também cai no
  mock, para a página nunca renderizar "vazio" na primeira configuração.
- Qualquer erro de query → `crm-repo.ts` loga `console.warn` e retorna `[]`
  para aquela tabela; o restante do merge segue com o que conseguiu buscar
  (ex: falha em `email_events` não derruba leads/diagnósticos/agendamentos).
- Nenhuma exceção sobe até a página — `buildCrmData`/`buildDiagnosticos`
  sempre retornam uma forma válida.

## Limitações

- **Sem autenticação** — `/crm/*` continua público, como já era (não estava
  no escopo desta entrega implementar auth).
- **Sem paginação** — `limit = 50` fixo por tabela; volume maior exige
  paginação real (cursor por `created_at`) antes de ir para produção com
  muitos leads.
- **Pipeline/Oportunidades** seguem mock — não há tabela de estágio/funil
  ainda.
- **Junções em memória** — ok para o volume atual; se crescer, migrar para
  view/RPC no Postgres.
- **Prioridade é heurística**, não um campo com histórico/auditoria — recalculada
  a cada carregamento da página.

## Lint / Build

- `npm run lint` — OK, sem erros.
- `npm run build` — OK, sem erros de tipo; `/crm` e `/crm/diagnostico` compilam
  como rotas dinâmicas (leem Supabase em request time via service role).
