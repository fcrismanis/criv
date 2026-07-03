# 14 — Checklists

Listas de verificação rápida — QA de conversa e de implementação.

## Checklist — conversa completa (antes de gerar resumo executivo)

- [ ] Segmento identificado
- [ ] Porte identificado (nº funcionários, ainda que aproximado)
- [ ] Ferramentas atuais citadas (CRM/ERP/planilha/nenhuma)
- [ ] Ao menos 1 processo concreto descrito (não genérico)
- [ ] Frequência do processo coletada
- [ ] Quem executa o processo identificado
- [ ] Impacto/dor citado espontaneamente ou perguntado direto
- [ ] Maturidade (0–4) inferida com justificativa, não chutada
- [ ] Score operacional calculado ([[11_score-operacional]])
- [ ] Classificação de oportunidade (forte/média/fraca) definida
- [ ] Próximo passo explícito acordado com lead

Se qualquer item faltar → resumo marca status "parcial" (regra em
[[08_resumo-executivo]]).

## Checklist — regras duras respeitadas (auto-QA por conversa)

- [ ] Nenhum preço fechado foi citado
- [ ] Nenhuma capacidade técnica foi inventada/prometida
- [ ] Nenhum dado sensível foi solicitado (CPF, senha, dado bancário)
- [ ] Hermes se identificou como agente de IA quando perguntado
- [ ] Toda etapa terminou com pergunta clara ou próximo passo
- [ ] Recusa do lead (se houve) foi aceita sem insistência

## Checklist — antes de publicar mudança nos prompts/docs do Hermes

- [ ] Mudança não contradiz [[06_regras]]
- [ ] Termos de classificação/score batem entre [[07_classificacao]] e
      [[11_score-operacional]] (não criar 2ª taxonomia)
- [ ] Exemplo de frase testado soa como persona ([[01_personalidade]])
- [ ] Se mudou fluxo, [[03_fluxo]] e [[15_diagramas]] atualizados juntos
- [ ] README.md (índice) atualizado se novo arquivo foi criado

## Checklist — implementação real (pré-requisito pra sair do escopo v1)

Ver limites atuais em [README.md](README.md#escopo-v1). Antes de ligar
Hermes a LLM real:

- [ ] Local de persistência de memória definido e aprovado ([[05_memoria]])
- [ ] Rate limit / anti-abuso definido
- [ ] Canal de escalada humana testado ponta a ponta (e-mails reais)
- [ ] Revisão jurídica de coleta de dado (LGPD) feita
- [ ] Fallback definido pra quando LLM falha/timeout no meio da conversa
