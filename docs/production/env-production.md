# Env vars de produção — CRIV (VPS)

Como o container `criv-app` carrega env vars reais em produção. Sem isso,
`/api/health` mostra tudo `not_configured` mesmo com integrações prontas.

## Causa raiz (corrigida)

`docker-compose.yml` não tinha `env_file` — só `NODE_ENV=production` hardcoded.
Container subia sem nenhuma das outras vars, mesmo com `.env.production`
presente no host. Corrigido: serviço `app` agora carrega
`env_file: [.env.production]`.

## Criar `.env.production` na VPS

Arquivo **nunca commitado** (coberto por `.env*` no `.gitignore`). Criar
direto no host, na raiz do projeto (mesmo diretório do `docker-compose.yml`):

```bash
nano .env.production
```

Conteúdo — mesmas chaves de `.env.example`, com valores reais:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
RESEND_FROM_EMAIL=no-reply@criv.dev
COMMERCIAL_EMAIL=comercial@criv.dev
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=
OPENROUTER_MODEL=z-ai/glm-5.2
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
N8N_WEBHOOK_URL=
N8N_WEBHOOK_SECRET=
NEXT_PUBLIC_CAL_LINK=
INTERNAL_ACCESS_TOKEN=
```

Permissão restrita (só root/deploy user lê):

```bash
chmod 600 .env.production
```

## Onde pegar cada valor

| Var | Onde pegar |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API → anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API → service_role key (secreta) |
| `RESEND_API_KEY` | Resend → API Keys |
| `RESEND_FROM_EMAIL` | `no-reply@criv.dev` — domínio já verificado no Resend |
| `COMMERCIAL_EMAIL` | `comercial@criv.dev` — fixo, ver `siteConfig.emails` |
| `OPENROUTER_API_KEY` | OpenRouter → Keys |
| `OPENROUTER_MODEL` | `z-ai/glm-5.2` — fixo, sem necessidade de alterar |
| `OPENROUTER_BASE_URL` | `https://openrouter.ai/api/v1` — fixo |
| `N8N_WEBHOOK_URL` | Painel n8n → workflow de produção → nó Webhook → URL |
| `N8N_WEBHOOK_SECRET` | Definido junto com o webhook no n8n (não gerado pelo app) |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com → link do evento/usuário (ex: `usuario/30min`) |
| `INTERNAL_ACCESS_TOKEN` | Gerar string forte própria (ex: `openssl rand -hex 32`) — não vem de serviço externo |

## Rebuild com env carregada

```bash
docker compose up -d --build
```

## Logs

```bash
docker logs criv-app --tail=100
```

## Validar

```bash
curl https://criv.dev/api/health
```

Esperado: integrações configuradas aparecem `"configured"`. Resposta nunca
expõe valor de chave/token — só o booleano derivado (ver
[health-check.md](health-check.md)).

## Alerta

- **Nunca** commitar `.env.production` (nem `.env.local`, nem qualquer
  `.env` com valor real) — `.gitignore` já bloqueia `.env*`, mas confirmar
  antes de qualquer `git add -A`.
- **Nunca** colar valor de secret em log, PR, chat ou issue.
- Trocar `INTERNAL_ACCESS_TOKEN` de produção invalida todos os cookies
  ativos das rotas internas (ver
  [docs/internal-auth/README.md](../internal-auth/README.md)).
