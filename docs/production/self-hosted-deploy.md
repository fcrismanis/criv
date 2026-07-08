# Deploy self-hosted atual — CRIV em produção

Estado real do deploy em `criv.dev`, hoje. Para setup do zero/alternativas
(nginx dockerizado, certbot standalone), ver
[docs/deploy-self-hosted.md](../deploy-self-hosted.md) — este documento
descreve o que está de fato rodando.

## Infraestrutura

- **VPS**: Hostinger, Ubuntu 24.04.
- **IP**: `187.127.4.69`.
- **Domínio**: `criv.dev` (+ `www.criv.dev` redirecionando pro apex).
- **DNS**: registro `A` de `criv.dev` apontando pra `187.127.4.69`.

## App (Docker)

- Build via [`Dockerfile`](../../Dockerfile) — multi-stage (`deps` →
  `builder` → `runner`), Node 22 slim, `npm run build` + `npm run start`.
- Container: `criv-app` (definido em
  [`docker-compose.yml`](../../docker-compose.yml)).
- Publicado só em `127.0.0.1:3001` (porta 3000 interna do container
  mapeada pra 3001 no host) — **não exposto direto na internet**, só via
  Nginx.
- `NODE_ENV=production` fixado no compose; demais env vars (Supabase,
  Resend, OpenAI, n8n, Cal.com, `INTERNAL_ACCESS_TOKEN`) vêm do ambiente
  do host/arquivo `.env` carregado pelo compose — nunca commitadas.

## Nginx (nativo no host, não dockerizado)

O serviço `nginx` do `docker-compose.yml` tem `profiles: ["standalone-nginx"]`
e **não sobe por padrão** — neste servidor o Nginx já é nativo
(`/etc/nginx`), não roda em container.

Config ativa: [`nginx/criv.dev.host.conf`](../../nginx/criv.dev.host.conf),
copiada pra `/etc/nginx/sites-available/criv.dev` no host e habilitada via
`sites-enabled`. Faz reverse proxy de `criv.dev`/`www.criv.dev` (porta 80,
depois 443) pra `http://127.0.0.1:3001`, com headers padrão de proxy
(`X-Forwarded-For`, `X-Forwarded-Proto`, `Upgrade`/`Connection` pra
suportar HMR/websocket se necessário).

## HTTPS

Certificado Let's Encrypt emitido via `certbot --nginx -d criv.dev -d
www.criv.dev` — o certbot reescreve `criv.dev.host.conf` automaticamente
adicionando os blocos `listen 443 ssl` e o redirect HTTP→HTTPS. Renovação
via `certbot renew` (timer/cron do certbot, padrão do pacote Ubuntu).

## Comandos úteis

```bash
# Ver se o container está de pé
docker ps

# Logs do app (últimas 100 linhas)
docker logs criv-app --tail=100

# Rebuild + restart após novo código
docker compose up -d --build

# Validar config do Nginx antes de recarregar
nginx -t

# Aplicar mudança de config sem downtime
systemctl reload nginx

# Conferir validade/expiração dos certificados
certbot certificates
```

## Fluxo de atualização (deploy de novo código)

```bash
git pull
set -a; source .env.production; set +a   # exporta NEXT_PUBLIC_* pro build-arg do compose
docker compose up -d --build             # rebuild só reinicia o serviço app
```

**Importante — `NEXT_PUBLIC_*` (Cal.com, Supabase):** Next.js inline essas
vars no bundle em build time. `env_file: .env.production` no compose só
afeta o container em runtime, não o estágio de build da imagem. Por isso
`docker compose build`/`up --build` precisa da var já exportada no shell
(`source .env.production`) — sem isso `NEXT_PUBLIC_CAL_LINK` vai vazia pro
build e `/agendar` cai no placeholder mesmo com a env certa no `.env`.
Trocou o valor de uma `NEXT_PUBLIC_*`? Sempre rebuild, `restart` sozinho
não pega.

Nginx não precisa reload a menos que `nginx/criv.dev.host.conf` (ou a
cópia em `/etc/nginx/sites-available/criv.dev`) mude — nesse caso, `nginx
-t` antes e `systemctl reload nginx` depois.

## Verificação pós-deploy

- `docker ps` → `criv-app` com status `Up`.
- `curl -I https://criv.dev` → `200`.
- `curl https://criv.dev/api/health` → `200`, integrações esperadas
  `configured` (ver [health-check.md](health-check.md)).
- `docker logs criv-app --tail=50` sem erro recorrente.

## Limitações

- Deploy é manual (`git pull` + `docker compose up -d --build`) — sem
  CI/CD automatizado.
- Sem zero-downtime deploy — rebuild reinicia o container `criv-app`,
  breve indisponibilidade durante o restart.
- Nginx nativo do host não versionado automaticamente — mudanças em
  `/etc/nginx/sites-available/criv.dev` (inclusive as do certbot) devem
  ser replicadas manualmente pro arquivo versionado em
  `nginx/criv.dev.host.conf` quando relevante.
- Sem orquestração multi-réplica/load balancer — single instance do app.
