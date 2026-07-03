# Implantação

Fase entre Proposta ganha e Cliente ativo em Sucesso. Execução do [Projeto](./projeto.md).

## Etapas mock

1. **Kickoff** — reunião inicial (ver [reunioes.md](./reunioes.md), tipo `kickoff-implantacao`).
2. **Configuração** — setup técnico (fora de escopo backend aqui, só rastreio de status).
3. **Validação com cliente** — cliente testa/aprova entregável.
4. **Go-live** — entregável ativo em produção pro cliente.
5. **Handoff pra Sucesso** — Projeto `concluido`, Cliente/Oportunidade avança pra `Sucesso`.

## Campos adicionais (sobre Projeto)

| Campo | Tipo | Notas |
|---|---|---|
| etapaAtual | enum | `kickoff`, `configuracao`, `validacao`, `go-live`, `concluido` |
| bloqueios | string[] | notas de impedimento, se houver |
| satisfacaoCliente | number \| null | 1-5, coletado pós go-live |

## Regras

- Implantação some com estágio `Implantação` do [pipeline.md](./pipeline.md) — 1:1 com [Projeto](./projeto.md) ativo.
- Cada troca de `etapaAtual` gera entrada em [historico.md](./historico.md).
- Bloqueio registrado gera [Tarefa](./tarefas.md) automática pro responsável técnico.
- Tempo médio de implantação é KPI — ver [kpis.md](./kpis.md).

## Relacionamentos

- 1 Implantação ↔ 1 [Projeto](./projeto.md) (mesma entidade, esta doc só detalha etapas).
- Handoff final → [customer-success.md](./customer-success.md).
