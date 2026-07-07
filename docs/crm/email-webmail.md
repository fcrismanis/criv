# Webmail — acesso rápido (Fase 1)

## Decisão

Usar Hostinger Webmail direto, sem IMAP no CRM ainda. Fabio/Janaina precisam abrir e-mail comercial rápido — link direto resolve sem custo/risco de integração.

## O que foi feito

Link "Webmail" abrindo `https://mail.hostinger.com/` em nova aba (`target="_blank"`, `rel="noopener noreferrer"`), adicionado em:

- `/crm` — nav tabs (`src/app/crm/layout.tsx`)
- `/janaina` — botões de ação (`src/app/janaina/page.tsx`)
- `/control` — Links rápidos (`src/app/control/page.tsx`)

Sem env var, sem Supabase, sem auth, sem mudança de design system. Login feito manualmente no Hostinger (usuário/senha do e-mail comercial).

## Limitações desta fase

- Nenhuma leitura/envio de e-mail dentro do CRM.
- Sem notificação de e-mail novo no CRM.
- Login webmail é manual, sessão não compartilhada com CRIV.

## Fase futura: IMAP

Ler/enviar e-mail direto no CRM via IMAP (ex.: `imapflow`, `node-imap`) contra `imap.hostinger.com`.

**Riscos:**
- Credenciais IMAP = acesso total à caixa — exige cofre de segredos (env var/secret manager), nunca hardcode.
- Sync/polling IMAP pode gerar custo de infra e rate limit do provedor.
- Parsing de e-mail (anexos, HTML, threads) é trabalho não-trivial.
- Depende de decisão de onde persistir (Supabase?) e como? relacionar e-mail ↔ lead.

## Próximos passos

1. Validar se webmail direto já resolve necessidade real (Fabio/Janaina).
2. Se sim, avaliar IMAP só quando volume de e-mail justificar automação.
3. Se avançar IMAP: definir armazenamento de credenciais, schema Supabase, e ligação lead ↔ thread de e-mail.
