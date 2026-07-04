import { NextResponse } from "next/server";

import { buildDiagnosticoResult } from "@/lib/diagnostico-result";
import { buildDiagnosticoEmailHtml } from "@/lib/email/diagnostico-email";
import { sendEmail } from "@/lib/resend";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export async function POST(request: Request) {
  let answers: DiagnosticoAnswers;
  try {
    const body = await request.json();
    answers = body.answers;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  if (!answers?.nome || !answers?.email) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const result = buildDiagnosticoResult(answers);
  const html = buildDiagnosticoEmailHtml(answers, result);

  const sendResult = await sendEmail({
    to: answers.email,
    subject: `Seu diagnóstico de automação — ${answers.empresa ?? "CRIV"}`,
    html,
  });

  if (!sendResult.ok) {
    const status = sendResult.reason === "not_configured" ? 503 : 502;
    return NextResponse.json(
      { ok: false, error: sendResult.reason },
      { status }
    );
  }

  return NextResponse.json({ ok: true, id: sendResult.id });
}
