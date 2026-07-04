# Janaina Workspace

Rota: `/janaina` (`src/app/janaina/page.tsx`)

## Objetivo

Área operacional pra Janaina avaliar leads e diagnósticos rápido, sem abrir CRM inteiro. Foco: o que olhar hoje, em que ordem, qual ação tomar.

## Fluxo de trabalho

1. Abre `/janaina`.
2. Olha **Fila de Leads** ordenada por prioridade (alta → média → baixa).
3. Checa **Diagnósticos Novos** (últimas 48h) — não deixa esfriar.
4. Executa **Próxima ação recomendada** de cada card.
5. Confirma **Reuniões Próximas**.
6. Fecha **Follow-ups Pendentes** (propostas e agendamentos em aberto).
7. Usa links rápidos pra ir direto ao CRM, Diagnóstico, Agendar ou enviar proposta (mailto `comercial@criv.dev`).

## Status comercial

Vem de `diagnosticos.status` (Supabase) — mesmo campo usado no CRM. Sem diagnóstico associado, lead aparece como `novo`.

## Prioridade

Reusa `calcularPrioridade()` de `src/lib/supabase/crm-repo.ts` — mesma lógica do CRM (score + urgência declarada), não é campo próprio nem duplicado.

## Próxima ação recomendada

Regra simples em `proximaAcaoPara()` dentro da página:

- status `novo`/`pendente` + prioridade alta → ligar hoje
- status `novo`/`pendente` + prioridade média → contatar em até 2 dias
- status `novo`/`pendente` + prioridade baixa → enviar material por e-mail
- status `agendado` → confirmar reunião
- status `proposta` → follow-up da proposta
- outro → revisar histórico

Regra fixa, sem IA nem ajuste manual nesta v1.

## Rotina diária sugerida

1. Manhã: revisar diagnósticos novos + fila alta prioridade.
2. Meio-dia: confirmar reuniões do dia seguinte.
3. Fim de tarde: rodar follow-ups pendentes (proposta parada, agendamento sem confirmação).

## Como usar com Hermes

Hermes ainda não escreve nesta tela. Quando Hermes gerar resumo de qualificação (ver CRM → Histórico), Janaina usa esse resumo como contexto extra antes de decidir a ação — mas a fila e prioridade aqui vêm direto do Supabase, não do Hermes.

## Como usar com n8n

Sem integração direta ainda. Fluxo futuro previsto: n8n dispara ação (WhatsApp, e-mail) a partir do status/próxima-ação exibido aqui, via webhook lendo o mesmo dado do Supabase. Ver `docs/backend/n8n-bridge.md` e `docs/backend/n8n-workflow-diagnostico.md` pra arquitetura de bridge existente.

## Limitações (v1)

- Sem autenticação — rota pública, qualquer um com link acessa.
- Sem edição — não dá pra mudar status, prioridade ou registrar ação aqui.
- Sem paginação — lista tudo que vier do Supabase (leads/diagnósticos/agendamentos), sem limite de exibição além do `limit` padrão de 50 nas queries.
- "Diagnóstico novo" é heurística de 48h desde `created_at`, não flag persistida.
- Sem Supabase configurado, mostra dados mock fixos (mesmo padrão do `/crm`).
- Não altera CRM existente nem design system — reusa Card/Badge do design system atual.
