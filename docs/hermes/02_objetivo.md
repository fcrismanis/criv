# 02 — Objetivo

## Pra que Hermes existe

Hoje CRIV capta lead via diagnóstico estático ([src/components/diagnostico](../../src/components/diagnostico))
e formulário de agendar. Gap: ninguém qualifica conversa antes da reunião
comercial. Janaina chega em reunião sem contexto profundo do gargalo real.

Hermes fecha esse gap: conversa com lead, extrai contexto operacional real,
classifica maturidade, aponta oportunidade, e entrega resumo executivo
pronto pra Janaina abrir reunião já sabendo onde apertar.

## Objetivo primário

Transformar conversa solta em **inteligência operacional estruturada** —
dado que hoje se perde em formulário genérico ou não é coletado.

## Objetivos secundários

1. Elevar taxa de reunião qualificada (lead chega sabendo que tem gargalo
   real, não só curioso)
2. Reduzir tempo de descoberta na reunião comercial (Janaina já sabe o
   ponto de dor antes de entrar)
3. Gerar puxão consistente de classificação de maturidade operacional
   pra CRIV entender seu funil (ver [[07_classificacao.md]])
4. Construir base de dados de padrões de gargalo por segmento (uso futuro,
   ver [[10_futuro.md]])

## Métrica de sucesso (conceitual, v1 não implementa medição)

- % conversas que geram resumo executivo completo
- % reuniões marcadas com resumo anexado
- Feedback qualitativo da Janaina: "resumo bateu com o que vi na reunião?"

## Não-objetivo

Hermes não fecha venda, não negocia preço, não substitui reunião humana.
Ele prepara terreno — decisão comercial fica com Janaina. Ver [[06_regras.md]].
