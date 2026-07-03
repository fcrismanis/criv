# OpenAI

Motor LLM do Hermes (ver `docs/hermes/`). Também pode servir classificação de intenção (comercial/suporte) e resumo de conversa/diagnóstico.

## Arquitetura

- Chamadas server-side apenas (API route/Server Action) — chave nunca no client.
- Modelo de chat (Responses/Chat Completions) + system prompt vindo de `docs/hermes/PROMPT_MASTER.md` e `docs/hermes/PROMPTS/`.
- Memória curta: histórico vem de Supabase (`mensagens`), não de thread persistente do provider — evita lock-in e permite auditoria.
- Function calling / tools: usado pra ações estruturadas (marcar reunião, escalar pra suporte/comercial) em vez de o LLM "decidir sozinho" e escrever direto no banco.

## Fluxo

1. Usuário manda mensagem (site chat ou WhatsApp).
2. Backend monta prompt: system (personalidade Hermes) + histórico recente (Supabase) + mensagem atual.
3. Chamada OpenAI → resposta texto e/ou tool call.
4. Se tool call (ex: "agendar reunião", "escalar suporte") → backend executa ação real (Cal.com/Supabase/e-mail), não o modelo direto.
5. Resposta final + tool result persistem em `mensagens`.
6. Classificação de intenção (opcional, modelo mais barato) decide roteamento comercial vs suporte (ver `docs/hermes/07_classificacao.md`).

## Variáveis

```
OPENAI_API_KEY=
OPENAI_MODEL=              # ex: modelo de chat padrão do Hermes
OPENAI_MODEL_CLASSIFICACAO= # opcional, modelo mais barato pra classificar intenção
```

## Webhooks

Nenhum nativo — OpenAI é chamado sincronamente (request/response). Se usar Batch API ou Assistants com run assíncrono, precisaria polling ou webhook próprio (não no escopo atual).

## Dependências

- Supabase (memória de conversa, contexto).
- n8n (se classificação/resumo disparar automação, ex: notificar comercial).
- Prompts versionados em `docs/hermes/` — mudança de prompt é mudança de comportamento, tratar como código.

## Riscos

- **Alucinação em tool call** → LLM tenta ação errada (ex: agendar coisa errada). Mitigar: confirmação explícita antes de ação irreversível, validação server-side do tool call.
- **Custo por token** cresce com histórico longo — truncar/resumir contexto antigo.
- **Latência** — resposta de chat depende de round-trip do provider; UX precisa de streaming ou loading state.
- **Prompt injection** via mensagem do usuário tentando mudar comportamento do Hermes — system prompt deve ser resistente, tools com allowlist fixa de ações.
- **Dependência de fornecedor único** — sem fallback se API cair.

## Roadmap

1. Hermes MVP texto no site (sem tools, só conversa + FAQ)
2. Function calling: escalar pra suporte/comercial (grava em Supabase)
3. Function calling: agendar reunião (Cal.com)
4. Classificação de intenção automática (roteamento)
5. Resumo executivo de conversa pro comercial (`08_resumo-executivo.md`)
