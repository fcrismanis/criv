# Supabase

Fonte única de verdade: leads, CRM, diagnóstico, memória de conversa Hermes, auth interno (equipe CRIV).

## Arquitetura

- Postgres gerenciado (Supabase) + Row Level Security (RLS) pra tudo que é multi-tenant/exposto.
- Auth: Supabase Auth pra equipe interna (comercial/suporte acessando CRM). Cliente final (lead/WhatsApp) **não** loga — identificado por telefone/e-mail, sem conta.
- Storage: anexos de diagnóstico, documentos trocados via Hermes (se houver).
- Realtime: opcional, pra CRM atualizar ao vivo quando lead muda de status (dashboard comercial).

### Tabelas previstas (alto nível)

- `leads` — origem, contato, status, segmento
- `diagnosticos` — respostas do formulário/agente de diagnóstico, resultado
- `conversas` — sessões Hermes (site + WhatsApp), thread_id
- `mensagens` — histórico de mensagens por conversa (memória do Hermes)
- `crm_pipeline` / `oportunidades` — status comercial (ver `docs/crm/`)
- `agendamentos` — espelho do que Cal.com cria (join por `calcom_booking_id`)

## Fluxo

1. Lead interage (site ou WhatsApp) → grava/atualiza `leads`.
2. Hermes conversa → cada mensagem persiste em `mensagens` (contexto pro LLM vem daqui, não do provider).
3. Diagnóstico preenchido → grava `diagnosticos`, dispara e-mail (Resend) via n8n.
4. Reunião marcada (Cal.com) → webhook grava `agendamentos`, linka com `leads`.
5. Comercial trabalha lead no CRM (Next.js lendo Supabase direto ou via API route).

## Variáveis

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=       # server-only, nunca expor no client
SUPABASE_JWT_SECRET=             # se validar token manualmente
```

## Webhooks

Supabase não é emissor de webhook nesse desenho (n8n consome via polling/Realtime ou Postgres trigger → Edge Function → n8n). Se usar Database Webhooks:

- `on INSERT leads` → notifica n8n (lead novo)
- `on UPDATE diagnosticos` → notifica Resend flow (resultado pronto)

## Dependências

- Next.js API routes ou Server Actions como camada de acesso (client nunca usa `service_role`).
- n8n consumindo Supabase via REST/Postgres node pra automações.
- OpenAI (Hermes) lendo/escrevendo `mensagens` como memória de curto prazo.

## Riscos

- **RLS mal configurada** → vazamento de dado de um lead pro outro. Testar policy por tabela antes de expor `anon key`.
- **Service role key vazada** → acesso total ao banco. Nunca no client, nunca em repo.
- **Falta de índice em `mensagens`/`conversas`** → lentidão conforme histórico cresce (Hermes puxando contexto).
- **Sem soft-delete** → CRM perde histórico se registro for apagado por engano.

## Roadmap

1. Definir schema mínimo (`leads`, `diagnosticos`, `conversas`, `mensagens`)
2. RLS por tabela + policy de service role pra automações
3. Migrar dados mock do diagnóstico (`src/config/diagnostico.ts`) pra tabela real
4. Database Webhooks ou Edge Functions pra disparar n8n
5. Índices/particionamento se volume de mensagens crescer
