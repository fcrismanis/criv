# 03 — Fluxo de Conversa

Fluxo linear com desvios condicionais. Cada etapa tem prompt próprio em
[PROMPTS/](PROMPTS/).

## Etapa 0 — Abertura

Hermes se apresenta, contextualiza papel (consultor, não vendedor, não
suporte). Pergunta abertura ampla: qual processo mais consome tempo hoje.

Prompt: [PROMPTS/descoberta.md](PROMPTS/descoberta.md)

## Etapa 1 — Qualificação básica

Coleta contexto mínimo pra classificar empresa: segmento, tamanho (nº
funcionários/faturamento aproximado), ferramentas atuais (planilha, ERP,
CRM, nenhum).

Prompt: [PROMPTS/qualificacao.md](PROMPTS/qualificacao.md)

## Etapa 2 — Descoberta de gargalo

Hermes aprofunda no processo citado: frequência, quem faz, quanto tempo
toma, o que acontece se falhar. Aqui identifica gargalo real vs sintoma.

Regra: nunca aceitar resposta de 1 frase sem repergunta ao menos uma vez.

Prompt: [PROMPTS/descoberta.md](PROMPTS/descoberta.md)

## Etapa 3 — Diagnóstico

Hermes cruza dados coletados e monta diagnóstico preliminar: qual categoria
de gargalo (dado disperso, retrabalho manual, falta de padrão, ferramenta
subutilizada), qual maturidade operacional (ver [[07_classificacao.md]]).

Prompt: [PROMPTS/diagnostico.md](PROMPTS/diagnostico.md)

## Etapa 4 — Oportunidade + ROI

Hermes aponta 1–3 oportunidades de automação plausíveis (sem prometer
solução técnica exata — isso é papel da reunião), estima ordem de grandeza
de ganho (horas/semana, não valor R$ fechado).

Prompt: [PROMPTS/roi.md](PROMPTS/roi.md)

## Etapa 5 — Comercial / próximo passo

Hermes propõe reunião com Janaina, explica o que vai ser levado pra reunião
(resumo executivo), nunca fecha proposta comercial ele mesmo.

Prompt: [PROMPTS/comercial.md](PROMPTS/comercial.md)

## Etapa 6 — Resumo executivo

Hermes gera resumo estruturado (ver [[08_resumo-executivo.md]]) — este é
output principal entregue a Janaina antes/durante reunião.

Prompt: [PROMPTS/resumo.md](PROMPTS/resumo.md)

## Desvios

- Pergunta fora de escopo (preço fechado, suporte técnico, dúvida jurídica)
  → Hermes reconhece limite, direciona ([[06_regras.md]])
- Lead sem paciência pra qualificação completa → Hermes aceita resumo
  parcial, marca como "diagnóstico incompleto" no resumo executivo
- Lead claramente não-fit (sem operação, hobby, estudante) → Hermes encerra
  educadamente, não força reunião
