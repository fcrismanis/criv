import type { DiagnosticoAnswers } from "@/types/diagnostico";
import type { DiagnosticoResult } from "@/lib/diagnostico-result";
import { siteConfig } from "@/config/site";

export function buildDiagnosticoEmailHtml(
  answers: DiagnosticoAnswers,
  result: DiagnosticoResult
): string {
  const opportunities = result.opportunities
    .map(
      (o) =>
        `<li><strong>${escapeHtml(o.title)}</strong> (impacto ${escapeHtml(o.impact)}) — ${escapeHtml(o.description)}</li>`
    )
    .join("");

  const roadmap = result.roadmap
    .map(
      (p) =>
        `<li><strong>${escapeHtml(p.phase)} — ${escapeHtml(p.title)}:</strong> ${escapeHtml(p.description)}</li>`
    )
    .join("");

  return `
  <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
    <h1 style="font-size: 20px;">Olá, ${escapeHtml(answers.nome ?? "")}!</h1>
    <p>Segue o diagnóstico de automação de ${escapeHtml(answers.empresa ?? "sua empresa")}.</p>

    <h2 style="font-size: 16px;">Score de automação: ${result.score}</h2>

    <h3 style="font-size: 15px;">ROI estimado</h3>
    <ul>
      <li>${result.roi.hoursPerMonth}h economizadas por mês</li>
      <li>R$ ${result.roi.savingsPerMonth.toLocaleString("pt-BR")} de economia estimada por mês</li>
      <li>Payback em ${result.roi.paybackMonths} ${result.roi.paybackMonths === 1 ? "mês" : "meses"}</li>
    </ul>

    <h3 style="font-size: 15px;">Oportunidades identificadas</h3>
    <ul>${opportunities}</ul>

    <h3 style="font-size: 15px;">Roadmap de implementação</h3>
    <ul>${roadmap}</ul>

    <p style="margin-top: 24px;">
      Quer avançar? Responda este e-mail ou fale com nosso time em
      <a href="mailto:${siteConfig.emails.comercial.address}">${siteConfig.emails.comercial.address}</a>.
    </p>

    <p style="margin-top: 24px; font-size: 12px; color: #666;">Equipe CRIV</p>
  </div>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
