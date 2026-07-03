# 11 — Score Operacional

Score numérico único (0–100) que resume maturidade + oportunidade em métrica
comparável entre leads. Complementa [[07_classificacao]] (que é categórico) —
score é o que ordena fila de prioridade pra Janaina quando tem lead demais
pra atender junto.

## Fórmula

```
Score = (40 - Maturidade*10) + Frequência + Dor + FitPorte
```

| Componente | Peso máx | Regra |
|---|---|---|
| Gap de maturidade | 40 pts | `(4 - nível maturidade) * 10` — quanto mais caótico, mais pontos (mais espaço pra CRIV ajudar) |
| Frequência do processo | 25 pts | Diário=25, Semanal=18, Quinzenal=10, Mensal=5, Raro=0 |
| Dor espontânea | 25 pts | Citou 2+ sinais concretos (atraso/erro/retrabalho/custo)=25, 1 sinal=12, só curiosidade=0 |
| Fit de porte (ICP) | 10 pts | Micro/Pequena=10, Média=6, Grande=2 |

Score final = soma dos 4 componentes, teto 100.

## Faixas

| Faixa | Rótulo | Ação |
|---|---|---|
| 70–100 | Prioridade alta | Janaina contata em até 24h |
| 40–69 | Prioridade média | Entra em fila normal de contato |
| 0–39 | Prioridade baixa | Nutrição (conteúdo/blog), sem contato ativo imediato |

## Onde calcular

Hermes calcula score na etapa 5 do fluxo ([[03_fluxo]]), logo após
qualificação + descoberta completas. Score entra no resumo executivo
([[08_resumo-executivo]]) como campo extra no bloco 2 (MATURIDADE
OPERACIONAL) — não substitui a classificação forte/média/fraca, os dois
convivem.

## Regra dura

Score é sempre calculado a partir de sinal coletado na conversa — nunca
estimado/chutado. Se qualificação ficou parcial, score marca `(parcial)` ao
lado do número e Hermes não trata como definitivo.
