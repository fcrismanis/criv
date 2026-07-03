# 08 — Resumo Executivo

Output principal do Hermes. Entregue a Janaina antes/durante reunião
comercial. Objetivo: Janaina abre reunião já sabendo onde apertar, sem
precisar redescobrir do zero.

## Formato

```
RESUMO EXECUTIVO — HERMES
Lead: [nome/empresa]
Data conversa: [data]
Status: [completo | parcial]

1. PERFIL
   Segmento: [x]
   Porte: [x]
   Ferramentas atuais: [x]

2. MATURIDADE OPERACIONAL
   Score: [0-4] — [nome do nível]
   Justificativa: [1-2 frases, baseado em sinais coletados]

3. GARGALO PRINCIPAL
   Processo: [descrição]
   Frequência: [diário/semanal/etc]
   Quem executa: [pessoa/área]
   Impacto atual: [tempo perdido, erro, retrabalho — citado pelo lead]

4. OPORTUNIDADES IDENTIFICADAS
   [1-3 itens, cada um: o que, ganho estimado em ordem de grandeza]

5. CLASSIFICAÇÃO DE OPORTUNIDADE
   [forte | média | fraca] — ver critério em 07_classificacao.md

6. PONTOS DE ATENÇÃO PRA REUNIÃO
   [o que Janaina deve confirmar/aprofundar, o que ficou em aberto]

7. PRÓXIMO PASSO SUGERIDO
   [reunião marcada / lead pediu tempo / lead não-fit]
```

## Regras de preenchimento

- Nunca inventa dado não coletado — campo fica "não coletado" explícito
- Status "parcial" sempre que lead não completou qualificação básica
- Seção 6 é a mais importante pro comercial — não pode ficar genérica
  ("tudo bem", "sem observação") se conversa gerou qualquer sinal de dúvida

## Onde entra no fluxo

Gerado na etapa 6 ([[03_fluxo.md]]), a partir do prompt
[PROMPTS/resumo.md](PROMPTS/resumo.md).
