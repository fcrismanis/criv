# ROADMAP_IMPLEMENTACAO.md

Base: [STATUS.md](STATUS.md). Ordem por dependência técnica + valor comercial, não só data.

## 30 dias — fundação real

Objetivo: sair de "tudo mock" pra "primeira ponta real" sem quebrar o que já funciona.

- E-mail transacional real (Resend): contato, agendar, diagnóstico → dispara pra endereço certo por contexto (`siteConfig.emails` já mapeado, só falta o envio).
- Persistir diagnóstico: trocar state client-only (`diagnostico-store.ts`) por gravação real (DB simples ou serviço tipo Supabase/Airtable) — resolve risco de perda de lead.
- Definir se `/crm`, `/hermes`, `/automacoes`, `/agendar` entram na nav/footer ou ficam propositalmente escondidas — decisão de produto, não técnica. Se ficarem públicas, adicionar copy deixando claro que é preview/demo.
- Auditoria de conteúdo: sincronizar `docs/toolkits/*.md` com `src/content/toolkits/*.mdx` (hoje mantidos manualmente, sem processo).

## 90 dias — CRM funcional mínimo

Objetivo: `/crm` deixa de ser mock visual e vira ferramenta real de uso interno.

- Modelar schema real a partir de `docs/crm/*.md` (lead, oportunidade, cliente, projeto, tarefas) — resolver dessincronia com types ad-hoc do componente (`LeadMock`, `StageMock`).
- CRUD básico (criar lead, mover estágio, registrar atividade) ligado a DB real.
- Ligar diagnóstico → CRM: hoje são dois mundos separados; diagnóstico devia gerar lead automaticamente no pipeline.
- Analytics básico (page views, conversão diagnóstico → contato) — hoje zero instrumentação.

## 6 meses — Hermes real (v2)

Objetivo: sair de "só prompt pronto" pra agente funcional, usando toda base já documentada em `docs/hermes/`.

- Integrar LLM real usando `PROMPT_MASTER.md` + `PROMPTS/*.md` já escritos.
- Ligar Hermes ao fluxo de diagnóstico (`components/diagnostico/`) substituindo o chat fake atual por conversa real com o agente.
- Memória real do Hermes conforme `05_memoria.md` (hoje só desenho conceitual).
- Resumo executivo automático pra comercial (`08_resumo-executivo.md`) alimentando CRM direto.
- Agendamento real em `/agendar` (calendário integrado), fechando o funil Diagnóstico → Hermes → CRM → Reunião ponta a ponta.

## 1 ano — CRIV OS como sistema vivo

Objetivo: `docs/criv-os/` deixa de ser esqueleto de pastas e vira operação real da empresa.

- Popular categorias hoje só com `.gitkeep` (`01_empresa`, `02_marketing`, `03_vendas`, `04_diagnosticos`, `05_projetos`, `06_agentes-ia`, `07_knowledge`, `08_toolkits`, `09_operacao`, `10_financeiro`, `11_pessoas`, `12_laboratorio`).
- Templates já prontos (`_templates/`) viram processo ativo: toda entrega/decisão/projeto usa o template real, não só existe.
- Automações do catálogo (`/automacoes`) saem de "página institucional" pra automações rodando de fato (ligadas a CRM/Hermes).
- Portfolio (`/portfolio`) alimentado por dados reais de projeto do CRIV OS, não conteúdo estático.
- Revisão de segurança completa quando integrações reais (LLM, DB, email, agenda) estiverem todas ativas — hoje risco é baixo só porque nada real está exposto ainda.

## Notas gerais

- Nenhuma etapa exige reescrever arquitetura Next.js atual — tudo aditivo sobre estrutura de `src/app` já existente.
- Prioridade sugerida entre etapas do mesmo horizonte: o que reduz risco de perda de lead (persistência, e-mail) vem antes do que é só "mais features" (CRM completo, Hermes v2).
