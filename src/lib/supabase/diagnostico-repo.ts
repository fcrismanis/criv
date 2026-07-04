import { getSupabaseServerClient } from "@/lib/supabase/server";
import type { DiagnosticoResult } from "@/lib/diagnostico-result";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export type LeadRow = {
  id: string;
  nome: string | null;
  empresa: string | null;
  email: string;
  whatsapp: string | null;
  segmento: string | null;
  origem: string;
  created_at: string;
  updated_at: string;
};

export type DiagnosticoRow = {
  id: string;
  lead_id: string | null;
  respostas: DiagnosticoAnswers;
  resultado: DiagnosticoResult | null;
  score: number | null;
  fonte: string;
  status: string;
  created_at: string;
};

/** Upsert por e-mail — mesma pessoa refazendo o diagnóstico atualiza o lead existente. */
export async function upsertLead(
  answers: DiagnosticoAnswers,
  origem = "diagnostico"
): Promise<LeadRow | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase || !answers.email) return null;

  const { data, error } = await supabase
    .from("leads")
    .upsert(
      {
        nome: answers.nome ?? null,
        empresa: answers.empresa ?? null,
        email: answers.email,
        whatsapp: answers.whatsapp ?? null,
        segmento: answers.segmento ?? null,
        origem,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "email" }
    )
    .select()
    .single();

  if (error) {
    console.warn("[supabase] falha ao salvar lead:", error.message);
    return null;
  }
  return data as LeadRow;
}

export async function saveDiagnostico(
  answers: DiagnosticoAnswers,
  resultado: DiagnosticoResult,
  fonte: "mock" | "openai" = "mock"
): Promise<DiagnosticoRow | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const lead = await upsertLead(answers);

  const { data, error } = await supabase
    .from("diagnosticos")
    .insert({
      lead_id: lead?.id ?? null,
      respostas: answers,
      resultado,
      score: resultado.score,
      fonte,
    })
    .select()
    .single();

  if (error) {
    console.warn("[supabase] falha ao salvar diagnóstico:", error.message);
    return null;
  }
  return data as DiagnosticoRow;
}

export async function getDiagnosticoById(id: string): Promise<DiagnosticoRow | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("diagnosticos")
    .select()
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.warn("[supabase] falha ao buscar diagnóstico:", error.message);
    return null;
  }
  return data as DiagnosticoRow | null;
}
