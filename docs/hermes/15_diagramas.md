# 15 — Diagramas

Diagramas Mermaid do fluxo, decisão de score, e escalada. Fonte de verdade
textual continua [[03_fluxo]] / [[06_regras]] — isto é visualização.

## Fluxo geral da conversa

```mermaid
flowchart TD
    A[Abertura / identificação] --> B[Qualificação básica: segmento, porte, ferramentas]
    B --> C{Lead quer continuar?}
    C -- não --> Z1[Encerra sem fricção — PB-06]
    C -- sim --> D[Descoberta: processo concreto, frequência, dor]
    D --> E{Processo concreto coletado?}
    E -- não --> D2[Repergunta fechada — PB-01]
    D2 --> D
    E -- sim --> F[Inferir maturidade 0-4]
    F --> G[Calcular score operacional]
    G --> H[Classificar oportunidade forte/média/fraca]
    H --> I[Gerar resumo executivo]
    I --> J[Sugerir roadmap ao lead]
    J --> K[Definir próximo passo]
    K --> L[Fim]
```

## Decisão de score / prioridade

```mermaid
flowchart LR
    S[Score 0-100 calculado] --> Q{Faixa}
    Q -- 70-100 --> P1[Prioridade alta\ncontato 24h]
    Q -- 40-69 --> P2[Prioridade média\nfila normal]
    Q -- 0-39 --> P3[Prioridade baixa\nnutrição/blog]
```

## Escalada fora de escopo

```mermaid
flowchart TD
    X[Mensagem do lead/cliente] --> D1{Dentro do escopo Hermes?}
    D1 -- comercial fechado/contrato --> R1[comercial@criv.dev]
    D1 -- suporte produto já entregue --> R2[suporte@criv.dev]
    D1 -- cobrança/nota fiscal --> R3[financeiro@criv.dev]
    D1 -- urgência/reclamação grave --> R4[Escalada humana imediata]
    D1 -- operação/processo/automação --> H1[Hermes segue conversa]
```

## Matriz de classificação (maturidade x score)

```mermaid
quadrantChart
    title Oportunidade por maturidade e score
    x-axis Baixa maturidade --> Alta maturidade
    y-axis Score baixo --> Score alto
    quadrant-1 Oportunidade forte
    quadrant-2 Reavaliar (score alto, já maduro)
    quadrant-3 Nutrição
    quadrant-4 Fora de ICP provável
```
