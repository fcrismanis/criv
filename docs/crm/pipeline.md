# Pipeline

Funil comercial CRIV. Um Lead percorre estágios até virar Cliente ativo (Sucesso) ou sair (Perdido).

## Estágios

1. **Lead** — captado (form site, diagnóstico, indicação, outbound).
2. **Diagnóstico** — respondeu diagnóstico gratuito, score gerado.
3. **Resumo Hermes** — IA (Hermes) gera resumo/qualificação a partir do diagnóstico + interações.
4. **Reunião** — reunião comercial agendada/realizada (`/agendar`).
5. **Proposta** — proposta enviada (escopo, preço, prazo).
6. **Implantação** — contrato fechado, projeto em execução.
7. **Sucesso** — projeto entregue, cliente ativo/recorrente.

Estágio paralelo, não sequencial estrito: **Perdido** — pode ocorrer a partir de qualquer estágio.

## Transições

```
Lead → Diagnóstico → Resumo Hermes → Reunião → Proposta → Implantação → Sucesso
  ↓         ↓              ↓            ↓          ↓            ↓
                         Perdido (qualquer estágio)
```

- Transição pra frente: ação manual (comercial) ou automática (ex: diagnóstico completo → Resumo Hermes).
- Transição pra Perdido: motivo obrigatório (ver [status.md](./status.md)).
- Sem transição pra trás automática — reabertura é ação manual registrada em [historico.md](./historico.md).

## Responsável por estágio

| Estágio | Dono | Doc relacionado |
|---|---|---|
| Lead | Comercial | [lead.md](./lead.md) |
| Diagnóstico | Sistema (auto) | [lead.md](./lead.md) |
| Resumo Hermes | Hermes (IA) | [historico.md](./historico.md) |
| Reunião | Comercial | [tarefas.md](./tarefas.md) |
| Proposta | Comercial | [oportunidade.md](./oportunidade.md) |
| Implantação | Projetos | [projeto.md](./projeto.md) |
| Sucesso | Sucesso/CS | [cliente.md](./cliente.md) |

## Métricas do pipeline

Ver [dashboard.md](./dashboard.md): taxa de conversão por estágio, tempo médio por estágio, valor total em Oportunidade por estágio.
