# Deploy self-hosted (Docker + Nginx)

Deploy alternativo ao Vercel, servidor próprio. Vercel continua deploy padrão — este setup não altera código, rotas ou backend, roda em paralelo.

## Arquivos

- `Dockerfile` — build Next.js (`npm run build` + `npm run start`), expõe porta 3000.
- `.dockerignore`
- `docker-compose.yml` — serviços `app` (Next.js) + `nginx` (reverse proxy).
- `nginx/criv.dev.conf` — proxy pra `app:3000`, redirect www→apex, HTTPS.

## DNS (necessário antes do SSL)

```
A     @     <IP do servidor>
CNAME www   criv.dev
```

## Subir pela primeira vez

```bash
docker compose build
docker compose up -d
```

App fica atrás do nginx em `http://criv.dev` (porta 80). HTTPS só após emitir certificado (próxima seção).

## SSL (Let's Encrypt / Certbot)

1. Confirma DNS já propagado (`dig criv.dev`).
2. Sobe stack com bloco HTTP do `nginx/criv.dev.conf` ativo (default já vem assim).
3. Roda certbot (container standalone, usa volume compartilhado):

```bash
docker run -it --rm \
  -v $(pwd)/nginx/certbot/conf:/etc/letsencrypt \
  -v $(pwd)/nginx/certbot/www:/var/www/certbot \
  certbot/certbot certonly --webroot -w /var/www/certbot \
  -d criv.dev -d www.criv.dev
```

Ou, se preferir plugin nginx direto no host (fora do container):

```bash
certbot --nginx -d criv.dev -d www.criv.dev
```

4. Descomenta os blocos `server { listen 443 ... }` em `nginx/criv.dev.conf`.
5. Reinicia nginx:

```bash
docker compose restart nginx
```

6. Renovação automática — cron/systemd timer no host rodando `certbot renew` + `docker compose restart nginx`, ou container certbot dedicado com loop de renovação (fora de escopo deste setup mínimo).

## Comandos do dia a dia

```bash
docker compose build      # rebuild imagem app após mudança de código
docker compose up -d      # sobe/atualiza containers em background
docker compose logs -f    # acompanha logs (app + nginx)
docker compose restart    # reinicia containers (ex: após trocar nginx conf)
docker compose down       # derruba stack
```

## Atualizar após novo commit

```bash
git pull
docker compose build app
docker compose up -d
```

Nginx não precisa rebuild a menos que `nginx/criv.dev.conf` mude.

## Limitações

- Sem output `standalone` no `next.config.ts` (não alterado por escopo) — imagem final carrega `node_modules` completo, maior que build standalone.
- Renovação SSL automática não configurada (manual ou cron externo).
- Sem healthcheck/orquestração multi-réplica — single instance por serviço.
- Não cobre backend/API separado — fora de escopo desta tarefa.
- Zero-downtime deploy não implementado (`docker compose up -d` reinicia o container `app`).

## Lint / Build (verificado localmente)

```bash
npm run lint
npm run build
```

Verificado local: `npm run lint` sem erros/warnings. `npm run build` compila com sucesso, todas rotas geradas (static/PPR/dynamic conforme esperado).
