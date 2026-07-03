<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# E-mails oficiais da CRIV

Fonte única: `siteConfig.emails` em `src/config/site.ts`. Ao escrever texto/mailto/placeholder, use o e-mail certo por contexto:

- `contato@criv.dev` (CRIV Tecnologia) — institucional geral: footer, páginas legais, metadados.
- `comercial@criv.dev` (Equipe Comercial CRIV) — vendas, propostas, diagnóstico, agendar conversa, CTAs comerciais, páginas de segmento.
- `suporte@criv.dev` (Suporte CRIV) — suporte, dúvidas técnicas, atendimento, futuro Hermes / Assistente CRIV (canal de suporte humano; o Hermes poderá escalar para `suporte@criv.dev` ou `comercial@criv.dev` conforme a intenção).
- `financeiro@criv.dev` (Financeiro CRIV) — cobrança, pagamentos, notas fiscais, contratos, termos comerciais.
- `no-reply@criv.dev` (CRIV Tecnologia) — e-mails automáticos: diagnóstico, confirmações, notificações, templates Resend.

Envio real (Resend) ainda **não** implementado. Assinatura de conteúdo institucional: **Equipe CRIV**.
