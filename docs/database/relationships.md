# Relationships — FKs e Ciclo de Vida

## Mapa de FKs

| Entidade | FK | Aponta pra | Cardinalidade |
|---|---|---|---|
| Lead | diagnosticoId | Diagnóstico | 1:1 (opcional) |
| Diagnóstico | leadId | Lead | N:1 (opcional, pode ser anônimo) |
| Diagnóstico | automacoesRecomendadas[] | Automação | N:N |
| Oportunidade | leadId | Lead | N:1 |
| Proposta | oportunidadeId | Oportunidade | N:1 |
| Projeto | clienteId | Cliente | N:1 |
| Projeto | oportunidadeId | Oportunidade | 1:1 |
| Cliente | leadOrigemId | Lead | 1:1 |
| Reunião | entidadeId + entidadeTipo | Lead \| Oportunidade \| Cliente | N:1 polimórfico |
| Tarefa | entidadeId + entidadeTipo | Lead \| Oportunidade \| Cliente \| Projeto | N:1 polimórfico |
| Histórico | entidadeId + entidadeTipo | Lead \| Oportunidade \| Cliente \| Projeto \| Reunião \| Proposta \| Diagnóstico | N:1 polimórfico |
| Prompt | agenteId | Agente | N:1 |
| Agente | promptMasterId | Prompt | 1:1 |
| Toolkit | automacoesRelacionadas[] | Automação | N:N |

## Ciclo de vida cross-entidade

```
1. Visitante responde Diagnóstico (leadId = null se anônimo)
   → Diagnóstico completo calcula scoreFinal + resumoHermes
   → gera/atualiza Lead (diagnosticoId preenchido, score cacheado)

2. Lead avança pipeline (ver ../crm/pipeline.md)
   Lead → Diagnóstico → Resumo Hermes → Reunião → Proposta → Implantação → Sucesso
                                            │           │
                                     cria Reunião   cria Proposta(s)
                                     (tipo: descoberta)  (versao 1, 2...)

3. Oportunidade recebe Proposta aceita
   → Oportunidade.valorFechado preenchido
   → Oportunidade → Cliente (se novo) + Projeto (1:1)

4. Projeto em execução
   → Reunião (tipo: kickoff-projeto, depois sucesso)
   → Tarefas de entrega
   → Projeto concluído → Cliente permanece ativo, Oportunidade → Sucesso

5. Toda transição relevante (mudança estágio, reunião realizada,
   proposta enviada/aceita, diagnóstico completo) gera entrada em Histórico.

6. Agente (Hermes) atua nos passos 1, 2 (resumo) e pode disparar em 3/4
   (lembrete, follow-up). Toda ação de Agente também gera Histórico
   com autor = agente.

7. Diagnóstico recomenda Automações (catálogo) → aparecem na Proposta
   como itens de escopo e no relatório pro cliente
   (ver ../toolkits/modelo-relatorio.md).
```

## Regras de integridade (conceituais, sem constraint declarada)

- Nenhuma entidade comercial é deletada fisicamente — status terminal (`perdido`, `churn`, `cancelado`, `recusada`, `expirada`) preserva histórico.
- `entidadeTipo` em Reunião/Tarefa/Histórico é obrigatório junto com `entidadeId` — nunca um sem outro (par polimórfico).
- Proposta não existe sem Oportunidade (`oportunidadeId` obrigatório, sem versão N+1 se N não existe).
- Projeto só nasce quando Oportunidade atinge estágio `Implantação` (ver [../crm/oportunidade.md](../crm/oportunidade.md) regra).
- Cliente só nasce junto com o primeiro Projeto/Oportunidade ganha — nunca criado solto.
- Agente.promptMasterId deve resolver pra Prompt com `etapa` cobrindo todo o fluxo (ver [../hermes/03_fluxo.md](../hermes/03_fluxo.md)); Prompts modulares (`agenteId` mesmo) cobrem etapas específicas.
- Toolkit/Automação publicados (`publicado: true`) são os únicos elegíveis pra `automacoesRecomendadas` do Diagnóstico e `automacoesRelacionadas` do Toolkit.

## Consultas típicas esperadas (guia de índice futuro, não spec formal)

- Todas entradas de Histórico de um Lead (join polimórfico por `entidadeId`).
- Pipeline: contagem/valor por estágio de Oportunidade (dashboard, ver [../crm/dashboard.md](../crm/dashboard.md)).
- Diagnósticos completos sem Lead vinculado ainda (funil de conversão anônimo → lead).
- Propostas por status `em-negociacao` com prazo de resposta vencendo.
- Reuniões `agendada` nas próximas 48h (lembrete automático via Agente).
