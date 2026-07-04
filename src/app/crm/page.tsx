import type { Metadata } from "next";

import { LeadCard, type LeadMock } from "@/components/crm/lead-card";
import { StageCard, type StageMock } from "@/components/crm/stage-card";
import { OpportunityCard, type OpportunityMock } from "@/components/crm/opportunity-card";
import { ScoreCard } from "@/components/crm/score-card";
import { Timeline, type TimelineEntryMock } from "@/components/crm/timeline";
import { Activity, type ActivityItemMock } from "@/components/crm/activity";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  calcularPrioridade,
  listAgendamentos,
  listDiagnosticos,
  listEmailEvents,
  listLeads,
} from "@/lib/supabase/crm-repo";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export const metadata: Metadata = {
  title: "CRM Operacional | CRIV",
  description:
    "Visão institucional do CRM operacional CRIV: pipeline de Lead até Sucesso, diagnóstico, Resumo Hermes, reunião, proposta e implantação.",
};

const mockStages: StageMock[] = [
  { nome: "Lead", count: 18, valor: 210000 },
  { nome: "Diagnóstico", count: 12, valor: 165000 },
  { nome: "Resumo Hermes", count: 9, valor: 140000 },
  { nome: "Reunião", count: 6, valor: 98000 },
  { nome: "Proposta", count: 4, valor: 72000 },
  { nome: "Implantação", count: 3, valor: 54000 },
  { nome: "Sucesso", count: 11, valor: 320000 },
];

const mockLeads: LeadMock[] = [
  {
    id: "lead-1",
    nome: "Marina Alves",
    empresa: "Loja Boa Vista",
    origem: "diagnostico",
    score: 82,
    responsavel: "comercial@criv.dev",
  },
  {
    id: "lead-2",
    nome: "Rafael Souza",
    empresa: "Clínica Vitalis",
    origem: "indicacao",
    score: 74,
    responsavel: "comercial@criv.dev",
  },
  {
    id: "lead-3",
    nome: "Juliana Prado",
    empresa: "Prado Contabilidade",
    origem: "site",
    score: null,
    responsavel: "comercial@criv.dev",
  },
];

const mockOpportunities: OpportunityMock[] = [
  {
    id: "opp-1",
    titulo: "Automação WhatsApp — Loja Boa Vista",
    estagio: "proposta",
    valorEstimado: 18000,
    probabilidade: 65,
  },
  {
    id: "opp-2",
    titulo: "Agente de Atendimento — Clínica Vitalis",
    estagio: "reuniao",
    valorEstimado: 24000,
    probabilidade: 45,
  },
];

const mockTimelineEntries: TimelineEntryMock[] = [
  {
    id: "hist-1",
    tipo: "resumo-hermes",
    descricao: "Hermes gerou resumo de qualificação para Marina Alves.",
    autor: "hermes",
    data: "02/07/2026",
  },
  {
    id: "hist-2",
    tipo: "mudanca-estagio",
    descricao: "Oportunidade Loja Boa Vista avançou para Proposta.",
    autor: "comercial@criv.dev",
    data: "01/07/2026",
  },
  {
    id: "hist-3",
    tipo: "reuniao",
    descricao: "Reunião comercial realizada com Clínica Vitalis.",
    autor: "comercial@criv.dev",
    data: "29/06/2026",
  },
];

const mockActivityItems: ActivityItemMock[] = [
  { id: "act-1", texto: "Novo lead via diagnóstico: Juliana Prado", data: "hoje" },
  { id: "act-2", texto: "Tarefa concluída: enviar proposta Loja Boa Vista", data: "ontem" },
  { id: "act-3", texto: "Score de diagnóstico atualizado: Rafael Souza", data: "2 dias" },
];

function formatData(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR");
}

/**
 * Busca dados reais no Supabase e monta as mesmas formas usadas pelos
 * componentes (LeadMock, TimelineEntryMock, ActivityItemMock). Sem Supabase
 * configurado, ou sem nenhum lead ainda salvo, cai no mock acima.
 */
async function buildCrmData(): Promise<{
  usingMock: boolean;
  leads: LeadMock[];
  opportunities: OpportunityMock[];
  timelineEntries: TimelineEntryMock[];
  activityItems: ActivityItemMock[];
  scoreMedio: number;
  totalLeads: number;
}> {
  if (!isSupabaseConfigured()) {
    return {
      usingMock: true,
      leads: mockLeads,
      opportunities: mockOpportunities,
      timelineEntries: mockTimelineEntries,
      activityItems: mockActivityItems,
      scoreMedio: 78,
      totalLeads: 12,
    };
  }

  const [leadRows, diagnosticoRows, agendamentoRows, emailEventRows] = await Promise.all([
    listLeads(),
    listDiagnosticos(),
    listAgendamentos(),
    listEmailEvents(),
  ]);

  if (leadRows.length === 0) {
    return {
      usingMock: true,
      leads: mockLeads,
      opportunities: mockOpportunities,
      timelineEntries: mockTimelineEntries,
      activityItems: mockActivityItems,
      scoreMedio: 78,
      totalLeads: 12,
    };
  }

  const leadsById = new Map(leadRows.map((lead) => [lead.id, lead]));

  const leads: LeadMock[] = leadRows.map((lead) => {
    const diagnostico = diagnosticoRows.find((d) => d.lead_id === lead.id);
    const urgencia = (diagnostico?.respostas as DiagnosticoAnswers | undefined)?.urgencia;
    return {
      id: lead.id,
      nome: lead.nome ?? "—",
      empresa: lead.empresa ?? "—",
      origem: lead.origem,
      score: diagnostico?.score ?? null,
      responsavel: "comercial@criv.dev",
      prioridade: diagnostico ? calcularPrioridade(diagnostico.score, urgencia) : undefined,
      status: diagnostico?.status,
    };
  });

  const scoresComValor = diagnosticoRows
    .map((d) => d.score)
    .filter((score): score is number => typeof score === "number");
  const scoreMedio =
    scoresComValor.length > 0
      ? Math.round(scoresComValor.reduce((sum, score) => sum + score, 0) / scoresComValor.length)
      : 0;

  type Feed = { id: string; tipo: string; descricao: string; autor: string; createdAt: string };

  const feed: Feed[] = [
    ...diagnosticoRows.map((d) => ({
      id: `diag-${d.id}`,
      tipo: "diagnostico",
      descricao: `Diagnóstico concluído — ${leadsById.get(d.lead_id ?? "")?.empresa ?? leadsById.get(d.lead_id ?? "")?.nome ?? "lead"} (score ${d.score ?? "—"})`,
      autor: d.fonte === "openai" ? "openai" : "site",
      createdAt: d.created_at,
    })),
    ...agendamentoRows.map((a) => ({
      id: `agenda-${a.id}`,
      tipo: "agendamento",
      descricao: `Agendamento ${a.status} — ${leadsById.get(a.lead_id ?? "")?.empresa ?? leadsById.get(a.lead_id ?? "")?.nome ?? "lead"}`,
      autor: a.provider,
      createdAt: a.created_at,
    })),
    ...emailEventRows.map((e) => ({
      id: `email-${e.id}`,
      tipo: "email",
      descricao: `E-mail ${e.tipo} para ${e.destinatario} (${e.status})`,
      autor: "resend",
      createdAt: e.created_at,
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const timelineEntries: TimelineEntryMock[] = feed.slice(0, 6).map((item) => ({
    id: item.id,
    tipo: item.tipo,
    descricao: item.descricao,
    autor: item.autor,
    data: formatData(item.createdAt),
  }));

  const activityItems: ActivityItemMock[] = feed.slice(0, 5).map((item) => ({
    id: item.id,
    texto: item.descricao,
    data: formatData(item.createdAt),
  }));

  return {
    usingMock: false,
    leads,
    opportunities: mockOpportunities,
    timelineEntries,
    activityItems,
    scoreMedio,
    totalLeads: leadRows.length,
  };
}

export default async function CrmPage() {
  const {
    usingMock,
    leads,
    opportunities,
    timelineEntries,
    activityItems,
    scoreMedio,
    totalLeads,
  } = await buildCrmData();

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Interno
        </span>
        <h1 className="tracking-display mt-6 text-3xl font-semibold sm:text-4xl">
          CRM Operacional CRIV
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Visão do funil comercial: Lead → Diagnóstico → Resumo Hermes → Reunião →
          Proposta → Implantação → Sucesso.{" "}
          {usingMock ? "Dados de demonstração — sem persistência." : "Dados reais do Supabase."}
        </p>

        <div className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">Pipeline</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {mockStages.map((stage) => (
              <StageCard key={stage.nome} stage={stage} />
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Leads</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {leads.map((lead) => (
                  <LeadCard key={lead.id} lead={lead} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Oportunidades</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {opportunities.map((opportunity) => (
                  <OpportunityCard key={opportunity.id} opportunity={opportunity} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Histórico</h2>
              <div className="mt-4">
                <Timeline entries={timelineEntries} />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <ScoreCard scoreMedio={scoreMedio} totalLeads={totalLeads} />
            <Activity items={activityItems} />
          </div>
        </div>
      </section>
    </div>
  );
}
