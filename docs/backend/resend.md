# Resend

E-mail transacional. Não é campanha/marketing em massa — é confirmação, notificação, resultado.

## Arquitetura

- Chamado server-side (API route/Server Action ou via n8n).
- Remetente por contexto (ver `AGENTS.md` / `siteConfig.emails` em `src/config/site.ts`):
  - `no-reply@criv.dev` — automático (diagnóstico, confirmação)
  - `comercial@criv.dev` — quando resposta é esperada (proposta, follow-up comercial)
  - `suporte@criv.dev` — notificação de suporte/Hermes escalado
  - `financeiro@criv.dev` — cobrança/nota fiscal (futuro)
- Templates versionados no repo (React Email ou HTML simples), não hardcoded em automação.

## Fluxo

1. Evento dispara envio: diagnóstico concluído, reunião confirmada (Cal.com), lead sem resposta X dias.
2. Backend (ou n8n) monta payload com template certo + dados do lead/Supabase.
3. Chamada Resend API → envia.
4. Status de entrega (delivered/bounced/complained) via webhook Resend → grava log em Supabase.

## Variáveis

```
RESEND_API_KEY=
RESEND_FROM_NO_REPLY=no-reply@criv.dev
RESEND_FROM_COMERCIAL=comercial@criv.dev
RESEND_FROM_SUPORTE=suporte@criv.dev
RESEND_WEBHOOK_SECRET=      # validar assinatura do webhook de status
```

## Webhooks

Resend → backend (endpoint próprio, ex: `/api/webhooks/resend`):
- `email.delivered`
- `email.bounced`
- `email.complained`

Validar assinatura (HMAC) antes de processar. Gravar status em Supabase (`emails_log` ou similar) pra auditoria e pra não reenviar em loop.

## Dependências

- Supabase (dados do destinatário, log de envio).
- n8n (se orquestração de "quando enviar" ficar lá em vez de no backend direto).
- Templates de e-mail (design/copy) — alinhar com `BRAND.md`.

## Riscos

- **Domínio não verificado/SPF-DKIM incorreto** → cai em spam ou falha envio. Verificar domínio `criv.dev` no Resend antes de qualquer envio real.
- **Reenvio duplicado** por falha de idempotência (ex: webhook retry disparando novo e-mail) — usar chave idempotente por evento.
- **E-mail errado por contexto** (ex: cobrança saindo de no-reply) — reforça necessidade da convenção em `AGENTS.md`.
- **Rate limit** do provedor em picos (campanha pontual, não é o caso principal aqui).

## Roadmap

1. Verificar domínio `criv.dev` no Resend (SPF/DKIM/DMARC)
2. Template diagnóstico (resultado) — `no-reply@`
3. Template confirmação de reunião — integrado ao fluxo Cal.com
4. Webhook de status + log em Supabase
5. Templates comercial/suporte conforme Hermes escalar conversas
