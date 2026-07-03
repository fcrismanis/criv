<!--
Template pra prompt de agente. Copiar pra docs/prompts/<agente>/system.md
(ou docs/prompts/<agente>/etapas/<etapa>.md pra prompt modular) e preencher.
Remover comentários HTML ao finalizar.
-->
---
agente: <nome-do-agente>
tipo: system | etapa | few-shot
etapa: <opcional — nome/número da etapa do fluxo, se prompt modular>
version: 0.1.0
status: draft | ativo | deprecated
owner: <quem mantém>
ultima_revisao: <YYYY-MM-DD>
-->

# Prompt — <nome>

## Objetivo
<o que esse prompt faz o agente fazer, em 1-3 frases>

## Contexto de uso
<quando esse prompt é injetado/ativado — estágio de conversa, trigger, canal>

## Prompt

```
<texto do prompt em si>
```

## Variáveis / placeholders
<liste {{variavel}} usados no texto acima e de onde vêm>

## Regras não-negociáveis
<constraints que não podem ser relaxados por otimização de tom — ex: nunca fechar venda, sempre citar e-mail X>

## Exemplos (few-shot, opcional)
<input/output esperado, se aplicável>

## Changelog
<entrada nova a cada mudança relevante — ver formato em CHANGELOG.md do agente>
