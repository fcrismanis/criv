# Backend CRIV — Visão Geral

Status: **planejamento**. Nenhum backend implementado ainda. Site atual (`src/`) é 100% frontend estático/marketing (Next.js App Router). Docs aqui descrevem arquitetura alvo pra suportar Hermes (assistente), CRM, diagnóstico, agendamento, automações e notificações.

## Escopo

| Doc | Peça |
|---|---|
| [supabase.md](supabase.md) | DB, auth, storage — fundação de dados |
| [openai.md](openai.md) | LLM do Hermes (chat, classificação, resumo) |
| [resend.md](resend.md) | E-mail transacional (diagnóstico, notificações) |
| [calcom.md](calcom.md) | Agendamento de reuniões comerciais |
| [n8n.md](n8n.md) | Orquestração de automações entre sistemas |
| [whatsapp.md](whatsapp.md) | Canal de conversa Hermes com clientes/leads |

## Arquitetura macro (alvo)

```
Cliente (site/WhatsApp)
        │
        ▼
   Hermes (LLM via OpenAI)
        │
        ├──> Supabase (leads, CRM, diagnóstico, memória de conversa)
        ├──> Resend (e-mails transacionais — no-reply@, comercial@, suporte@)
        ├──> Cal.com (agendamento de reunião comercial)
        └──> n8n (orquestrador — dispara ações entre os sistemas acima)
```

n8n é a cola: recebe eventos (novo lead, mensagem WhatsApp, reunião marcada) e decide quem chama quem. Supabase é fonte única de verdade (CRM, histórico, diagnóstico). OpenAI só processa texto, não guarda estado. Resend só envia, não decide quando. Cal.com só agenda.

## Convenção de e-mails

Fonte única: `siteConfig.emails` em `src/config/site.ts`. Ver `AGENTS.md` pra mapeamento contato/comercial/suporte/financeiro/no-reply.

## Princípios

- Nenhum serviço guarda estado que devia estar em Supabase (evita split-brain).
- Todo webhook externo (Cal.com, WhatsApp, n8n) valida assinatura/token antes de processar.
- Hermes nunca escreve direto em produção sem passar por camada de validação (evita ação errada por alucinação do LLM).
- Automação (n8n) é auditável: todo fluxo crítico loga em Supabase antes/depois da ação externa.

## Roadmap geral

1. Supabase (schema CRM + diagnóstico + auth)
2. OpenAI (Hermes MVP texto, site apenas)
3. Resend (e-mails diagnóstico + confirmação agendamento)
4. Cal.com (agendar reunião comercial)
5. WhatsApp (canal Hermes fora do site)
6. n8n (orquestração cross-sistema, substituindo lógica ad-hoc)

Não implementar nada a partir destes docs sem planejamento explícito — são referência de arquitetura, não especificação de sprint.
