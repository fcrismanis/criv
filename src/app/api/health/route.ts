import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/lib/supabase/server";
import { isOpenAIConfigured } from "@/lib/openai/client";
import { isN8nConfigured } from "@/lib/n8n";
import { resendClient } from "@/lib/resend";
import packageJson from "../../../../package.json";

type IntegrationStatus = "configured" | "not_configured";

function status(ok: boolean): IntegrationStatus {
  return ok ? "configured" : "not_configured";
}

/**
 * Apenas presença/config de env vars via helpers já existentes — nenhuma
 * chamada externa (sem round-trip pro Supabase/Resend/OpenAI/n8n/Cal.com).
 * Nunca retorna valor de env, só o booleano derivado.
 */
export async function GET() {
  return NextResponse.json(
    {
      app: "ok",
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV ?? "unknown",
      version: packageJson.version ?? null,
      integrations: {
        supabase: status(isSupabaseConfigured()),
        resend: status(Boolean(resendClient)),
        openai: status(isOpenAIConfigured()),
        n8n: status(isN8nConfigured()),
        calcom: status(Boolean(process.env.NEXT_PUBLIC_CAL_LINK)),
      },
    },
    { status: 200 }
  );
}
