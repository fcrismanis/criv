# 10 — Futuro (v2+)

Visão de evolução do Hermes além de v1 (documentação/arquitetura). Nada
aqui está agendado ou comprometido — é direção, não plano.

## V2 — Implementação funcional

- Conectar prompt master a modelo real (LLM), orquestrado por máquina de
  estado simples seguindo etapas de [[03_fluxo.md]]
- Persistência real de memória de sessão ([[05_memoria.md]])
- Resumo executivo gerado automaticamente e enviado por e-mail
  (`no-reply@criv.dev`) pra Janaina + registrado em CRM

## V3 — Memória entre sessões

- Lead recorrente é reconhecido, Hermes não repergunta o que já sabe
- Histórico de conversas vira base de padrão por segmento (quais gargalos
  se repetem em quais tipos de empresa)

## V4 — Escalada inteligente

- Hermes reconhece quando conversa deveria ir direto pra humano (sinal de
  urgência, deal grande, pergunta fora de escopo repetida) e aciona
  handoff pra Janaina/suporte automaticamente, não só sugere e-mail

## V5 — Hermes pós-venda

- Extensão do papel pra clientes já ativos: acompanhar adoção da
  automação entregue, identificar quando expandir escopo (upsell natural,
  não empurrado)

## Fora de escopo permanente

- Hermes nunca assina contrato ou processa pagamento — sempre humano
- Hermes nunca substitui completamente reunião comercial — prepara, não troca
