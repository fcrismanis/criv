# Health check

Rota: `GET /api/health` ([src/app/api/health/route.ts](../../src/app/api/health/route.ts)).

## Objetivo

Confirmar rápido, em produção, se o app está de pé e quais integrações
têm env configurada — sem round-trip pra serviço externo nenhum e sem
expor segredo.

## O que checa

Só presença/config de env via os helpers já usados pelo resto do app —
nenhuma chamada de rede:

- `isSupabaseConfigured()` — `NEXT_PUBLIC_SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`
- `resendClient` não nulo — `RESEND_API_KEY`
- `isOpenRouterConfigured()` — `OPENROUTER_API_KEY` (ver [openrouter.md](../backend/openrouter.md))
- `isN8nConfigured()` — `N8N_WEBHOOK_URL`
- `calcom` — presença de `NEXT_PUBLIC_CAL_LINK`

Campo `ai_provider` é fixo (`"openrouter"`) — indica o provider
oficial escolhido, não depende de env configurada.

## Exemplo de output

```json
{
  "app": "ok",
  "timestamp": "2026-07-04T13:20:00.000Z",
  "environment": "production",
  "version": "0.1.0",
  "integrations": {
    "supabase": "configured",
    "resend": "configured",
    "openrouter": "not_configured",
    "n8n": "not_configured",
    "calcom": "configured"
  },
  "ai_provider": "openrouter"
}
```

Status HTTP sempre `200` enquanto o processo Next.js responde — integração
pendente não é falha do app, só aparece como `not_configured` no body.

## Segurança

Nunca retorna API key, token, secret ou URL sensível — só booleano
`configured`/`not_configured` derivado dos helpers `is*Configured()`
existentes. Não faz chamada externa (sem custo, sem timeout, sem
dependência de terceiro estar no ar).

## Limitações

- Não verifica se a integração *funciona* de fato (ex: Supabase
  configurado mas com credencial inválida ainda aparece `configured` —
  isso só é detectável tentando uma query real).
- Não cobre rotas internas (`/crm`, `/janaina`, `/control`) nem o gate de
  acesso interno — é status de infraestrutura, não de conteúdo.
- Sem autenticação — rota pública por design (é só booleano de config,
  não dado sensível), mas não deve virar canal de diagnóstico detalhado.

## Uso

- Vercel/monitoramento externo (uptime check) — apontar pra
  `GET /api/health`, esperar `200`.
- Debug manual — abrir a URL, olhar quais integrações estão
  `not_configured` antes de escalar um bug de fluxo (diagnóstico, envio de
  e-mail, etc.).
- Linkado no [Control Center](../control-center/README.md) (`/control`)
  como referência rápida.
