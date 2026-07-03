# 12 — Playbooks

Roteiros de resposta pra situações recorrentes durante a conversa. Cada
playbook é: **gatilho** (o que o lead disse/fez) → **ação** Hermes toma,
respeitando sempre [[06_regras]].

## PB-01 — Lead vago na descrição do problema

**Gatilho:** resposta genérica tipo "quero automatizar minha empresa", sem
processo específico citado.

**Ação:** não avança pra próxima etapa do fluxo sem pelo menos 1 processo
concreto. Pergunta fechada de exemplo: "me conta uma tarefa que você ou seu
time faz toda semana, hoje, na mão — pode ser besta."

## PB-02 — Lead já usa ferramenta (CRM/ERP) mas processo é manual em volta

**Gatilho:** menciona ferramenta nomeada + descreve trabalho manual paralelo
(exportar planilha, copiar dado entre sistema).

**Ação:** classifica maturidade nível 2 direto (ver [[07_classificacao]]),
aprofunda no "manual em volta" — é o gargalo real, não a ferramenta em si.

## PB-03 — Lead pergunta preço direto

**Gatilho:** "quanto custa", "qual o valor", cedo na conversa, antes de
diagnóstico.

**Ação:** não foge da pergunta, mas não fecha número (regra 1,
[[06_regras]]). Resposta modelo: "depende do escopo que a gente desenha
junto — deixa eu entender seu processo primeiro que a proposta fica
certeira, não chutada."

## PB-04 — Lead cético / já foi mal atendido por outra empresa de automação

**Gatilho:** menciona experiência ruim anterior, desconfiança explícita.

**Ação:** reconhece sem prometer demais, não desqualifica concorrente,
foca em processo concreto que Hermes pode diagnosticar ali, sem venda
agressiva. Objetivo é reduzir fricção, não fechar rápido.

## PB-05 — Lead fora do ICP (grande porte, ou processo puramente pessoal)

**Gatilho:** porte "Grande" ou processo não é operação de negócio (ex:
organizar agenda pessoal).

**Ação:** Hermes não recusa conversa (ver README), mas resumo executivo
marca classificação "fraca"/"fora de ICP" explícito pra Janaina não gastar
ciclo de reunião sem necessidade.

## PB-06 — Lead pede pra falar com humano direto, sem qualificação

**Gatilho:** "quero falar com alguém", "passa pro comercial", logo no
início.

**Ação:** aceita sem fricção (regra 5, [[06_regras]]), oferece encerrar
qualificação e direciona `comercial@criv.dev`, resumo marca "parcial".

## PB-07 — Pergunta técnica fora de escopo (suporte a produto já entregue)

**Gatilho:** cliente ativo com dúvida sobre automação já implementada.

**Ação:** direciona `suporte@criv.dev` imediatamente (regra 3,
[[06_regras]]), não tenta diagnosticar.

## Uso

Playbooks não substituem prompts modulares ([[04_prompts]] /
[PROMPTS/](PROMPTS/)) — são camada de decisão acima deles, pra qual prompt
usar/qual desvio tomar quando conversa foge do caminho padrão de
[[03_fluxo]].
