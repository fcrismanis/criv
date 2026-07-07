import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import {
  calcularPrioridade,
  listAgendamentos,
  listDiagnosticos,
  listLeads,
  type CrmPrioridade,
} from "@/lib/supabase/crm-repo";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export const metadata: Metadata = {
  title: "Janaina Workspace | CRIV",
  description: "Área operacional para avaliação de leads, diagnósticos e próximas ações comerciais.",
};

type WorkItem = {
  id: string;
  nome: string;
  empresa: string;
  score: number | null;
  prioridade: CrmPrioridade;
  statusComercial: string;
  proximaAcao: string;
  diagnosticoNovo: boolean;
  diagnosticoId: string | null;
};

type ReuniaoItem = {
  id: string;
  leadNome: string;
  quando: string;
  status: string;
};

const PRIORIDADE_LABEL: Record<CrmPrioridade, string> = {
  alta: "Alta",
  media: "Média",
  baixa: "Baixa",
};

const PRIORIDADE_ORDER: Record<CrmPrioridade, number> = {
  alta: 0,
  media: 1,
  baixa: 2,
};

function proximaAcaoPara(prioridade: CrmPrioridade, status: string): string {
  if (status === "novo" || status === "pendente") {
    if (prioridade === "alta") return "Ligar hoje";
    if (prioridade === "media") return "Contatar em até 2 dias";
    return "Enviar material por e-mail";
  }
  if (status === "agendado") return "Confirmar reunião";
  if (status === "proposta") return "Fazer follow-up da proposta";
  return "Revisar histórico";
}

const mockWorkItems: WorkItem[] = [
  {
    id: "lead-1",
    nome: "Marina Alves",
    empresa: "Loja Boa Vista",
    score: 82,
    prioridade: "alta",
    statusComercial: "novo",
    proximaAcao: "Ligar hoje",
    diagnosticoNovo: true,
    diagnosticoId: null,
  },
  {
    id: "lead-2",
    nome: "Rafael Souza",
    empresa: "Clínica Vitalis",
    score: 74,
    prioridade: "media",
    statusComercial: "agendado",
    proximaAcao: "Confirmar reunião",
    diagnosticoNovo: false,
    diagnosticoId: null,
  },
  {
    id: "lead-3",
    nome: "Juliana Prado",
    empresa: "Prado Contabilidade",
    score: null,
    prioridade: "baixa",
    statusComercial: "novo",
    proximaAcao: "Enviar material por e-mail",
    diagnosticoNovo: false,
    diagnosticoId: null,
  },
];

const mockReunioes: ReuniaoItem[] = [
  { id: "reuniao-1", leadNome: "Rafael Souza — Clínica Vitalis", quando: "Amanhã, 14h", status: "confirmado" },
];

const mockFollowUps: WorkItem[] = [
  {
    id: "lead-4",
    nome: "Carlos Mendes",
    empresa: "Mendes Distribuidora",
    score: 68,
    prioridade: "media",
    statusComercial: "proposta",
    proximaAcao: "Fazer follow-up da proposta",
    diagnosticoNovo: false,
    diagnosticoId: null,
  },
];

function formatData(iso: string): string {
  return new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

async function buildWorkspaceData(): Promise<{
  usingMock: boolean;
  filaLeads: WorkItem[];
  diagnosticosNovos: WorkItem[];
  reunioes: ReuniaoItem[];
  followUps: WorkItem[];
}> {
  if (!isSupabaseConfigured()) {
    return {
      usingMock: true,
      filaLeads: mockWorkItems,
      diagnosticosNovos: mockWorkItems.filter((item) => item.diagnosticoNovo),
      reunioes: mockReunioes,
      followUps: mockFollowUps,
    };
  }

  const [leadRows, diagnosticoRows, agendamentoRows] = await Promise.all([
    listLeads(),
    listDiagnosticos(),
    listAgendamentos(),
  ]);

  if (leadRows.length === 0) {
    return {
      usingMock: true,
      filaLeads: mockWorkItems,
      diagnosticosNovos: mockWorkItems.filter((item) => item.diagnosticoNovo),
      reunioes: mockReunioes,
      followUps: mockFollowUps,
    };
  }

  const DIAGNOSTICO_NOVO_HORAS = 48;
  const agora = Date.now();

  const workItems: WorkItem[] = leadRows.map((lead) => {
    const diagnostico = diagnosticoRows.find((d) => d.lead_id === lead.id);
    const urgencia = (diagnostico?.respostas as DiagnosticoAnswers | undefined)?.urgencia;
    const prioridade = calcularPrioridade(diagnostico?.score ?? null, urgencia);
    const statusComercial = diagnostico?.status ?? "novo";
    const diagnosticoNovo = diagnostico
      ? agora - new Date(diagnostico.created_at).getTime() < DIAGNOSTICO_NOVO_HORAS * 60 * 60 * 1000
      : false;

    return {
      id: lead.id,
      nome: lead.nome ?? "—",
      empresa: lead.empresa ?? "—",
      score: diagnostico?.score ?? null,
      prioridade,
      statusComercial,
      proximaAcao: proximaAcaoPara(prioridade, statusComercial),
      diagnosticoNovo,
      diagnosticoId: diagnostico?.id ?? null,
    };
  });

  workItems.sort((a, b) => PRIORIDADE_ORDER[a.prioridade] - PRIORIDADE_ORDER[b.prioridade]);

  const leadsById = new Map(leadRows.map((lead) => [lead.id, lead]));

  const reunioes: ReuniaoItem[] = agendamentoRows
    .filter((a) => a.agendado_para && new Date(a.agendado_para) > new Date())
    .sort((a, b) => new Date(a.agendado_para!).getTime() - new Date(b.agendado_para!).getTime())
    .slice(0, 8)
    .map((a) => {
      const lead = leadsById.get(a.lead_id ?? "");
      return {
        id: a.id,
        leadNome: lead ? `${lead.nome ?? "—"} — ${lead.empresa ?? "—"}` : "Lead não identificado",
        quando: formatData(a.agendado_para!),
        status: a.status,
      };
    });

  const followUps = workItems.filter((item) => item.statusComercial === "proposta" || item.statusComercial === "agendado");

  return {
    usingMock: false,
    filaLeads: workItems,
    diagnosticosNovos: workItems.filter((item) => item.diagnosticoNovo),
    reunioes,
    followUps,
  };
}

function WorkItemCard({ item }: { item: WorkItem }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
        <div>
          <p className="text-sm font-semibold text-foreground">{item.nome}</p>
          <p className="text-xs text-muted-foreground">{item.empresa}</p>
        </div>
        <Badge variant="secondary">Prioridade {PRIORIDADE_LABEL[item.prioridade]}</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0 text-xs text-muted-foreground">
        <span>Score: {item.score ?? "—"}</span>
        <Badge variant="outline">{item.statusComercial}</Badge>
      </CardContent>
      <CardContent className="pt-0 text-sm text-foreground">
        Próxima ação: <span className="font-medium">{item.proximaAcao}</span>
      </CardContent>
    </Card>
  );
}

export default async function JanainaWorkspacePage() {
  const { usingMock, filaLeads, diagnosticosNovos, reunioes, followUps } = await buildWorkspaceData();

  return (
    <div className="bg-background">
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Interno · Workspace
        </span>
        <h1 className="tracking-display mt-6 text-3xl font-semibold sm:text-4xl">
          Janaina Workspace
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Fila de leads e diagnósticos para avaliação e próxima ação comercial.{" "}
          {usingMock ? "Dados de demonstração — sem persistência." : "Dados reais do Supabase."}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/crm"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50"
          >
            Ver CRM
          </Link>
          <Link
            href="/crm/diagnostico"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50"
          >
            Ver Diagnóstico
          </Link>
          <Link
            href="/agendar"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50"
          >
            Agendar
          </Link>
          <a
            href="mailto:comercial@criv.dev?subject=Proposta%20CRIV"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50"
          >
            Enviar proposta
          </a>
          <a
            href="https://mail.hostinger.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary/50"
          >
            Webmail
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Fila de Leads</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filaLeads.map((item) => (
                  <WorkItemCard key={item.id} item={item} />
                ))}
                {filaLeads.length === 0 && (
                  <p className="text-sm text-muted-foreground">Nenhum lead na fila.</p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Diagnósticos Novos</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {diagnosticosNovos.map((item) => (
                  <WorkItemCard key={item.id} item={item} />
                ))}
                {diagnosticosNovos.length === 0 && (
                  <p className="text-sm text-muted-foreground">Nenhum diagnóstico novo nas últimas 48h.</p>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground">Follow-ups Pendentes</h2>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {followUps.map((item) => (
                  <WorkItemCard key={item.id} item={item} />
                ))}
                {followUps.length === 0 && (
                  <p className="text-sm text-muted-foreground">Nenhum follow-up pendente.</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Reuniões Próximas</h2>
              <div className="mt-4 space-y-3">
                {reunioes.map((reuniao) => (
                  <Card key={reuniao.id}>
                    <CardContent className="flex items-center justify-between gap-2 py-3 text-sm">
                      <div>
                        <p className="font-medium text-foreground">{reuniao.leadNome}</p>
                        <p className="text-xs text-muted-foreground">{reuniao.quando}</p>
                      </div>
                      <Badge variant="outline">{reuniao.status}</Badge>
                    </CardContent>
                  </Card>
                ))}
                {reunioes.length === 0 && (
                  <p className="text-sm text-muted-foreground">Nenhuma reunião agendada.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
