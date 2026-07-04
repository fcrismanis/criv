import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/lib/supabase/server";
import { getDiagnosticoById } from "@/lib/supabase/diagnostico-repo";

export async function GET(_request: Request, ctx: RouteContext<"/api/diagnostico/[id]">) {
  const { id } = await ctx.params;

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const diagnostico = await getDiagnosticoById(id);
  if (!diagnostico) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, diagnostico });
}
