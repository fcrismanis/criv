# Checklist final de produção — CRIV

Ordem sugerida antes de anunciar `criv.dev` como "no ar". Cada item tem o
onde-checar; nenhum aqui exige nova feature, só verificação.

## DNS

- [ ] `criv.dev` (A) aponta para `187.127.4.69`.
- [ ] `www.criv.dev` (se usado) aponta pro mesmo host ou redireciona.
- [ ] Propagação confirmada (`dig criv.dev +short` bate com o IP do VPS).

## SSL

- [ ] Certificado Let's Encrypt emitido pra `criv.dev`.
- [ ] `certbot certificates` mostra validade futura (não expirado/expirando
      em poucos dias).
- [ ] Renovação automática ativa (`systemctl status certbot.timer` ou
      cron equivalente).
- [ ] HTTP redireciona pra HTTPS no Nginx.

## Docker

- [ ] `docker ps` mostra `criv-app` rodando e saudável.
- [ ] Container escuta em `127.0.0.1:3001` (não exposto direto na internet
      — só via Nginx).
- [ ] `docker compose up -d --build` reproduz o estado atual sem erro.
- [ ] Variáveis de ambiente do container carregadas (`docker exec criv-app
      env | grep -E 'SUPABASE|RESEND|OPENROUTER|N8N|INTERNAL|CAL'` — confirmar
      presença, não vazar valor em log compartilhado).

## Nginx

- [ ] `nginx -t` sem erro de config.
- [ ] `systemctl reload nginx` aplicado após qualquer mudança de config.
- [ ] Reverse proxy `criv.dev` → `127.0.0.1:3001` funcionando.
- [ ] Headers básicos de proxy (`X-Forwarded-For`, `X-Forwarded-Proto`)
      configurados — necessário pro Proxy do Next.js (`src/proxy.ts`)
      resolver `secure` de cookie corretamente atrás do proxy.

## Env vars

Conferir presença (não o valor) de cada uma, via `/api/health` +
inspeção do `.env`/secret manager usado no deploy:

- [ ] `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `COMMERCIAL_EMAIL`
- [ ] `NEXT_PUBLIC_CAL_LINK`
- [ ] `AI_PROVIDER`, `OPENROUTER_API_KEY`, `OPENROUTER_MODEL`, `OPENROUTER_BASE_URL`
- [ ] `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`
- [ ] `INTERNAL_ACCESS_TOKEN`
- [ ] Nenhuma env de exemplo (`.env.example`) foi copiada com valor vazio
      pra produção sem querer.

## Supabase

- [ ] Projeto Supabase ativo, não pausado.
- [ ] Tabelas `leads`, `diagnosticos`, `agendamentos`, `email_events`
      existentes (ver `docs/database/supabase-v1.sql`).
- [ ] Service role key é a de produção, não a de um projeto de teste.
- [ ] `/api/health` retorna `"supabase": "configured"`.

## Resend

- [ ] Domínio de envio (`criv.dev`) verificado no Resend (SPF/DKIM).
- [ ] `RESEND_FROM_EMAIL` usa domínio verificado.
- [ ] `/api/health` retorna `"resend": "configured"`.
- [ ] Envio de teste chega na caixa de entrada (não cai em spam).

## Cal.com

- [ ] `NEXT_PUBLIC_CAL_LINK` aponta pro evento/usuário certo.
- [ ] `/agendar` carrega o embed sem erro de console.
- [ ] `/api/health` retorna `"calcom": "configured"`.

## OpenRouter

- [ ] `OPENROUTER_API_KEY` válida e com crédito/limite disponível (se/quando IA real for ativada).
- [ ] `/api/health` retorna `"openrouter": "configured"` e `"ai_provider": "openrouter"`.
- [ ] Enquanto OpenRouter não estiver configurado, diagnóstico segue no fallback mock — comportamento esperado, não é falha.

## n8n

- [ ] `N8N_WEBHOOK_URL` aponta pro workflow de produção (não staging).
- [ ] Workflow n8n ativo (não em modo "inactive"/draft).
- [ ] `/api/health` retorna `"n8n": "configured"`.
- [ ] Evento de teste (`diagnostico.concluido`) aparece na execução do
      n8n.

## Internal auth

- [ ] `INTERNAL_ACCESS_TOKEN` definido com valor forte (não vazio, não
      previsível).
- [ ] `/crm`, `/janaina`, `/control` mostram tela "Acesso interno" sem
      token/cookie.
- [ ] `?token=<valor>` concede acesso, grava cookie, limpa a URL.
- [ ] Token de produção é diferente do usado em desenvolvimento/teste.
- [ ] Ver [docs/internal-auth/README.md](../internal-auth/README.md).

## Health check

- [ ] `GET https://criv.dev/api/health` responde `200`.
- [ ] Body não expõe API key, token ou URL sensível — só
      `configured`/`not_configured`.
- [ ] Todas as integrações usadas em produção aparecem `configured`.
- [ ] Ver [docs/production/health-check.md](health-check.md).

## Backup

- [ ] Backup do banco Supabase configurado (backup automático do próprio
      Supabase, ou export manual periódico).
- [ ] `.env`/secrets de produção salvos em local seguro fora do VPS
      (gestor de segredos, cofre, ou ao menos cópia criptografada) — se o
      VPS for perdido, as chaves não somem junto.
- [ ] Código-fonte com histórico git íntegro e com remote (não só local
      no VPS).

## Rollback

- [ ] Imagem Docker anterior (ou commit anterior) identificável pra
      rebuild rápido (`git log`, tag ou imagem taggeada).
- [ ] Processo de rollback testado ao menos uma vez: `git checkout
      <commit-anterior>` (ou `docker compose up -d --build` numa tag
      anterior) restaura o app funcional.
- [ ] Rollback não depende de migração de banco irreversível já aplicada
      — checar se há migração pendente antes de subir versão nova.

## Teste ponta a ponta

- [ ] Rodar o fluxo completo descrito em
      [docs/production/e2e-diagnostico.md](e2e-diagnostico.md) contra o
      ambiente de produção real.
- [ ] Rodar o mesmo fluxo com pelo menos uma integração deliberadamente
      "desligada" (env removida) pra confirmar que o fallback mock não
      quebra a página.
