import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { LeadRow, DiagnosticoRow } from "@/lib/supabase/diagnostico-repo";

export type { LeadRow, DiagnosticoRow };

export type AgendamentoRow = {
  id: string;
  lead_id: string | null;
  diagnostico_id: string | null;
  provider: string;
  status: string;
  agendado_para: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
};

export type EmailEventRow = {
  id: string;
  diagnostico_id: string | null;
  lead_id: string | null;
  tipo: string;
  destinatario: string;
  provider_id: string | null;
  status: string;
  erro: string | null;
  created_at: string;
};

export type CrmPrioridade = "alta" | "media" | "baixa";

/** Prioridade derivada de urgência declarada + score do diagnóstico — não é uma coluna própria. */
export function calcularPrioridade(
  score: number | null,
  urgencia?: string | null
): CrmPrioridade {
  if (urgencia === "imediata" || (score ?? 0) >= 80) return "alta";
  if (urgencia === "1-3-meses" || (score ?? 0) >= 60) return "media";
  return "baixa";
}

export async function listLeads(limit = 50): Promise<LeadRow[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("leads")
    .select()
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.warn("[supabase] falha ao listar leads:", error.message);
    return [];
  }
  return (data as LeadRow[]) ?? [];
}

export async function listDiagnosticos(limit = 50): Promise<DiagnosticoRow[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("diagnosticos")
    .select()
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.warn("[supabase] falha ao listar diagnosticos:", error.message);
    return [];
  }
  return (data as DiagnosticoRow[]) ?? [];
}

export async function listAgendamentos(limit = 50): Promise<AgendamentoRow[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("agendamentos")
    .select()
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.warn("[supabase] falha ao listar agendamentos:", error.message);
    return [];
  }
  return (data as AgendamentoRow[]) ?? [];
}

export async function listEmailEvents(limit = 50): Promise<EmailEventRow[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("email_events")
    .select()
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.warn("[supabase] falha ao listar email_events:", error.message);
    return [];
  }
  return (data as EmailEventRow[]) ?? [];
}
