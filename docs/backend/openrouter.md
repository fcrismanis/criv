# OpenRouter — provider oficial de IA

## Status atual

`AI_PROVIDER=openrouter` é o provider público/oficial da CRIV. OpenAI
**não** é usado por enquanto — código legado em `src/lib/openai/*`
continua existindo mas fora de uso em produção (ver
[openai-diagnostico-v1.md](openai-diagnostico-v1.md)).

## Env vars

```
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=
OPENROUTER_MODEL=z-ai/glm-5.2
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
```

Sem `OPENROUTER_API_KEY`, `/api/health` retorna
`"openrouter": "not_configured"` e o diagnóstico cai no fallback mock
(comportamento inalterado — mock não depende de nenhum provider).

## `/api/health`

Campo `openrouter` substitui o antigo `openai` na lista pública de
integrações. Novo campo `ai_provider` sempre reporta `"openrouter"`
(fixo, não é booleano de config — é o provider oficial escolhido).

```json
{
  "integrations": {
    "supabase": "configured",
    "resend": "not_configured",
    "openrouter": "configured",
    "n8n": "not_configured",
    "calcom": "configured"
  },
  "ai_provider": "openrouter"
}
```

Nunca expõe `OPENROUTER_API_KEY` — só booleano derivado, mesmo padrão
dos demais `is*Configured()`.

## Helper

`src/lib/openrouter/client.ts`:

- `isOpenRouterConfigured()` — presença de `OPENROUTER_API_KEY`.
- `OPENROUTER_MODEL` — default `z-ai/glm-5.2`.
- `OPENROUTER_BASE_URL` — default `https://openrouter.ai/api/v1`.

Por ora só suporta o `/api/health` (config pública). A troca da
geração real do diagnóstico (`gerarDiagnosticoComOpenAI` →
equivalente OpenRouter, API compatível formato OpenAI) é trabalho
futuro, fora deste escopo — hoje o código de geração ainda chama
OpenAI internamente, mas nenhuma key de produção é configurada pra
ele (não usado).

## Fallback

Igual ao fluxo anterior: sem key configurada (OpenRouter ou legado
OpenAI), diagnóstico usa `buildDiagnosticoResult()` mock,
`fonte: "mock"`. Nenhuma quebra de UI ou de fluxo.

## Próximos passos

1. Migrar `gerarDiagnosticoComOpenAI` pra client OpenRouter
   (`baseURL: OPENROUTER_BASE_URL`, mesmo SDK `openai` funciona por
   compatibilidade de API).
2. Atualizar `fonte` do diagnóstico de `"openai"` pra `"openrouter"`.
3. Remover código legado de `src/lib/openai/*` quando migração
   confirmada em produção.
