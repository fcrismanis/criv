# Teste ponta a ponta — Diagnóstico

Fluxo completo do lead até o time CRIV ver e agir. Roda tanto com todas as
integrações reais configuradas quanto em fallback mock — comportamento
esperado difere e está marcado abaixo.

## Fluxo

1. Usuário acessa `criv.dev` e vai em `/diagnostico`.
2. Preenche as respostas do diagnóstico e envia
   (`POST /api/diagnostico/gerar`).
3. Resultado é gerado:
   - Provider oficial de IA é OpenRouter (`AI_PROVIDER=openrouter`,
     ver [openrouter.md](../backend/openrouter.md)). Hoje nenhuma key
     de produção está configurada (OpenRouter nem legado OpenAI) —
     fluxo real cai sempre em `buildDiagnosticoResult()` (mock),
     `fonte: "mock"`.
   - Quando IA real for ativada via OpenRouter, `fonte` passa a
     refletir o provider usado.
4. Se Supabase configurado, `saveDiagnostico()` grava lead + diagnóstico
   (tabelas `leads`/`diagnosticos`) e retorna um `id`. Sem Supabase,
   `id: null` — resultado só existe na resposta da API, não persiste.
5. Resultado abre em `/diagnostico/resultado` (via `DiagnosticoResultado`,
   client-side, usa o `id` ou o resultado recebido diretamente).
6. E-mail é enviado via `POST /api/diagnostico/enviar` → `sendEmail()`
   (Resend). Sem `RESEND_API_KEY`, retorna `not_configured` (503) — a UI
   não deve travar por isso, só não confirma envio.
7. `dispatchN8nDiagnostico()` dispara evento `diagnostico.concluido` pro
   n8n (fire-and-forget — nunca bloqueia a resposta ao usuário). Sem
   `N8N_WEBHOOK_URL`, só loga warning.
8. Janaina abre `/janaina` (Workspace) e vê o lead na lista de trabalho,
   com prioridade calculada (`calcularPrioridade`).
9. Fabio abre `/control` (Control Center) e vê o KPI de leads/diagnósticos
   atualizado.
10. Follow-up comercial é iniciado a partir do que o n8n/Janaina/Control
    Center indicam (fora do escopo técnico deste doc — é ação humana).

## Teste com env real

Pré-requisito: `OPENROUTER_API_KEY`, Supabase, `RESEND_API_KEY`,
`N8N_WEBHOOK_URL` todos configurados (ver
[go-live-checklist.md](go-live-checklist.md)). Nota: por enquanto
OpenRouter não está ativado em produção — este teste vale quando a
migração da geração real (ver [openrouter.md](../backend/openrouter.md))
estiver feita.

1. Preencher `/diagnostico` com dados de teste realistas (nome/e-mail que
   você controla).
2. Confirmar resposta de `/api/diagnostico/gerar` com `fonte: "openrouter"` e
   `id` não nulo.
3. Confirmar linha nova em `leads` e `diagnosticos` no Supabase (via
   dashboard Supabase ou `/crm`, `/janaina`, `/control`).
4. Confirmar e-mail recebido (checar também pasta de spam).
5. Confirmar execução nova no n8n (histórico de execuções do workflow).
6. Confirmar lead aparece em `/janaina` com prioridade condizente com o
   score.
7. Confirmar KPI de `/control` incrementou (leads recebidos, diagnósticos
   concluídos).

## Teste sem env (fallback mock)

Objetivo: garantir que remover uma integração não quebra a experiência do
usuário final, só reduz funcionalidade.

1. Sem `OPENROUTER_API_KEY`: `/diagnostico` ainda gera resultado (`fonte:
   "mock"`), coerente mas não personalizado por IA. Estado atual de
   produção.
2. Sem Supabase: resultado ainda aparece pro usuário, mas `id: null` — sem
   persistência, `/crm`/`/janaina`/`/control` continuam com dado mock
   próprio deles (não veem esse lead).
3. Sem `RESEND_API_KEY`: envio de e-mail retorna erro controlado
   (`not_configured`, 503) — página de resultado não deve mostrar erro
   fatal pro usuário, só omitir/avisar que o e-mail não foi enviado.
4. Sem `N8N_WEBHOOK_URL`: fluxo do usuário segue normal, só não há evento
   no n8n (warning no log do servidor).

## Sinais de sucesso

- `/api/diagnostico/gerar` responde `200` com `ok: true`.
- `/api/health` mostra `configured` pras integrações que deveriam estar
  ativas nesse teste.
- Nenhum erro 500 em nenhuma etapa do flufo do usuário (diagnóstico →
  resultado), mesmo com integração faltando.
- Lead aparece em `/janaina` e `/control` quando Supabase está
  configurado e o lead foi de fato salvo.

## Erros comuns

- **Resultado sempre `fonte: "mock"` mesmo com `OPENROUTER_API_KEY` setada** —
  hoje a geração real ainda não foi migrada pro client OpenRouter (só
  `/api/health` reporta config); ver [openrouter.md](../backend/openrouter.md)
  "Próximos passos".
- **`id: null` mesmo com Supabase configurado** — conferir
  `isSupabaseConfigured()` (URL + service role key) e se a tabela
  `leads`/`diagnosticos` existe com o schema esperado
  (`docs/database/supabase-v1.sql`).
- **E-mail não chega mas API retorna `ok: true`** — checar domínio
  verificado no Resend (SPF/DKIM) e pasta de spam antes de assumir bug.
- **n8n não recebe evento** — checar se o workflow está ativo (não só
  salvo) e se `N8N_WEBHOOK_URL` aponta pro ambiente certo (produção vs
  staging).
- **Lead não aparece em `/janaina`/`/control`** — essas páginas caem pro
  mock quando `listLeads()` retorna vazio; confirmar que o lead
  realmente foi persistido no Supabase antes de suspeitar de bug na
  página.

## Onde olhar logs

- **App (Next.js/Docker)**: `docker logs criv-app --tail=100` — todos os
  `console.warn`/`console.error` dos helpers (`resend.ts`, `n8n.ts`,
  `openai/*`, `supabase/*`) aparecem aqui.
- **Supabase**: dashboard do projeto → Logs (Postgres/API) pra erro de
  insert/select.
- **Resend**: dashboard Resend → Emails, pra status de entrega por
  destinatário.
- **n8n**: painel do workflow → aba de execuções, pra ver payload
  recebido e erro de execução.
- **Nginx**: `/var/log/nginx/access.log` e `error.log` no VPS, pra
  descartar problema de proxy/roteamento antes de suspeitar do app.
