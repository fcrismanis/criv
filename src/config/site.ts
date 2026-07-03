export const siteConfig = {
  name: "CRIV",
  company: "CRIV Tecnologia",
  tagline: "Automação inteligente para empresas brasileiras.",
  description:
    "CRIV é uma empresa brasileira especializada em Agentes de IA, Automação Inteligente e Inteligência Operacional para pequenas e médias empresas.",
  url: "https://criv.dev",
  // Contato institucional geral (footer, páginas legais, metadados).
  email: "contato@criv.dev",
  // E-mails oficiais. `address` = destino; `name` = display name do remetente.
  // Uso: contato → institucional geral; comercial → vendas/propostas/agendar;
  // suporte → atendimento/dúvidas técnicas (futuro Hermes); financeiro → cobrança/NF/contratos;
  // noReply → e-mails automáticos (diagnóstico, confirmações, templates Resend).
  emails: {
    contato: { address: "contato@criv.dev", name: "CRIV Tecnologia" },
    comercial: { address: "comercial@criv.dev", name: "Equipe Comercial CRIV" },
    financeiro: { address: "financeiro@criv.dev", name: "Financeiro CRIV" },
    suporte: { address: "suporte@criv.dev", name: "Suporte CRIV" },
    noReply: { address: "no-reply@criv.dev", name: "CRIV Tecnologia" },
  },
} as const;
