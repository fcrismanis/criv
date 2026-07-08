-- CRIV — schema inicial Supabase (v1)
-- Rodar no SQL Editor do projeto Supabase, ou via `supabase db push` com este arquivo em supabase/migrations/.
-- Convenção: tudo em snake_case, uuid pk via gen_random_uuid(), timestamptz em UTC.

create extension if not exists pgcrypto;

-- ============================================================
-- leads: toda pessoa/empresa que passou pelo diagnóstico, chat
-- Hermes ou formulário. Uma linha por e-mail (upsert por email).
-- ============================================================
create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  nome text,
  empresa text,
  email text not null,
  whatsapp text,
  segmento text,
  origem text default 'diagnostico', -- diagnostico | hermes | contato | manual
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (email)
);

create index if not exists leads_email_idx on leads (email);

-- ============================================================
-- diagnosticos: cada execução do diagnóstico de automação.
-- `respostas` = respostas brutas do formulário (DiagnosticoAnswers).
-- `resultado` = resultado calculado (mock hoje, IA no futuro) —
-- persistir o resultado gerado, não só as respostas, para a página
-- de resultado poder recarregar por id sem recalcular.
-- ============================================================
create table if not exists diagnosticos (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads (id) on delete set null,
  respostas jsonb not null,
  resultado jsonb,
  score int,
  fonte text default 'mock', -- mock | openai
  status text not null default 'novo', -- novo | contatado | qualificado | convertido | descartado
  created_at timestamptz not null default now()
);

create index if not exists diagnosticos_lead_id_idx on diagnosticos (lead_id);
create index if not exists diagnosticos_status_idx on diagnosticos (status);

-- ============================================================
-- email_events: log de e-mails disparados via Resend (diagnóstico,
-- confirmações, etc). Guarda o id do provider para rastreio.
-- ============================================================
create table if not exists email_events (
  id uuid primary key default gen_random_uuid(),
  diagnostico_id uuid references diagnosticos (id) on delete set null,
  lead_id uuid references leads (id) on delete set null,
  tipo text not null, -- diagnostico_enviado | confirmacao | notificacao
  destinatario text not null,
  provider_id text, -- id retornado pelo Resend
  status text not null default 'enviado', -- enviado | falhou
  erro text,
  created_at timestamptz not null default now()
);

create index if not exists email_events_diagnostico_id_idx on email_events (diagnostico_id);

-- ============================================================
-- agendamentos: reuniões marcadas via Cal.com (por enquanto sem
-- webhook do Cal.com — criado manualmente/por integração futura).
-- ============================================================
create table if not exists agendamentos (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references leads (id) on delete set null,
  diagnostico_id uuid references diagnosticos (id) on delete set null,
  provider text not null default 'cal.com',
  status text not null default 'agendado', -- agendado | cancelado | concluido | no-show
  agendado_para timestamptz,
  metadata jsonb,
  created_at timestamptz not null default now()
);

create index if not exists agendamentos_lead_id_idx on agendamentos (lead_id);

-- ============================================================
-- RLS: habilitado nas 4 tabelas (sem policies — deny-all pra
-- anon/authenticated). Todo acesso da app passa pela service role
-- key em rotas server-side (src/app/api/**), que bypassa RLS
-- sempre — nenhuma policy necessária pro fluxo atual. Não expor
-- SUPABASE_SERVICE_ROLE_KEY no client. Se no futuro o client
-- (anon key) precisar acessar essas tabelas direto, escrever
-- policies explícitas antes.
-- ============================================================
alter table leads enable row level security;
alter table diagnosticos enable row level security;
alter table email_events enable row level security;
alter table agendamentos enable row level security;
