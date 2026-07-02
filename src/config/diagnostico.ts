import type { DiagnosticoStep } from "@/types/diagnostico";

export const DIAGNOSTICO_STORAGE_KEY = "volfe:diagnostico:v1";

export const diagnosticoSteps: DiagnosticoStep[] = [
  {
    id: "boas-vindas",
    kind: "intro",
    agentMessage:
      "Olá! Eu sou o agente de diagnóstico da VOLFE. Vou te fazer algumas perguntas rápidas sobre como sua empresa opera hoje, e no final te mostro onde a automação pode economizar tempo e dinheiro. Leva cerca de 5 minutos.",
  },
  {
    id: "nome",
    kind: "text",
    agentMessage: "Para começar, qual é o seu nome?",
    placeholder: "Seu nome",
    required: true,
  },
  {
    id: "empresa",
    kind: "text",
    agentMessage: "Prazer! Qual é o nome da sua empresa?",
    placeholder: "Nome da empresa",
    required: true,
  },
  {
    id: "segmento",
    kind: "options",
    agentMessage: "Em qual segmento sua empresa atua?",
    options: [
      { value: "varejo", label: "Varejo / E-commerce" },
      { value: "servicos", label: "Serviços" },
      { value: "saude", label: "Saúde" },
      { value: "industria", label: "Indústria" },
      { value: "financeiro", label: "Financeiro" },
      { value: "outro", label: "Outro" },
    ],
    required: true,
  },
  {
    id: "tamanho-equipe",
    kind: "options",
    agentMessage: "Quantas pessoas trabalham na sua equipe hoje?",
    options: [
      { value: "1-5", label: "1 a 5" },
      { value: "6-20", label: "6 a 20" },
      { value: "21-50", label: "21 a 50" },
      { value: "50+", label: "Mais de 50" },
    ],
    required: true,
  },
  {
    id: "ferramentas",
    kind: "multi-options",
    agentMessage: "Quais ferramentas sua equipe usa no dia a dia? Selecione todas que se aplicam.",
    options: [
      { value: "whatsapp", label: "WhatsApp" },
      { value: "planilhas", label: "Planilhas (Excel/Sheets)" },
      { value: "crm", label: "CRM" },
      { value: "erp", label: "ERP" },
      { value: "email", label: "E-mail" },
      { value: "nenhuma", label: "Nenhuma ferramenta específica" },
    ],
    required: true,
  },
  {
    id: "volume-operacional",
    kind: "options",
    agentMessage: "Qual o volume aproximado de atendimentos ou pedidos por mês?",
    options: [
      { value: "ate-100", label: "Até 100" },
      { value: "101-500", label: "101 a 500" },
      { value: "501-2000", label: "501 a 2.000" },
      { value: "2000+", label: "Mais de 2.000" },
    ],
    required: true,
  },
  {
    id: "problemas-atuais",
    kind: "multi-options",
    agentMessage: "Quais desses problemas você reconhece na sua operação hoje?",
    options: [
      { value: "retrabalho", label: "Retrabalho manual" },
      { value: "atraso-resposta", label: "Atraso no atendimento" },
      { value: "erros-dados", label: "Erros de digitação/dados" },
      { value: "falta-visibilidade", label: "Falta de visibilidade dos processos" },
      { value: "equipe-sobrecarregada", label: "Equipe sobrecarregada" },
    ],
    required: true,
  },
  {
    id: "maior-gargalo",
    kind: "options",
    agentMessage: "E qual desses é o maior gargalo hoje?",
    options: [
      { value: "atendimento", label: "Atendimento ao cliente" },
      { value: "vendas", label: "Vendas / follow-up de leads" },
      { value: "operacional", label: "Backoffice / operacional" },
      { value: "financeiro", label: "Financeiro / cobranças" },
      { value: "agendamento", label: "Agendamentos" },
    ],
    required: true,
  },
  {
    id: "objetivo-principal",
    kind: "options",
    agentMessage: "Qual é o seu principal objetivo ao automatizar processos?",
    options: [
      { value: "reduzir-custos", label: "Reduzir custos operacionais" },
      { value: "ganhar-tempo", label: "Ganhar tempo da equipe" },
      { value: "escalar", label: "Escalar sem contratar" },
      { value: "melhorar-experiencia", label: "Melhorar experiência do cliente" },
    ],
    required: true,
  },
  {
    id: "urgencia",
    kind: "options",
    agentMessage: "Qual a urgência para resolver isso?",
    options: [
      { value: "imediata", label: "Imediata — preciso resolver agora" },
      { value: "1-3-meses", label: "Em 1 a 3 meses" },
      { value: "3-6-meses", label: "Em 3 a 6 meses" },
      { value: "explorando", label: "Só explorando opções" },
    ],
    required: true,
  },
  {
    id: "contato",
    kind: "contact",
    agentMessage: "Ótimo, já tenho quase tudo. Onde posso te enviar o diagnóstico?",
    helperText: "Usamos seus dados só para enviar o diagnóstico e falar sobre a proposta.",
    required: true,
  },
  {
    id: "consentimento",
    kind: "consent",
    agentMessage:
      "Antes de gerar seu diagnóstico, preciso da sua confirmação: você concorda com o uso dos seus dados conforme a LGPD para receber este diagnóstico e contato da VOLFE?",
    required: true,
  },
  {
    id: "processando",
    kind: "processing",
    agentMessage: "Perfeito! Estou analisando suas respostas e montando seu diagnóstico personalizado...",
  },
];

export function getStepIndexById(id: string): number {
  return diagnosticoSteps.findIndex((step) => step.id === id);
}
