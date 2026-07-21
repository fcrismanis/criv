import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/resend";
import { buildContatoEmailHtml } from "@/lib/email/contato-email";
import { upsertLead } from "@/lib/supabase/diagnostico-repo";
import { siteConfig } from "@/config/site";

const ASSUNTO_DESTINO: Record<string, keyof typeof siteConfig.emails> = {
  geral: "contato",
  comercial: "comercial",
  suporte: "suporte",
  financeiro: "financeiro",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: {
    nome?: string;
    email?: string;
    empresa?: string;
    assunto?: string;
    mensagem?: string;
  };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_body" }, { status: 400 });
  }

  const nome = body.nome?.trim();
  const email = body.email?.trim();
  const mensagem = body.mensagem?.trim();
  const assunto = body.assunto && ASSUNTO_DESTINO[body.assunto] ? body.assunto : "geral";

  if (!nome || !email || !EMAIL_REGEX.test(email) || !mensagem) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const destinoKey = ASSUNTO_DESTINO[assunto];
  const destino = siteConfig.emails[destinoKey];

  const html = buildContatoEmailHtml({
    nome,
    email,
    empresa: body.empresa?.trim(),
    assunto,
    mensagem,
  });

  const sendResult = await sendEmail({
    to: destino.address,
    subject: `[Contato] ${nome} — ${assunto}`,
    html,
    replyTo: email,
  });

  if (!sendResult.ok) {
    const status = sendResult.reason === "not_configured" ? 503 : 502;
    return NextResponse.json({ ok: false, error: sendResult.reason }, { status });
  }

  await upsertLead(
    { nome, email, empresa: body.empresa?.trim() },
    `contato-${assunto}`
  );

  return NextResponse.json({ ok: true, id: sendResult.id });
}
