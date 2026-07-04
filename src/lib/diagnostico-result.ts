import type { DiagnosticoAnswers } from "@/types/diagnostico";

export type DiagnosticoMetric = {
  label: string;
  value: string;
  hint: string;
};

export type DiagnosticoOpportunity = {
  title: string;
  description: string;
  impact: "Alto" | "Médio" | "Baixo";
};

export type DiagnosticoAutomation = {
  title: string;
  description: string;
  timeframe: string;
};

export type DiagnosticoRoadmapPhase = {
  phase: string;
  title: string;
  description: string;
};

export type DiagnosticoBeforeAfterFormat = "horas" | "moeda";

export type DiagnosticoBeforeAfter = {
  label: string;
  before: number;
  after: number;
  unit: string;
  formatType: DiagnosticoBeforeAfterFormat;
};

export function formatBeforeAfterValue(value: number, formatType: DiagnosticoBeforeAfterFormat): string {
  return formatType === "moeda" ? `R$ ${value.toLocaleString("pt-BR")}` : `${value}h`;
}

export type DiagnosticoResult = {
  metrics: DiagnosticoMetric[];
  opportunities: DiagnosticoOpportunity[];
  automations: DiagnosticoAutomation[];
  roi: {
    hoursPerMonth: number;
    savingsPerMonth: number;
    paybackMonths: number;
  };
  score: number;
  beforeAfter: DiagnosticoBeforeAfter[];
  roadmap: DiagnosticoRoadmapPhase[];
  /** Preenchidos quando o resultado vem do OpenAI; ausentes no mock. */
  resumoExecutivo?: string;
  proximosPassos?: string[];
};

const TEAM_SIZE_MULTIPLIER: Record<string, number> = {
  "1-5": 1,
  "6-20": 2.2,
  "21-50": 4,
  "50+": 7,
};

const VOLUME_MULTIPLIER: Record<string, number> = {
  "ate-100": 1,
  "101-500": 1.6,
  "501-2000": 2.4,
  "2000+": 3.5,
};

const GARGALO_OPPORTUNITY: Record<string, DiagnosticoOpportunity> = {
  atendimento: {
    title: "Atendimento inicial automatizado",
    description: "Um agente conversacional pode responder às dúvidas mais comuns e qualificar leads antes de chegar à equipe.",
    impact: "Alto",
  },
  vendas: {
    title: "Follow-up automático de leads",
    description: "Sequências automáticas garantem que nenhum lead esfrie por falta de resposta.",
    impact: "Alto",
  },
  operacional: {
    title: "Automação de backoffice",
    description: "Tarefas repetitivas de processamento e conferência de dados podem rodar sem intervenção manual.",
    impact: "Médio",
  },
  financeiro: {
    title: "Cobrança e conciliação automatizadas",
    description: "Lembretes de pagamento e conciliação financeira automáticos reduzem inadimplência e retrabalho.",
    impact: "Alto",
  },
  agendamento: {
    title: "Agendamento sem fricção",
    description: "Confirmação, remarcação e lembretes automáticos reduzem faltas e trabalho manual de agenda.",
    impact: "Médio",
  },
};

const PROBLEMA_AUTOMATION: Record<string, DiagnosticoAutomation> = {
  retrabalho: {
    title: "Padronização de fluxos repetitivos",
    description: "Automação de tarefas manuais recorrentes com validação de dados.",
    timeframe: "2 a 4 semanas",
  },
  "atraso-resposta": {
    title: "Resposta automática inicial",
    description: "Agente de atendimento cobre o primeiro contato 24/7.",
    timeframe: "1 a 3 semanas",
  },
  "erros-dados": {
    title: "Validação automática de dados",
    description: "Checagens automáticas antes de dados entrarem no sistema.",
    timeframe: "2 a 3 semanas",
  },
  "falta-visibilidade": {
    title: "Dashboard operacional em tempo real",
    description: "Painel centralizado com status dos processos-chave.",
    timeframe: "3 a 5 semanas",
  },
  "equipe-sobrecarregada": {
    title: "Automação de tarefas de baixo valor",
    description: "Libera a equipe para atividades estratégicas.",
    timeframe: "2 a 4 semanas",
  },
};

function fallbackAutomation(): DiagnosticoAutomation {
  return {
    title: "Diagnóstico de processos guiado",
    description: "Mapeamento das rotinas atuais para identificar os primeiros pontos de automação.",
    timeframe: "1 a 2 semanas",
  };
}

export function buildDiagnosticoResult(answers: DiagnosticoAnswers): DiagnosticoResult {
  const teamMultiplier = TEAM_SIZE_MULTIPLIER[answers.tamanhoEquipe ?? "1-5"] ?? 1;
  const volumeMultiplier = VOLUME_MULTIPLIER[answers.volumeOperacional ?? "ate-100"] ?? 1;

  const baseHours = 8 * teamMultiplier * (0.6 + volumeMultiplier * 0.2);
  const hoursPerMonth = Math.round(baseHours);
  const hourlyRate = 45;
  const savingsPerMonth = Math.round(hoursPerMonth * hourlyRate);
  const paybackMonths = Math.max(1, Math.round(12 / (volumeMultiplier + teamMultiplier)));

  const opportunities: DiagnosticoOpportunity[] = [];
  const primaryOpportunity = answers.maiorGargalo
    ? GARGALO_OPPORTUNITY[answers.maiorGargalo]
    : undefined;
  if (primaryOpportunity) opportunities.push(primaryOpportunity);

  Object.entries(GARGALO_OPPORTUNITY).forEach(([key, opportunity]) => {
    if (key !== answers.maiorGargalo && opportunities.length < 3) {
      opportunities.push(opportunity);
    }
  });

  const automations: DiagnosticoAutomation[] = (answers.problemasAtuais ?? [])
    .map((problema) => PROBLEMA_AUTOMATION[problema])
    .filter((item): item is DiagnosticoAutomation => Boolean(item));

  if (automations.length === 0) automations.push(fallbackAutomation());

  const automationCoverage = Math.min(1, automations.length / 4);
  const reductionFactor = 0.25 + automationCoverage * 0.1;
  const score = Math.max(
    35,
    Math.min(
      97,
      Math.round(
        40 + teamMultiplier * 4 + volumeMultiplier * 8 + automations.length * 3
      )
    )
  );

  const beforeAfter: DiagnosticoBeforeAfter[] = [
    {
      label: "Horas manuais / mês",
      before: hoursPerMonth,
      after: Math.round(hoursPerMonth * reductionFactor),
      unit: "h",
      formatType: "horas",
    },
    {
      label: "Custo operacional / mês",
      before: savingsPerMonth,
      after: Math.round(savingsPerMonth * reductionFactor),
      unit: "R$",
      formatType: "moeda",
    },
    {
      label: "Tempo médio de resposta",
      before: 24,
      after: 2,
      unit: "h",
      formatType: "horas",
    },
  ];

  const roadmap: DiagnosticoRoadmapPhase[] = [
    {
      phase: "Semana 1-2",
      title: "Diagnóstico e mapeamento",
      description: "Mapeamento detalhado dos processos e definição de prioridades de automação.",
    },
    {
      phase: "Semana 3-4",
      title: automations[0]?.title ?? "Primeira automação",
      description: automations[0]?.description ?? "Implementação da primeira automação de maior impacto.",
    },
    {
      phase: "Semana 5-8",
      title: "Expansão das automações",
      description: "Rollout das demais automações identificadas e ajustes com base nos resultados iniciais.",
    },
    {
      phase: "Mês 3+",
      title: "Otimização contínua",
      description: "Acompanhamento de métricas, ajustes finos e novas oportunidades de automação.",
    },
  ];

  const metrics: DiagnosticoMetric[] = [
    {
      label: "Horas recuperadas / mês",
      value: `${hoursPerMonth}h`,
      hint: "Estimativa com base no tamanho da equipe e volume operacional",
    },
    {
      label: "Economia estimada / mês",
      value: `R$ ${savingsPerMonth.toLocaleString("pt-BR")}`,
      hint: "Considerando custo médio de hora operacional",
    },
    {
      label: "Retorno estimado",
      value: `${paybackMonths} ${paybackMonths === 1 ? "mês" : "meses"}`,
      hint: "Tempo médio para o investimento se pagar",
    },
  ];

  return {
    metrics,
    opportunities: opportunities.slice(0, 3),
    automations: automations.slice(0, 4),
    roi: { hoursPerMonth, savingsPerMonth, paybackMonths },
    score,
    beforeAfter,
    roadmap,
  };
}
