# Cal.com

Agendamento de reunião comercial (ver [agendar/page.tsx](../../src/app/agendar/page.tsx)). Hoje é só página/CTA no site; integração real ainda não existe.

## Arquitetura

- Cal.com hospedado (cloud) ou self-host — assumir cloud por padrão (menor operação).
- Embed no site (`/agendar`) via link direto ou embed JS oficial do Cal.com.
- Event type único inicial: "Conversa comercial CRIV" (30min, time do comercial).
- Booking gera webhook → backend grava em Supabase (`agendamentos`) e dispara e-mail de confirmação (Resend).

## Fluxo

1. Lead acessa `/agendar`, escolhe horário no embed Cal.com.
2. Cal.com cria booking, dispara webhook `BOOKING_CREATED`.
3. Backend recebe webhook → valida assinatura → grava `agendamentos` linkado ao `lead_id` (match por e-mail/telefone).
4. n8n (ou backend direto) dispara e-mail de confirmação via Resend.
5. Cancelamento/reschedule → webhook `BOOKING_CANCELLED`/`BOOKING_RESCHEDULED` atualiza registro.
6. Hermes pode oferecer agendamento via tool call (function calling OpenAI) em vez de o lead ir manualmente na página.

## Variáveis

```
CALCOM_API_KEY=
CALCOM_WEBHOOK_SECRET=
CALCOM_EVENT_TYPE_ID=        # id do tipo de evento "conversa comercial"
NEXT_PUBLIC_CALCOM_LINK=     # link/slug público do embed
```

## Webhooks

Cal.com → backend (`/api/webhooks/calcom`):
- `BOOKING_CREATED`
- `BOOKING_CANCELLED`
- `BOOKING_RESCHEDULED`

Validar `CALCOM_WEBHOOK_SECRET` (HMAC) antes de processar. Idempotência por `booking_uid`.

## Dependências

- Supabase (`agendamentos`, `leads`).
- Resend (confirmação/lembrete).
- n8n (se lembrete D-1 ou follow-up pós-reunião for orquestrado ali).
- OpenAI/Hermes (se agendamento virar tool call dentro da conversa).

## Riscos

- **Match errado de lead** (booking sem e-mail conhecido) → registro órfão no CRM. Precisa fallback (criar lead novo se não achar match).
- **Timezone** — lead e comercial em fusos diferentes, Cal.com cobre isso mas configuração errada de disponibilidade quebra a experiência.
- **Sem sync bidirecional** — se comercial cancelar direto no Cal.com sem webhook configurado certo, CRM fica desatualizado.
- **Rate limit API** em uso intenso (baixo risco no volume esperado inicial).

## Roadmap

1. Configurar event type + disponibilidade comercial no Cal.com
2. Embed funcional em `/agendar` (troca de link estático por embed real)
3. Webhook `BOOKING_CREATED` → Supabase + Resend
4. Webhook cancelamento/reschedule
5. Hermes oferecendo agendamento via tool call (não só link manual)
