function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export type ContatoInput = {
  nome: string;
  email: string;
  empresa?: string;
  assunto: string;
  mensagem: string;
};

export function buildContatoEmailHtml(input: ContatoInput): string {
  return `
  <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #1a1a1a;">
    <h1 style="font-size: 18px;">Nova mensagem via /contato</h1>
    <p><strong>Nome:</strong> ${escapeHtml(input.nome)}</p>
    <p><strong>E-mail:</strong> ${escapeHtml(input.email)}</p>
    ${input.empresa ? `<p><strong>Empresa:</strong> ${escapeHtml(input.empresa)}</p>` : ""}
    <p><strong>Assunto:</strong> ${escapeHtml(input.assunto)}</p>
    <h3 style="font-size: 14px;">Mensagem</h3>
    <p style="white-space: pre-wrap;">${escapeHtml(input.mensagem)}</p>
  </div>
  `;
}
