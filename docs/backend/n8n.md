# n8n

Orquestrador — cola entre Supabase, OpenAI, Resend, Cal.com, WhatsApp. Não guarda estado de negócio (isso é Supabase), só decide "quando X acontece, faça Y".

## Arquitetura

- n8n self-host (Docker/VPS) ou n8n cloud — self-host recomendado pra controle sobre dados de cliente (LGPD).
- Workflows como unidade de automação, um por evento de negócio (ver `docs/automacoes/`).
- Credenciais dos serviços (Supabase service role, Resend key, Cal.com key, WhatsApp token) armazenadas no n8n credential store, não hardcoded em workflow.
- Trigger principal: webhook nodes recebendo eventos externos (Cal.com, WhatsApp, Supabase Database Webhook).

## Fluxo (exemplos)

**Lead novo → diagnóstico:**
1. Supabase webhook (`INSERT leads`) → n8n
2. n8n chama OpenAI (opcional, classificar segmento) → grava resultado em Supabase
3. n8n chama Resend → confirma recebimento pro lead

**Reunião marcada:**
1. Cal.com webhook → n8n
2. n8n atualiza `agendamentos` no Supabase
3. n8n dispara Resend (confirmação) + agenda lembrete D-1

**Mensagem WhatsApp:**
1. WhatsApp webhook (Cloud API) → n8n
2. n8n chama backend/OpenAI (Hermes) pra gerar resposta
3. n8n envia resposta de volta via WhatsApp API
4. n8n grava mensagem em Supabase (`mensagens`)

## Variáveis

```
N8N_HOST=
N8N_WEBHOOK_URL=            # base pra registrar webhooks externos
N8N_ENCRYPTION_KEY=         # criptografia de credenciais internas
N8N_BASIC_AUTH_USER=
N8N_BASIC_AUTH_PASSWORD=
```

## Webhooks

n8n é tanto **receptor** (endpoints `/webhook/*` pra Cal.com, WhatsApp, Supabase) quanto **emissor** (chama APIs de Resend/OpenAI/Supabase/Cal.com via HTTP node).

Todo endpoint de entrada deve validar origem (assinatura do provedor) antes de rodar workflow — n8n webhook node sozinho não valida assinatura automaticamente, precisa node de validação explícito.

## Dependências

Depende de todos os outros: Supabase, OpenAI, Resend, Cal.com, WhatsApp. É o ponto único de falha se mal monitorado — todo workflow crítico precisa de log de erro (Supabase ou alerta externo).

## Riscos

- **Single point of failure** — se n8n cair, nenhuma automação roda (e-mail, agendamento, resposta WhatsApp). Precisa monitoramento/alerta de uptime.
- **Credenciais concentradas** — comprometimento do n8n expõe acesso a todos os serviços integrados. Rotacionar chaves, restringir acesso à instância.
- **Workflow sem retry/dead-letter** → evento perdido silenciosamente (ex: webhook falha, ninguém sabe). Adicionar error workflow + log.
- **Versionamento de workflow** — mudança direta na UI sem backup/export vira "config perdida" se instância for recriada.
- **LGPD** — dado de cliente passando por instância self-host exige mesmo cuidado de segurança que Supabase (backup, acesso restrito).

## Roadmap

1. Subir instância n8n (self-host) + auth básica
2. Workflow "lead novo → e-mail confirmação" (mais simples, valida stack toda)
3. Workflow Cal.com (agendamento → Supabase + Resend)
4. Workflow WhatsApp ↔ Hermes (bidirecional)
5. Error workflow global + alerta (Slack/e-mail) pra falha de automação
6. Export/versionamento de workflows (backup em repo, não só UI)
