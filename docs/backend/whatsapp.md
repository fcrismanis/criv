# WhatsApp

Canal de conversa Hermes fora do site. Cliente/lead fala com Hermes direto no WhatsApp; mesma personalidade/regras de `docs/hermes/`.

## Arquitetura

- WhatsApp Cloud API (Meta) — recomendado sobre solução não-oficial (risco de ban, ver Riscos).
- Número de negócio verificado (WhatsApp Business), templates de mensagem aprovados pra iniciar conversa fora da janela de 24h.
- Mensagens recebidas → webhook → n8n → Hermes (OpenAI) → resposta → API de envio.
- Mesma camada de memória: histórico grava em Supabase (`conversas`/`mensagens`), thread por telefone.

## Fluxo

1. Cliente manda mensagem no WhatsApp.
2. Meta Cloud API dispara webhook (`messages` field) → n8n (ou backend direto).
3. Backend identifica/cria lead por telefone em Supabase.
4. Mensagem + histórico vão pro OpenAI (Hermes) → resposta gerada.
5. Resposta enviada de volta via Cloud API (`POST /messages`).
6. Mensagem (entrada e saída) persiste em Supabase.
7. Se intenção = comercial/suporte, escalar (ver `docs/hermes/07_classificacao.md`) — pode gerar tarefa no CRM ou notificar humano.

## Variáveis

```
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_BUSINESS_ACCOUNT_ID=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_WEBHOOK_VERIFY_TOKEN=   # usado no handshake GET de verificação do webhook
WHATSAPP_APP_SECRET=             # valida assinatura X-Hub-Signature-256
```

## Webhooks

Meta → backend/n8n (`/api/webhooks/whatsapp`):
- Verificação inicial: `GET` com `hub.verify_token` (handshake único, não recorrente).
- Recebimento: `POST` com payload de mensagem — validar `X-Hub-Signature-256` (HMAC com `WHATSAPP_APP_SECRET`) antes de processar.
- Status de entrega (`sent`/`delivered`/`read`) vem no mesmo endpoint, tipo de evento diferente.

## Dependências

- OpenAI (gera resposta do Hermes).
- Supabase (histórico, lead por telefone).
- n8n (se orquestração ficar lá em vez de backend direto).
- Resend (não se conectam diretamente, mas mesmo lead pode receber e-mail também — dedupe de contato entre canais).

## Riscos

- **Janela de 24h** — só pode responder livremente dentro de 24h da última mensagem do cliente; fora disso precisa template pré-aprovado. Erro aqui = mensagem falha silenciosamente.
- **Ban de número** — uso de API não-oficial ou volume de spam-like sem opt-in derruba número. Usar Cloud API oficial + opt-in explícito.
- **Assinatura não validada** → endpoint aceita payload forjado, injeta mensagem falsa no sistema. Validar sempre.
- **PII em texto livre** (CPF, dados sensíveis mandados por cliente no chat) — política de retenção/anonimização precisa existir antes de armazenar em massa.
- **Latência de resposta** — usuário WhatsApp espera resposta rápida; pipeline (webhook → n8n → OpenAI → envio) precisa ser rápido ou dar feedback ("digitando...").

## Roadmap

1. Verificar número de negócio + configurar Cloud API
2. Webhook de recebimento com validação de assinatura
3. Hermes respondendo texto simples (sem tools ainda)
4. Persistência de conversa em Supabase (thread por telefone)
5. Templates aprovados pra reengajar fora da janela de 24h
6. Integração com n8n pra escalar comercial/suporte automaticamente
