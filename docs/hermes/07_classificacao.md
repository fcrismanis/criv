# 07 — Classificação de Empresas / Maturidade

## Eixos de classificação

### 1. Porte
- Micro: até 9 funcionários
- Pequena: 10–49
- Média: 50–249
- (Grande fora do ICP CRIV, mas Hermes não recusa conversa)

### 2. Segmento
Herda categorias já usadas no diagnóstico existente
([src/components/diagnostico](../../src/components/diagnostico)) e no blog
([src/config/blog.ts](../../src/config/blog.ts)) — evitar taxonomia paralela.

### 3. Maturidade operacional (score 0–4)

| Nível | Nome | Sinal |
|---|---|---|
| 0 | Caótico | Sem processo documentado, tudo na cabeça de 1 pessoa |
| 1 | Reativo | Processo existe mas só planilha solta, sem padrão entre pessoas |
| 2 | Estruturado | Ferramenta (CRM/ERP) em uso, mas processos manuais em torno dela |
| 3 | Otimizado | Ferramenta + processo definido, automação pontual já existe |
| 4 | Orientado a dado | Automação ampla, decisão orientada a métrica, gargalo é otimização fina |

Hermes infere nível cruzando respostas de qualificação + descoberta
([[03_fluxo.md]]) — nunca pergunta "qual seu nível de maturidade" direto.

## Critério de oportunidade

Empresa é "oportunidade forte" quando:
- Maturidade 0–2 (folga grande pra automação básica)
- Processo citado é recorrente (diário/semanal, não anual)
- Existe dor mencionada espontaneamente (atraso, erro, retrabalho)
- Porte pequena/média (ICP CRIV)

Empresa é "oportunidade fraca" quando:
- Maturidade 4 (já otimizado, ganho marginal)
- Processo é raro/pontual
- Sem dor real, só curiosidade sobre IA

## Uso no resumo executivo

Score e classificação viram cabeçalho do resumo, ver [[08_resumo-executivo.md]].
