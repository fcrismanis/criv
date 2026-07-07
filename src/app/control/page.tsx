import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { isOpenRouterConfigured } from "@/lib/openrouter/client";
import { isN8nConfigured } from "@/lib/n8n";
import { resendClient } from "@/lib/resend";
import {
  calcularPrioridade,
  listAgendamentos,
  listDiagnosticos,
  listEmailEvents,
  listLeads,
} from "@/lib/supabase/crm-repo";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export const metadata: Metadata = {
  title: "Control Center | CRIV",
  description: "Visão executiva da operação CRIV: KPIs, saúde do sistema, pipeline e atividade recente.",
};

type Kpis = {
  leadsRecebidos: number;
  diagnosticosConcluidos: number;
  scoreMedia: number;
  leadsAltaPrioridade: number;
  agendamentos: number;
  emailsEnviados: number;
};

type PipelineStage = "novo" | "qualificado" | "reuniao" | "proposta" | "ganho" | "perdido";

const PIPELINE_LABEL: Record<PipelineStage, string> = {
  novo: "Novo",
  qualificado: "Qualificado",
  reuniao: "Reunião",
  proposta: "Proposta",
  ganho: "Ganho",
  perdido: "Perdido",
};

const PIPELINE_ORDER: PipelineStage[] = [
  "novo",
  "qualificado",
  "reuniao",
  "proposta",
  "ganho",
  "perdido",
];

type AtividadeItem = {
  id: string;
  tipo: "lead" | "diagnostico" | "email" | "agendamento";
  descricao: string;
  data: string;
};

type ControlData = {
  usingMock: boolean;
  kpis: Kpis;
  pipeline: Record<PipelineStage, number>;
  atividades: AtividadeItem[];
};

const mockKpis: Kpis = {
  leadsRecebidos: 47,
  diagnosticosConcluidos: 31,
  scoreMedia: 72,
  leadsAltaPrioridade: 9,
  agendamentos: 6,
  emailsEnviados: 58,
};

const mockPipeline: Record<PipelineStage, number> = {
  novo: 12,
  qualificado: 15,
  reuniao: 8,
  proposta: 6,
  ganho: 4,
  perdido: 2,
};

const mockAtividades: AtividadeItem[] = [
  { id: "mock-1", tipo: "lead", descricao: "Novo lead: Juliana Prado — Prado Contabilidade", data: "hoje" },
  { id: "mock-2", tipo: "diagnostico", descricao: "Diagnóstico concluído — score 82", data: "hoje" },
  { id: "mock-3", tipo: "email", descricao: "E-mail de resultado enviado a rafael@clinicavitalis.com", data: "ontem" },
  { id: "mock-4", tipo: "agendamento", descricao: "Agendamento confirmado — Loja Boa Vista", data: "2 dias" },
];

function formatData(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR");
}

/** Sem status comercial persistido ainda, mapeia status/prioridade do diagnóstico pra um estágio de pipeline. */
function inferirEstagio(status: string | undefined, prioridade: "alta" | "media" | "baixa" | undefined): PipelineStage {
  if (status === "ganho" || status === "fechado") return "ganho";
  if (status === "perdido") return "perdido";
  if (status === "proposta") return "proposta";
  if (status === "agendado" || status === "reuniao") return "reuniao";
  if (prioridade === "alta" || prioridade === "media") return "qualificado";
  return "novo";
}

async function buildControlData(): Promise<ControlData> {
  if (!isSupabaseConfigured()) {
    return { usingMock: true, kpis: mockKpis, pipeline: mockPipeline, atividades: mockAtividades };
  }

  const [leadRows, diagnosticoRows, agendamentoRows, emailEventRows] = await Promise.all([
    listLeads(),
    listDiagnosticos(),
    listAgendamentos(),
    listEmailEvents(),
  ]);

  if (leadRows.length === 0) {
    return { usingMock: true, kpis: mockKpis, pipeline: mockPipeline, atividades: mockAtividades };
  }

  const diagnosticosConcluidos = diagnosticoRows.filter((d) => d.score != null);
  const scoresValidos = diagnosticosConcluidos
    .map((d) => d.score)
    .filter((score): score is number => typeof score === "number");
  const scoreMedia =
    scoresValidos.length > 0
      ? Math.round(scoresValidos.reduce((sum, score) => sum + score, 0) / scoresValidos.length)
      : 0;

  const leadsById = new Map(leadRows.map((lead) => [lead.id, lead]));
  const diagnosticoPorLead = new Map(
    diagnosticoRows.map((d) => [d.lead_id, d] as const)
  );

  const pipeline: Record<PipelineStage, number> = {
    novo: 0,
    qualificado: 0,
    reuniao: 0,
    proposta: 0,
    ganho: 0,
    perdido: 0,
  };

  let leadsAltaPrioridade = 0;

  for (const lead of leadRows) {
    const diagnostico = diagnosticoPorLead.get(lead.id);
    const urgencia = (diagnostico?.respostas as DiagnosticoAnswers | undefined)?.urgencia;
    const prioridade = diagnostico ? calcularPrioridade(diagnostico.score, urgencia) : undefined;
    if (prioridade === "alta") leadsAltaPrioridade += 1;
    const estagio = inferirEstagio(diagnostico?.status, prioridade);
    pipeline[estagio] += 1;
  }

  const kpis: Kpis = {
    leadsRecebidos: leadRows.length,
    diagnosticosConcluidos: diagnosticosConcluidos.length,
    scoreMedia,
    leadsAltaPrioridade,
    agendamentos: agendamentoRows.length,
    emailsEnviados: emailEventRows.filter((e) => e.status === "enviado" || e.status === "sent").length,
  };

  type Feed = { id: string; tipo: AtividadeItem["tipo"]; descricao: string; createdAt: string };

  const feed: Feed[] = [
    ...leadRows.map((lead) => ({
      id: `lead-${lead.id}`,
      tipo: "lead" as const,
      descricao: `Novo lead: ${lead.nome ?? "—"} — ${lead.empresa ?? "—"}`,
      createdAt: lead.created_at,
    })),
    ...diagnosticoRows.map((d) => ({
      id: `diag-${d.id}`,
      tipo: "diagnostico" as const,
      descricao: `Diagnóstico concluído — ${leadsById.get(d.lead_id ?? "")?.empresa ?? "lead"} (score ${d.score ?? "—"})`,
      createdAt: d.created_at,
    })),
    ...agendamentoRows.map((a) => ({
      id: `agenda-${a.id}`,
      tipo: "agendamento" as const,
      descricao: `Agendamento ${a.status} — ${leadsById.get(a.lead_id ?? "")?.empresa ?? "lead"}`,
      createdAt: a.created_at,
    })),
    ...emailEventRows.map((e) => ({
      id: `email-${e.id}`,
      tipo: "email" as const,
      descricao: `E-mail ${e.tipo} para ${e.destinatario} (${e.status})`,
      createdAt: e.created_at,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const atividades: AtividadeItem[] = feed.slice(0, 8).map((item) => ({
    id: item.id,
    tipo: item.tipo,
    descricao: item.descricao,
    data: formatData(item.createdAt),
  }));

  return { usingMock: false, kpis, pipeline, atividades };
}

type SystemCheck = { nome: string; ok: boolean };

function buildSystemChecks(): SystemCheck[] {
  return [
    { nome: "Supabase", ok: isSupabaseConfigured() },
    { nome: "Resend", ok: Boolean(resendClient) },
    { nome: "OpenRouter", ok: isOpenRouterConfigured() },
    { nome: "n8n", ok: isN8nConfigured() },
    { nome: "Cal.com", ok: Boolean(process.env.NEXT_PUBLIC_CAL_LINK) },
  ];
}

const quickLinks = [
  { label: "Janaina Workspace", href: "/janaina" },
  { label: "CRM", href: "/crm" },
  { label: "Diagnóstico", href: "/diagnostico" },
  { label: "Agendar", href: "/agendar" },
  { label: "Docs n8n", href: "/docs/backend/n8n-bridge.md" },
  { label: "Docs Supabase", href: "/docs/database/supabase-v1.sql" },
  { label: "Health check", href: "/api/health" },
  { label: "Webmail", href: "https://mail.hostinger.com/", external: true },
];

function KpiCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-2xl font-semibold text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}

export default async function ControlCenterPage() {
  const { usingMock, kpis, pipeline, atividades } = await buildControlData();
  const systemChecks = buildSystemChecks();

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Interno · Control Center
        </span>
        <h1 className="tracking-display mt-6 text-3xl font-semibold sm:text-4xl">
          CRIV Control Center
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Visão executiva da operação: leads, diagnósticos, agendamentos e saúde das integrações.{" "}
          {usingMock ? "Dados de demonstração — sem persistência." : "Dados reais do Supabase."}
        </p>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">KPIs</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            <KpiCard label="Leads recebidos" value={kpis.leadsRecebidos} />
            <KpiCard label="Diagnósticos concluídos" value={kpis.diagnosticosConcluidos} />
            <KpiCard label="Score médio" value={kpis.scoreMedia} />
            <KpiCard label="Alta prioridade" value={kpis.leadsAltaPrioridade} />
            <KpiCard label="Agendamentos" value={kpis.agendamentos} />
            <KpiCard label="E-mails enviados" value={kpis.emailsEnviados} />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Pipeline</h2>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {PIPELINE_ORDER.map((stage) => (
                  <Card key={stage}>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {PIPELINE_LABEL[stage]}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-2xl font-semibold text-foreground">{pipeline[stage]}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Atividade recente</h2>
              <Card className="mt-4">
                <CardContent className="divide-y divide-border p-0">
                  {atividades.length === 0 ? (
                    <p className="p-6 text-sm text-muted-foreground">Sem atividade registrada.</p>
                  ) : (
                    atividades.map((item) => (
                      <div key={item.id} className="flex items-center justify-between gap-4 p-4">
                        <div className="flex items-center gap-3">
                          <Badge variant="outline">{item.tipo}</Badge>
                          <p className="text-sm text-foreground">{item.descricao}</p>
                        </div>
                        <span className="shrink-0 text-xs text-muted-foreground">{item.data}</span>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Saúde do sistema</h2>
              <Card className="mt-4">
                <CardContent className="divide-y divide-border p-0">
                  {systemChecks.map((check) => (
                    <div key={check.nome} className="flex items-center justify-between p-4">
                      <span className="text-sm text-foreground">{check.nome}</span>
                      <Badge variant={check.ok ? "default" : "outline"}>
                        {check.ok ? "Configurado" : "Pendente"}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Links rápidos</h2>
              <Card className="mt-4">
                <CardContent className="flex flex-col gap-3 p-4">
                  {quickLinks.map((link) =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
