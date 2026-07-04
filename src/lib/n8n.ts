import { siteConfig } from "@/config/site";
import type { DiagnosticoAnswers } from "@/types/diagnostico";
import type { DiagnosticoResult } from "@/lib/diagnostico-result";

const webhookUrl = process.env.N8N_WEBHOOK_URL;
const webhookSecret = process.env.N8N_WEBHOOK_SECRET;

export function isN8nConfigured(): boolean {
  return Boolean(webhookUrl);
}

export type N8nDiagnosticoPayload = {
  event: "diagnostico.concluido";
  timestamp: string;
  lead: {
    nome?: string;
    empresa?: string;
    email?: string;
    whatsapp?: string;
    segmento?: string;
  };
  respostas: DiagnosticoAnswers;
  resultado: DiagnosticoResult;
  score: number;
  oportunidades: DiagnosticoResult["opportunities"];
  prioridade?: string;
  links: {
    site: string;
    diagnostico: string;
    resultado?: string;
    agendar: string;
  };
};

export type N8nSendResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "send_failed"; error?: string };

/**
 * Monta o payload do evento "diagnóstico concluído" pra bridge n8n.
 * `diagnosticoId` opcional — só existe quando Supabase salvou o registro.
 */
export function buildN8nDiagnosticoPayload(
  answers: DiagnosticoAnswers,
  resultado: DiagnosticoResult,
  diagnosticoId?: string | null
): N8nDiagnosticoPayload {
  return {
    event: "diagnostico.concluido",
    timestamp: new Date().toISOString(),
    lead: {
      nome: answers.nome,
      empresa: answers.empresa,
      email: answers.email,
      whatsapp: answers.whatsapp,
      segmento: answers.segmento,
    },
    respostas: answers,
    resultado,
    score: resultado.score,
    oportunidades: resultado.opportunities,
    prioridade: answers.urgencia,
    links: {
      site: siteConfig.url,
      diagnostico: `${siteConfig.url}/diagnostico`,
      resultado: diagnosticoId
        ? `${siteConfig.url}/diagnostico/resultado?id=${diagnosticoId}`
        : undefined,
      agendar: `${siteConfig.url}/agendar`,
    },
  };
}

/**
 * Dispara o payload pro webhook n8n. Sem N8N_WEBHOOK_URL configurada, não
 * quebra o fluxo — só loga warning e retorna `not_configured`. Chamador deve
 * tratar isso como fire-and-forget (nunca bloquear resposta ao usuário nisso).
 */
export async function sendN8nDiagnostico(
  payload: N8nDiagnosticoPayload
): Promise<N8nSendResult> {
  if (!webhookUrl) {
    console.warn("[n8n] N8N_WEBHOOK_URL ausente — evento diagnostico.concluido não enviado.");
    return { ok: false, reason: "not_configured" };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(webhookSecret ? { "X-N8N-Secret": webhookSecret } : {}),
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.warn(`[n8n] webhook respondeu ${res.status} — evento pode não ter sido processado.`);
      return { ok: false, reason: "send_failed", error: `status_${res.status}` };
    }

    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn("[n8n] falha ao chamar webhook.", { error: message });
    return { ok: false, reason: "send_failed", error: message };
  }
}
