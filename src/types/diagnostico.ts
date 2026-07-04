export type StepId =
  | "boas-vindas"
  | "nome"
  | "empresa"
  | "segmento"
  | "tamanho-equipe"
  | "ferramentas"
  | "volume-operacional"
  | "problemas-atuais"
  | "maior-gargalo"
  | "objetivo-principal"
  | "urgencia"
  | "contato"
  | "consentimento"
  | "processando";

export type StepKind = "intro" | "text" | "options" | "multi-options" | "contact" | "consent" | "processing";

export type StepOption = {
  value: string;
  label: string;
  description?: string;
};

export type DiagnosticoStep = {
  id: StepId;
  kind: StepKind;
  agentMessage: string;
  helperText?: string;
  placeholder?: string;
  options?: StepOption[];
  required?: boolean;
};

export type DiagnosticoAnswers = {
  nome?: string;
  empresa?: string;
  segmento?: string;
  tamanhoEquipe?: string;
  ferramentas?: string[];
  volumeOperacional?: string;
  problemasAtuais?: string[];
  maiorGargalo?: string;
  objetivoPrincipal?: string;
  urgencia?: string;
  email?: string;
  whatsapp?: string;
  consentimentoLgpd?: boolean;
};

export type DiagnosticoState = {
  stepIndex: number;
  answers: DiagnosticoAnswers;
  completedAt?: string;
  /** Resultado gerado (OpenAI ou mock) preservado localmente quando não há Supabase configurado. */
  resultado?: import("@/lib/diagnostico-result").DiagnosticoResult;
};

export type ChatMessageRole = "agent" | "user";

export type ChatMessage = {
  id: string;
  role: ChatMessageRole;
  content: string;
};
