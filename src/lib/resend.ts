import { Resend } from "resend";

import { siteConfig } from "@/config/site";

const apiKey = process.env.RESEND_API_KEY;

export const resendClient = apiKey ? new Resend(apiKey) : null;

export const resendFromEmail =
  process.env.RESEND_FROM_EMAIL ?? siteConfig.emails.noReply.address;

export const commercialEmail =
  process.env.COMMERCIAL_EMAIL ?? siteConfig.emails.comercial.address;

export type SendEmailInput = {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
};

export type SendEmailResult =
  | { ok: true; id: string }
  | { ok: false; reason: "not_configured" | "send_failed"; error?: string };

/**
 * Sem RESEND_API_KEY configurada, retorna `not_configured` em vez de lançar —
 * permite rodar o site localmente/preview sem Resend definido.
 */
export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
  if (!resendClient) {
    console.warn("[resend] RESEND_API_KEY ausente — e-mail não enviado.", {
      to: input.to,
      subject: input.subject,
    });
    return { ok: false, reason: "not_configured" };
  }

  try {
    const { data, error } = await resendClient.emails.send({
      from: `${siteConfig.emails.noReply.name} <${resendFromEmail}>`,
      to: input.to,
      subject: input.subject,
      html: input.html,
      replyTo: input.replyTo ?? commercialEmail,
    });

    if (error || !data) {
      return { ok: false, reason: "send_failed", error: error?.message };
    }

    return { ok: true, id: data.id };
  } catch (error) {
    return {
      ok: false,
      reason: "send_failed",
      error: error instanceof Error ? error.message : String(error),
    };
  }
}
