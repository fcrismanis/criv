import { NextResponse } from "next/server";

import { buildDiagnosticoResult } from "@/lib/diagnostico-result";
import { gerarDiagnosticoComOpenAI } from "@/lib/openai/diagnostico";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { saveDiagnostico } from "@/lib/supabase/diagnostico-repo";
import { buildN8nDiagnosticoPayload, sendN8nDiagnostico } from "@/lib/n8n";
import type { DiagnosticoAnswers } from "@/types/diagnostico";
import type { DiagnosticoResult } from "@/lib/diagnostico-result";

const MAX_STRING_LENGTH = 200;
const MAX_ARRAY_ITEMS = 20;

function isValidString(value: unknown, max = MAX_STRING_LENGTH): value is string {
  return typeof value === "string" && value.length > 0 && value.length <= max;
}

function isValidStringArray(value: unknown, max = MAX_ARRAY_ITEMS): value is string[] {
  return (
    Array.isArray(value) &&
    value.length <= max &&
    value.every((item) => isValidString(item))
  );
}

/** Valida forma e tamanho dos campos antes de repassar ao OpenAI/Supabase. */
function sanitizeAnswers(body: unknown): DiagnosticoAnswers | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;

  if (!isValidString(raw.nome)) return null;

  const answers: DiagnosticoAnswers = { nome: raw.nome };

  if (raw.empresa !== undefined) {
    if (!isValidString(raw.empresa)) return null;
    answers.empresa = raw.empresa;
  }
  if (raw.segmento !== undefined) {
    if (!isValidString(raw.segmento)) return null;
    answers.segmento = raw.segmento;
  }
  if (raw.tamanhoEquipe !== undefined) {
    if (!isValidString(raw.tamanhoEquipe, 50)) return null;
    answers.tamanhoEquipe = raw.tamanhoEquipe;
  }
  if (raw.ferramentas !== undefined) {
    if (!isValidStringArray(raw.ferramentas)) return null;
    answers.ferramentas = raw.ferramentas;
  }
  if (raw.volumeOperacional !== undefined) {
    if (!isValidString(raw.volumeOperacional, 50)) return null;
    answers.volumeOperacional = raw.volumeOperacional;
  }
  if (raw.problemasAtuais !== undefined) {
    if (!isValidStringArray(raw.problemasAtuais)) return null;
    answers.problemasAtuais = raw.problemasAtuais;
  }
  if (raw.maiorGargalo !== undefined) {
    if (!isValidString(raw.maiorGargalo, 50)) return null;
    answers.maiorGargalo = raw.maiorGargalo;
  }
  if (raw.objetivoPrincipal !== undefined) {
    if (!isValidString(raw.objetivoPrincipal, 50)) return null;
    answers.objetivoPrincipal = raw.objetivoPrincipal;
  }
  if (raw.urgencia !== undefined) {
    if (!isValidString(raw.urgencia, 50)) return null;
    answers.urgencia = raw.urgencia;
  }
  if (raw.email !== undefined) {
    if (!isValidString(raw.email)) return null;
    answers.email = raw.email;
  }
  if (raw.whatsapp !== undefined) {
    if (!isValidString(raw.whatsapp, 30)) return null;
    answers.whatsapp = raw.whatsapp;
  }
  if (raw.consentimentoLgpd !== undefined) {
    if (typeof raw.consentimentoLgpd !== "boolean") return null;
    answers.consentimentoLgpd = raw.consentimentoLgpd;
  }

  return answers;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const answers = sanitizeAnswers((body as { answers?: unknown })?.answers);
  if (!answers) {
    return NextResponse.json({ ok: false, error: "invalid_fields" }, { status: 400 });
  }

  const openaiResult = await gerarDiagnosticoComOpenAI(answers);
  const fonte: "mock" | "openai" = openaiResult ? "openai" : "mock";
  const resultado = openaiResult ?? buildDiagnosticoResult(answers);

  const diagnosticoId = isSupabaseConfigured()
    ? (await saveDiagnostico(answers, resultado, fonte))?.id ?? null
    : null;

  await dispatchN8nDiagnostico(answers, resultado, diagnosticoId);

  return NextResponse.json({ ok: true, id: diagnosticoId, fonte, resultado });
}

/**
 * Dispara evento "diagnóstico concluído" pra bridge n8n. Não bloqueia nem
 * quebra o fluxo do diagnóstico — `sendN8nDiagnostico` já engole erros e loga
 * warning; aqui só existe try/catch extra por segurança.
 */
async function dispatchN8nDiagnostico(
  answers: DiagnosticoAnswers,
  resultado: DiagnosticoResult,
  diagnosticoId: string | null
): Promise<void> {
  try {
    const payload = buildN8nDiagnosticoPayload(answers, resultado, diagnosticoId);
    await sendN8nDiagnostico(payload);
  } catch (error) {
    console.warn("[n8n] erro inesperado ao disparar evento diagnostico.concluido.", error);
  }
}
