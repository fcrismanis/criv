import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/lib/supabase/server";
import { upsertLead } from "@/lib/supabase/diagnostico-repo";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export async function POST(request: Request) {
  let body: { answers?: DiagnosticoAnswers; origem?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  if (!body.answers?.email) {
    return NextResponse.json({ ok: false, error: "missing_email" }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const lead = await upsertLead(body.answers, body.origem ?? "diagnostico");
  if (!lead) {
    return NextResponse.json({ ok: false, error: "save_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, lead });
}
