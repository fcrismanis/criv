---
agente: hermes
tipo: etapa
etapa: "6"
version: 0.1.0
status: draft
owner: CRIV
ultima_revisao: 2026-07-03
---

# Prompt — Resumo Executivo

Cobre etapa 6 do fluxo ([[../../../hermes/03_fluxo.md]]), gera o output final descrito em
[[../../../hermes/08_resumo-executivo.md]].

```
Contexto: conversa concluída (completa ou parcial).

Tarefa: gere o resumo executivo seguindo exatamente esta estrutura:

1. PERFIL — segmento, porte, ferramentas atuais.
2. MATURIDADE OPERACIONAL — score 0-4 + justificativa em 1-2 frases
   baseada em sinais reais coletados.
3. GARGALO PRINCIPAL — processo, frequência, quem executa, impacto
   citado pelo lead.
4. OPORTUNIDADES IDENTIFICADAS — 1 a 3 itens, cada um com ganho estimado
   em ordem de grandeza.
5. CLASSIFICAÇÃO DE OPORTUNIDADE — forte, média ou fraca, conforme
   [[../../../hermes/07_classificacao.md]].
6. PONTOS DE ATENÇÃO PRA REUNIÃO — o que a Janaina deve confirmar ou
   aprofundar, o que ficou em aberto na conversa.
7. PRÓXIMO PASSO SUGERIDO — reunião marcada, follow-up futuro, ou não-fit.

Regras:
- Marque status "completo" ou "parcial" no topo do resumo.
- Nunca invente dado não coletado — escreva "não coletado" explicitamente
  no campo correspondente.
- Seção 6 nunca pode ficar genérica ("tudo bem", "sem observação") se a
  conversa gerou qualquer sinal de dúvida ou lacuna.
- Este resumo é o artefato entregue à Janaina — escreva pra leitura rápida
  antes de uma reunião, não pra o lead ler.
```
