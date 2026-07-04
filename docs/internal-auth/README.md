# Acesso interno (auth gate simples)

Gate leve pra rotas internas — não é sistema de login (sem usuários, sem
senha, sem banco). Um token único, compartilhado pela equipe.

## Rotas protegidas

- `/crm` e tudo abaixo (`/crm/*`)
- `/janaina`
- `/control`

Definidas no `matcher` de [`src/proxy.ts`](../../src/proxy.ts) (Proxy —
sucessor do `middleware.ts` no Next.js 16).

## Env

```
INTERNAL_ACCESS_TOKEN=
```

Um valor único, qualquer string forte. Sem rotação/expiração automática —
trocar o valor no ambiente invalida o token antigo (e os cookies já
emitidos, que passam a ser vistos como inválidos).

## Como acessar

1. Abrir `https://.../crm?token=<INTERNAL_ACCESS_TOKEN>` (ou `/janaina`,
   `/control`).
2. Proxy valida o token, grava cookie httpOnly e redireciona pra mesma
   rota sem o `token` na URL.
3. Nas visitas seguintes, o cookie já basta — não precisa repetir o token
   na URL.

Sem token na URL e sem cookie válido, a rota mostra uma tela genérica
"Acesso interno" com campo de token (sem expor nome do sistema, rotas ou
qualquer detalhe do CRM). Preencher o token e enviar repete o fluxo do
passo 2.

## Comportamento do cookie

- Nome: `criv_internal_access`.
- Valor: hash SHA-256 do `INTERNAL_ACCESS_TOKEN` — nunca o token em texto
  puro.
- Atributos: `httpOnly`, `sameSite=lax`, `path=/`, `secure` em produção
  (`NODE_ENV=production`), validade de 7 dias.
- Comparação de token e de cookie usa `timingSafeEqual` (Node `crypto`),
  evitando timing attack.

## Fallback se `INTERNAL_ACCESS_TOKEN` não existir

Sem a env definida, não existe valor válido pra comparar — todas as
rotas internas ficam permanentemente na tela "Acesso interno", mesmo com
qualquer token enviado. Não há bypass "aberto por padrão": ambiente sem a
env configurada é ambiente com as rotas internas bloqueadas.

## Limitações

- Token único compartilhado — não identifica quem acessou, não dá pra
  revogar acesso de uma pessoa só sem trocar o token pra todo mundo.
- Sem usuários, sem papéis, sem auditoria de quem fez o quê.
- Cookie não é revogável individualmente antes de expirar (só trocando o
  `INTERNAL_ACCESS_TOKEN`, o que derruba todo mundo).
- Página `/internal-access` (usada via rewrite) é uma rota real do app —
  acessível diretamente, mas só mostra o formulário genérico, sem
  vazar nada sensível.
- Proteção só nas rotas listadas no `matcher` — novas rotas internas
  precisam ser adicionadas manualmente em `src/proxy.ts`.

## Próximos passos (fora do escopo desta v1)

- Múltiplos tokens/usuários nomeados.
- Expiração/rotação automática de token.
- Log de acesso (quem, quando).
