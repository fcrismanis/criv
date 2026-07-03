# CRM Operacional CRIV

Arquitetura do CRM interno CRIV. Doc only, sem impl. Sem banco, sem backend.

## Objetivo

Rastrear lead → cliente pelo funil CRIV: Lead → Diagnóstico → Reunião → Proposta → Implantação → Sucesso. Fonte única de verdade pra time comercial + suporte.

## Escopo desta fase

- Definir entidades, estados, fluxos (docs/crm/*.md).
- Página institucional mock em `/crm` (`src/app/crm/page.tsx`).
- Componentes visuais mock (`src/components/crm/`).
- Zero persistência real. Zero Supabase. Zero API routes.

## Docs

- [pipeline.md](./pipeline.md) — estágios do funil, transições.
- [lead.md](./lead.md) — entidade Lead.
- [cliente.md](./cliente.md) — entidade Cliente.
- [projeto.md](./projeto.md) — entidade Projeto.
- [oportunidade.md](./oportunidade.md) — entidade Oportunidade (deal).
- [dashboard.md](./dashboard.md) — métricas e visão geral.
- [historico.md](./historico.md) — timeline de atividades por entidade.
- [tarefas.md](./tarefas.md) — tarefas/follow-ups do time.
- [status.md](./status.md) — estados possíveis por entidade.
- [kpis.md](./kpis.md) — metas comerciais e de sucesso por período.
- [agenda.md](./agenda.md) — view de compromissos futuros (reuniões + tarefas).
- [reunioes.md](./reunioes.md) — entidade Reunião (descoberta, proposta, kickoff, check-in).
- [implantacao.md](./implantacao.md) — etapas da fase Implantação (sobre Projeto).
- [sucesso.md](./sucesso.md) — critérios e regras do estágio Sucesso.
- [customer-success.md](./customer-success.md) — health score, risco de churn, upsell.
- [metricas.md](./metricas.md) — fórmulas de cálculo por trás do dashboard e KPIs.

## Relação com o restante do site

- Diagnóstico (`/diagnostico`) alimenta Lead com score inicial.
- Hermes (`/hermes`) gera Resumo Hermes anexado ao Lead/Oportunidade.
- E-mails seguem `siteConfig.emails` (comercial@ para vendas, suporte@ para atendimento).

## Próxima fase (fora de escopo aqui)

- Modelagem de banco (Supabase/Postgres).
- API routes + autenticação de equipe.
- Integração real com Hermes (IA) e envio de e-mail (Resend).
