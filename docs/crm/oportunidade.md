# Oportunidade

Deal comercial. Ponte entre Lead e Cliente/Projeto — carrega valor, estágio, proposta.

## Campos

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| leadId | string | ref [Lead](./lead.md) |
| titulo | string | ex: "Automação WhatsApp — Loja X" |
| estagio | enum | ver [pipeline.md](./pipeline.md) |
| valorEstimado | number | BRL |
| valorFechado | number \| null | preenchido ao ganhar |
| probabilidade | number | 0-100, estimativa de fechamento |
| propostaUrl | string \| null | link doc proposta |
| motivoPerda | string \| null | obrigatório se estagio = Perdido |
| criadoEm | datetime | |
| fechadoEm | datetime \| null | |

## Regras

- Oportunidade nasce junto com Lead ou em transição pra `Diagnóstico`/`Reunião`.
- `valorFechado` só existe se estagio ∈ {`Implantação`, `Sucesso`}.
- Ganhar Oportunidade gera/atualiza [Cliente](./cliente.md) + [Projeto](./projeto.md).
- Perder exige `motivoPerda` (ver [status.md](./status.md) pra lista de motivos padrão).

## Relacionamentos

- 1 Oportunidade ← 1 [Lead](./lead.md)
- 1 Oportunidade → 1 [Projeto](./projeto.md) (quando ganha)
- 1 Oportunidade → N entradas em [historico.md](./historico.md)

## Componente mock

`OpportunityCard` — ver [../../src/components/crm/opportunity-card.tsx](../../src/components/crm/opportunity-card.tsx).
