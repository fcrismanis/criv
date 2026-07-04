# Diagnóstico via OpenAI (v1)

## Objetivo

Substituir o cálculo mock do diagnóstico por um relatório gerado pelo modelo,
mantendo o mock como fallback sempre que a IA não estiver configurada ou falhar.

## Fluxo

1. Usuário completa o formulário do diagnóstico (`src/hooks/use-diagnostico.ts`).
2. Ao finalizar, o front chama `POST /api/diagnostico/gerar` com as respostas.
3. A rota:
   - valida forma e tamanho dos campos (`sanitizeAnswers`);
   - tenta gerar o resultado via OpenAI (`gerarDiagnosticoComOpenAI`);
   - se OpenAI não estiver configurado ou a resposta for inválida, usa
     `buildDiagnosticoResult` (mock determinístico existente);
   - salva `respostas` + `resultado` no Supabase (`fonte: "openai" | "mock"`)
     se `SUPABASE_SERVICE_ROLE_KEY`/`NEXT_PUBLIC_SUPABASE_URL` estiverem configurados;
   - retorna `{ ok, id, fonte, resultado }`.
4. No front:
   - se veio `id` (Supabase configurado), navega para `/diagnostico/resultado?id=...`,
     que recarrega o resultado salvo via `GET /api/diagnostico/[id]`;
   - se não há `id` mas há `resultado` (Supabase não configurado), o resultado é
     guardado no `diagnosticoStore` (localStorage) e a página de resultado o lê
     diretamente, sem recalcular;
   - se a chamada falhar completamente (rede, etc.), cai no fallback local puro:
     a página de resultado recalcula o mock a partir das respostas salvas em
     localStorage (comportamento anterior, inalterado).

## Arquivos

- `src/lib/openai/client.ts` — cliente OpenAI server-only + `isOpenAIConfigured()`.
- `src/lib/openai/diagnostico.ts` — prompt, JSON schema, chamada e validação de resposta.
- `src/app/api/diagnostico/gerar/route.ts` — endpoint público, validação de payload,
  orquestração OpenAI → Supabase → mock.

## Prompt usado

**System:**

```
Você é um consultor sênior de automação e IA da CRIV Tecnologia.
Analise as respostas de um diagnóstico de automação preenchido por um lead e gere um
relatório estruturado, realista e específico para o negócio descrito — nada genérico.
Valores de horas e economia devem ser plausíveis para o porte e volume informados.
Escreva em português do Brasil, tom consultivo e direto.
Responda apenas com o JSON no formato definido pelo schema.
```

**User:** JSON com os campos relevantes das respostas (`empresa`, `segmento`,
`tamanhoEquipe`, `ferramentas`, `volumeOperacional`, `problemasAtuais`,
`maiorGargalo`, `objetivoPrincipal`, `urgencia`). Campos de identificação/contato
(`nome`, `email`, `whatsapp`) não são enviados ao modelo.

Chamada usa `chat.completions.create` com `response_format: { type: "json_schema", strict: true }`
(Chat Completions API, modelo padrão `gpt-4o-mini` via `OPENAI_MODEL`).

## Formato JSON esperado (schema strict)

```json
{
  "resumoExecutivo": "string (2-4 frases)",
  "score": 0,
  "metrics": [{ "label": "string", "value": "string", "hint": "string" }],
  "opportunities": [
    { "title": "string", "description": "string", "impact": "Alto | Médio | Baixo" }
  ],
  "automations": [{ "title": "string", "description": "string", "timeframe": "string" }],
  "roi": { "hoursPerMonth": 0, "savingsPerMonth": 0, "paybackMonths": 1 },
  "beforeAfter": [
    { "label": "string", "before": 0, "after": 0, "unit": "string", "formatType": "horas | moeda" }
  ],
  "roadmap": [{ "phase": "string", "title": "string", "description": "string" }],
  "proximosPassos": ["string"]
}
```

Esse formato mapeia 1:1 para `DiagnosticoResult` (`src/lib/diagnostico-result.ts`),
que já é o tipo consumido pela página de resultado — nenhuma mudança de UI foi feita.

## Fallback

- `gerarDiagnosticoComOpenAI` retorna `null` em qualquer cenário de falha:
  `OPENAI_API_KEY` ausente, erro de rede/API, JSON malformado, ou payload que não
  bate com o schema esperado (`isValidPayload`). Nunca lança exceção para a rota.
- A rota sempre responde `200` com um resultado válido (`fonte: "mock"` nesses casos).
- O fallback local via `localStorage` (comportamento pré-existente) continua intacto
  caso a própria chamada à API falhe (offline, erro 5xx inesperado, etc.).

## Segurança

- `OPENAI_API_KEY` só é lida em `src/lib/openai/client.ts`, importado apenas por
  código server-side (rota de API). Nunca exposta ao bundle do cliente.
- `sanitizeAnswers` valida tipo, presença de `nome` e limita tamanho de strings
  (200 chars, 30-50 para campos curtos) e arrays (máx. 20 itens) antes de repassar
  ao OpenAI ou Supabase — evita payloads grandes/arbitrários indo para a API paga.
- Campos de contato (`email`, `whatsapp`) não são enviados ao prompt do modelo.
- Resposta do modelo é validada estruturalmente (`isValidPayload`) antes de virar
  `DiagnosticoResult` — nunca é confiada/renderizada sem checagem de forma.

## Limitações

- Sem streaming — a geração via OpenAI adiciona latência (segundos) ao fluxo de
  finalização do diagnóstico; não há indicador de progresso específico para essa etapa.
- Não há retry automático em caso de falha da OpenAI — cai direto para o mock.
- Não há rate limiting dedicado na rota `/api/diagnostico/gerar` (mesmo padrão das
  demais rotas do projeto hoje).
- n8n não foi implementado (fora do escopo desta entrega).
- Custo por chamada não é rastreado/logado.
