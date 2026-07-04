# n8n Bridge v1

Bridge server-side simples: quando diagnóstico conclui, site dispara webhook pro n8n. Sem WhatsApp, sem CRM real — só emissão de evento.

## Objetivo

n8n recebe payload completo do diagnóstico concluído, decide o que fazer (notificar comercial, gravar em planilha/CRM externo, disparar sequência, etc). Site não sabe nem precisa saber o que n8n faz com o evento — só emite.

## Fluxo

1. Usuário completa formulário do diagnóstico (`src/hooks/use-diagnostico.ts`).
2. Front chama `POST /api/diagnostico/gerar` (`src/app/api/diagnostico/gerar/route.ts`).
3. Rota gera `resultado` (OpenAI ou mock), salva no Supabase se configurado (ganha `diagnosticoId`).
4. Rota monta payload (`buildN8nDiagnosticoPayload`) e dispara pro webhook n8n (`sendN8nDiagnostico`), **sem bloquear resposta ao usuário em caso de falha**.
5. Resposta ao front segue igual de antes (`{ ok, id, fonte, resultado }`) — bridge é totalmente invisível pro usuário final.

## Arquivos

- `src/lib/n8n.ts` — helper: `isN8nConfigured`, `buildN8nDiagnosticoPayload`, `sendN8nDiagnostico`.
- `src/app/api/diagnostico/gerar/route.ts` — dispara evento após gerar/salvar resultado (`dispatchN8nDiagnostico`).

## Env vars

```
N8N_WEBHOOK_URL=        # URL do webhook node no n8n (produção ou test)
N8N_WEBHOOK_SECRET=     # opcional — enviado no header X-N8N-Secret pra validação no workflow
```

Sem `N8N_WEBHOOK_URL`: envio pulado, `console.warn` server-side, fluxo do diagnóstico segue normal (fallback silencioso pro usuário).

## Payload (`POST N8N_WEBHOOK_URL`)

```jsonc
{
  "event": "diagnostico.concluido",
  "timestamp": "2026-07-04T12:00:00.000Z",
  "lead": {
    "nome": "...",
    "empresa": "...",
    "email": "...",
    "whatsapp": "...",
    "segmento": "..."
  },
  "respostas": { /* DiagnosticoAnswers completo */ },
  "resultado": { /* DiagnosticoResult completo — metrics, opportunities, automations, roi, score, beforeAfter, roadmap */ },
  "score": 82,
  "oportunidades": [ /* resultado.opportunities */ ],
  "prioridade": "urgente", // vem de respostas.urgencia
  "links": {
    "site": "https://criv.dev",
    "diagnostico": "https://criv.dev/diagnostico",
    "resultado": "https://criv.dev/diagnostico/resultado?id=...", // só se Supabase configurado
    "agendar": "https://criv.dev/agendar"
  }
}
```

Header enviado junto (se `N8N_WEBHOOK_SECRET` setado):

```
X-N8N-Secret: <valor>
```

Workflow n8n deve validar esse header antes de processar (webhook node sozinho não valida assinatura).

## Fallback / erro

- Sem `N8N_WEBHOOK_URL` → `sendN8nDiagnostico` retorna `{ ok: false, reason: "not_configured" }`, loga warning, segue.
- Webhook responde erro HTTP (não-2xx) → `{ ok: false, reason: "send_failed" }`, loga warning com status, segue.
- Erro de rede/fetch → mesmo tratamento, warning com mensagem, segue.
- Em nenhum caso a rota `/api/diagnostico/gerar` falha ou muda resposta por causa do n8n — bridge é best-effort.

## Fora de escopo (v1)

- WhatsApp (ver `docs/backend/whatsapp.md`, não implementado aqui).
- CRM real (n8n pode escrever num CRM depois, mas isso é decisão do workflow n8n, não do bridge).
- Retry/dead-letter — se webhook falhar, evento se perde (só warning no log). Considerar fila/retry em v2 se volume justificar.
- Validação de resposta do n8n além do status HTTP.

## Roadmap (v2+)

1. Retry com backoff em `send_failed`.
2. Dead-letter (Supabase table) pra eventos não entregues, reprocessáveis manualmente.
3. Outros eventos (`lead.criado`, `agendamento.confirmado`) no mesmo helper.
