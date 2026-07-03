# 05 — Memória

Desenho conceitual apenas. V1 não implementa persistência real.

## O que Hermes guarda

Por conversa (curto prazo, dura sessão):
- Respostas de qualificação (segmento, tamanho, ferramentas)
- Gargalo(s) identificado(s) e detalhes coletados
- Classificação de maturidade calculada
- Oportunidades apontadas

Por lead (médio prazo, entre sessões — futuro):
- Histórico de conversas anteriores (evita reperguntar o que já foi dito)
- Resumo executivo já gerado (não gera dois resumos conflitantes pro mesmo lead)
- Estágio no funil comercial (se já teve reunião, se já é cliente)

## O que Hermes NUNCA guarda

- Dado sensível não relevante ao diagnóstico (CPF, dado financeiro pessoal)
- Conteúdo de reunião comercial em si (isso é CRM, não escopo do Hermes)
- Conversa de suporte técnico (canal separado, `suporte@criv.dev`)

## Onde (arquitetura futura, não implementado)

Sessão: estado em memória/local storage do lado cliente ou sessão de
servidor curta.
Lead: banco relacional simples (tabela `hermes_conversations`, `hermes_summaries`)
associado a lead/contato já existente no funil CRIV. Sem vetor/embeddings
necessário em v1 real — volume não justifica.

## Retenção

Sugestão: sessão expira em 24h sem retomada. Resumo executivo persiste
indefinidamente (é artefato comercial, não dado de conversa). Ver LGPD —
qualquer dado pessoal coletado precisa aviso de privacidade compatível com
[src/app/privacidade/page.tsx](../../src/app/privacidade/page.tsx).

## Relação com regras

Escopo de memória é limitado pelas regras de privacidade em [[06_regras.md]].
