# READY_FOR_BACKEND — Auditoria Final

Data: 2026-07-03

## Build & Lint

- `npm run build`: PASS. 87 páginas geradas, sem erro TS.
- `npm run lint`: PASS. Zero warnings/erros.

## SEO / Sitemap — GAP CRÍTICO

`src/app/sitemap.ts` `STATIC_ROUTES` não lista rotas novas. Faltam:

- `/apresentacao`
- `/automacoes`
- `/crm`
- `/hermes`
- `/metodologia`
- `/portfolio`
- `/toolkits` (+ slugs dinâmicos de `/toolkits/[slug]`)

Google não indexa o que não tá no sitemap. Adicionar antes de deploy.

`robots.ts` ok, aponta sitemap certo.

## Metadata

Todas páginas (`page.tsx`) têm `export const metadata`. OK.
`layout.tsx` raiz: OpenGraph + Twitter card configurados, `og-image.png` existe (1200x630, real, não placeholder). OK.

## Performance

Build gera mix estático (○) / PPR (◐) / dynamic (ƒ sitemap.xml). Sem red flags óbvias no build output. Não rodado Lighthouse — recomendo rodar `web-perf` skill antes de produção real.

## Acessibilidade

`alt=` ausente em: `diagnostico-resultado.tsx`, `brand/logo.tsx`, `blog/post-cover.tsx`, `diagnostico/before-after-chart.tsx`, `diagnostico/score-gauge.tsx` — checar se são SVG decorativo (`aria-hidden`) ou `<Image>` sem alt real. Skip link presente no layout (bom). `aria-label`/`role` usado 15x em layout+diagnostico — cobertura razoável mas não auditada componente a componente.

## Links

Nenhum `href="http..."` hardcoded encontrado nos componentes — bom sinal, todos links externos (se existirem) devem estar centralizados/config.

## Componentes / Mocks — GAP CRÍTICO (ver seção backend abaixo)

- `src/app/crm/page.tsx` — 100% mock: `LeadMock`, `StageMock`, `OpportunityMock`, `TimelineEntryMock`, `ActivityItemMock`, dados hardcoded no page.tsx. Sem fonte de dados real.
- `src/hooks/use-diagnostico.ts` — `router.push("/diagnostico/resultado?mock=true")`, resultado calculado client-side (`buildDiagnosticoResult`), nunca enviado a backend.
- `src/components/diagnostico/diagnostico-resultado.tsx:255` — botão "Receber por e-mail" só troca state local (`setEmailSent(true)`), não dispara e-mail real. Comentário no código confirma: envio via Resend pendente, `no-reply@criv.dev`.
- `src/components/placeholder-page.tsx` usado em: `/agendar`, `/contato`, `/privacidade`, `/termos`, `/cookies`, `not-found.tsx` — todas "Em breve", sem formulário/agendamento funcional.

## TODOs no código

Nenhum `TODO`/`FIXME` literal encontrado. Pendências estão implícitas via mocks/placeholders acima (sem marcação explícita — considerar adicionar `TODO(backend):` nesses pontos pra rastreabilidade).

---

# O que falta pra integrar backend

## 1. Supabase (dados + auth)
- CRM (`/crm`) inteiro roda em array hardcoded (`src/app/crm/page.tsx`). Precisa schema: `leads`, `stages`, `opportunities`, `timeline_entries`, `activities`.
- Diagnóstico: `src/lib/diagnostico-store.ts` + `src/lib/diagnostico-result.ts` calculam tudo client-side, sem persistência. Precisa tabela `diagnosticos` (respostas + resultado) pra histórico/CRM lead capture.
- Sem client Supabase inicializado em lugar nenhum do repo (`grep` não achou `@supabase/supabase-js` nem `createClient`).

## 2. Resend (e-mail)
- `src/config/site.ts` já define `siteConfig.emails` (contato/comercial/suporte/financeiro/noReply) — usar como single source pros `from`.
- Pontos de disparo pendente:
  - Diagnóstico resultado → e-mail com relatório (`diagnostico-resultado.tsx:255`, hoje só `setEmailSent(true)`).
  - Formulário de contato (`/contato` — página nem existe ainda, é placeholder).
  - Confirmação de agendamento (`/agendar` — idem, placeholder).
- Nenhum template Resend no repo. Nenhuma API route (`src/app/api/`) existe — confirmar se projeto usa Route Handlers ou Server Actions pra envio.

## 3. Cal.com (agendamento)
- `/agendar` é `PlaceholderPage` puro. Zero embed, zero link Cal.com, zero API.
- Precisa: embed widget ou redirect pra link Cal.com configurável, + webhook Cal.com → Supabase (registrar reunião agendada) → trigger e-mail confirmação.

## 4. OpenAI (Hermes)
- `/hermes` é página institucional estática — descreve o que Hermes faz, mas **não há chat funcional**. Nenhuma chamada a API de LLM no repo (`grep` de `openai`/`anthropic`/chat completion: zero hits).
- `src/components/diagnostico/agent-chat.tsx` existe e simula conversa (steps fixos em `src/config/diagnostico.ts`), mas é scripted, não LLM real.
- Pra Hermes real: rota de chat (Server Action ou Route Handler) + streaming + prompt de sistema (maturidade 0-4, gargalos, resumo executivo — já descrito em `hermes/page.tsx`) + AI Gateway/SDK.

## 5. WhatsApp
- Nenhuma integração. `whatsapp` só aparece como campo de formulário (`agent-chat.tsx:190`, tipo `tel`, texto livre) — não há envio/webhook/Business API.
- Precisa decidir provedor (Twilio, Meta Cloud API) pra: notificação de lead novo, confirmação de agendamento, ou canal do Hermes.

## 6. n8n
- Nenhuma referência a webhook/n8n no código. Se n8n for orquestrador entre Cal.com/Resend/WhatsApp/CRM, precisa definir endpoints de entrada (Route Handlers expondo eventos: novo diagnóstico, novo lead, reunião agendada) que n8n consome ou dispara.

---

## Resumo de prioridade

1. **Sitemap** — fix rápido, 5 min, impacto SEO imediato.
2. **Supabase schema** — bloqueia CRM real e persistência de diagnóstico/leads.
3. **Diagnóstico → e-mail (Resend)** — maior ponto de conversão comercial hoje é mock.
4. **Cal.com em `/agendar`** — página crítica de funil 100% placeholder.
5. **Contato/Termos/Privacidade/Cookies** — placeholders, baixa urgência técnica mas necessário pra compliance (LGPD) antes de captar dados reais no diagnóstico.
6. **Hermes chat (OpenAI)** — feature nova, maior esforço, sem chat real ainda.
7. **WhatsApp + n8n** — dependem das integrações acima existirem primeiro (consomem eventos delas).
