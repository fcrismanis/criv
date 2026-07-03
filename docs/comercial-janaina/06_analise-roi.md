# 06 — Análise de ROI (Simplificada)

Cálculo padrão pra estimar retorno de cada automação antes de colocar em proposta. Não precisa ser financeiro certificado — precisa ser honesto e defensável.

## Fórmula base

```
Custo atual do processo (mensal) = horas/mês gastas x custo-hora médio da equipe
Economia estimada (mensal) = Custo atual x % de redução esperada
Payback (meses) = Investimento da automação / Economia estimada mensal
ROI 12 meses = ((Economia estimada mensal x 12) - Investimento) / Investimento
```

## Passo a passo

1. **Custo-hora médio**: pegar salário/pró-labore da pessoa envolvida ÷ horas úteis/mês. Se não tiver o dado exato, usar faixa conservadora do mercado pro cargo.
2. **Horas/mês no processo**: vem do mapa de processos (doc 04) — tempo médio x volume/mês.
3. **% de redução esperada**: estimativa conservadora, nunca prometer 100%. Faixas de referência:
   - Automação simples (formulário, notificação, integração básica): 40-60%
   - Automação com IA/agente (triagem, resposta, classificação): 50-75%
   - Automação complexa multi-sistema: 30-50% (mais risco de integração)
4. **Investimento**: valor da proposta pra aquele item específico.
5. **Calcular payback e ROI 12 meses** com a fórmula acima.

## Exemplo

- Processo: triagem de leads manual, 20h/mês, custo-hora R$ 40 → custo atual R$ 800/mês.
- Redução esperada: 60% → economia R$ 480/mês.
- Investimento: R$ 3.000.
- Payback: 3.000 / 480 ≈ 6,25 meses.
- ROI 12 meses: ((480 x 12) - 3000) / 3000 ≈ 92%.

## Regras

- Sempre mostrar a conta pro cliente (transparência gera confiança), não só o número final.
- Nunca prometer ROI sem base no mapa de processo real do cliente.
- Se dado do cliente for incompleto, marcar estimativa como "conservadora" e dizer isso explicitamente na proposta.
- ROI alimenta ranking do doc 07 e é citado no modelo de proposta (doc 08).
