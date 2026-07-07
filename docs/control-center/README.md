# CRIV Control Center

Rota: `/control` (`src/app/control/page.tsx`).

## Objetivo

Área interna de visão executiva pra acompanhar a operação CRIV num só lugar:
volume de leads, saúde das diagnósticos, status das integrações e pipeline
comercial resumido — sem precisar abrir CRM, Janaina Workspace e configs
separadamente.

## Métricas

**KPIs principais**
- Leads recebidos — total de linhas em `leads`.
- Diagnósticos concluídos — linhas em `diagnosticos` com `score` não nulo.
- Score médio — média de `score` dos diagnósticos concluídos.
- Leads de alta prioridade — leads cujo diagnóstico associado resulta em
  `calcularPrioridade() === "alta"` (score ≥ 80 ou urgência "imediata").
- Agendamentos — total de linhas em `agendamentos`.
- E-mails enviados — linhas em `email_events` com status `enviado`/`sent`.

**Saúde do sistema** — checagem de env vars via helpers existentes:
- Supabase → `isSupabaseConfigured()` (`NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`)
- Resend → `resendClient` não nulo (`RESEND_API_KEY`)
- OpenRouter → `isOpenRouterConfigured()` (`OPENROUTER_API_KEY`)
- n8n → `isN8nConfigured()` (`N8N_WEBHOOK_URL`)
- Cal.com → presença de `NEXT_PUBLIC_CAL_LINK`

**Pipeline resumido** — 6 estágios: novo, qualificado, reunião, proposta,
ganho, perdido. Sem coluna de status comercial persistida ainda, o estágio é
inferido por `inferirEstagio()` a partir do `status` do diagnóstico e da
prioridade calculada. É aproximação, não fonte de verdade — ver Limitações.

**Atividades recentes** — feed unificado (novos leads, diagnósticos,
agendamentos, e-mails) ordenado por `created_at`, mostrando os 8 mais recentes.

## Rotina de uso

Checar `/control` no início do dia (ou antes de reunião de operação) pra:
1. Ver volume de leads/diagnósticos do período.
2. Confirmar que todas integrações críticas (Supabase, Resend, n8n) estão
   "Configurado" — se alguma cair pra "Pendente", investigar env vars no
   deploy.
3. Olhar pipeline resumido pra saber quantos leads estão parados em "Novo"
   vs avançando.
4. Usar links rápidos pra pular direto pro Janaina Workspace ou CRM quando
   algo pedir ação.

## Fontes de dados

Se `isSupabaseConfigured()` retorna `true` **e** existe pelo menos 1 lead
salvo, a página busca dados reais via `src/lib/supabase/crm-repo.ts`
(`listLeads`, `listDiagnosticos`, `listAgendamentos`, `listEmailEvents`) —
o mesmo repo já usado por `/crm` e `/janaina`.

## Fallback

Sem Supabase configurado, ou com Supabase configurado mas zero leads
salvos, a página cai pro mesmo padrão de `/crm`/`/janaina`: números e
atividades mock fixos, com aviso "Dados de demonstração — sem
persistência." no topo. Não quebra build nem renderização.

## Limitações

- Pipeline é inferido, não é um status comercial real — não existe ainda
  coluna de estágio de pipeline na tabela `leads`/`diagnosticos`.
- Sem autenticação — rota pública por enquanto (ver Próximos passos).
- "E-mails enviados" depende do valor exato de `status` gravado em
  `email_events` pelo n8n/Resend; se a nomenclatura usada for diferente de
  `enviado`/`sent`, o contador fica zerado mesmo com envios reais.
- Sem paginação — soma todas as linhas retornadas por `list*()` (limit
  padrão de 50 cada); operação com volume maior pode subcontar.

## Próximos passos

- Autenticação/gate de acesso pra rota `/control`.
- Coluna real de estágio de pipeline em vez de inferência.
- Paginação ou agregação via SQL (RPC/view) em vez de `list*()` com limit
  fixo, pra números corretos em escala.
- Filtro por período (hoje, 7 dias, 30 dias).
