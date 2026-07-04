import { getOpenAIClient, OPENAI_MODEL } from "@/lib/openai/client";
import type { DiagnosticoAnswers } from "@/types/diagnostico";
import type {
  DiagnosticoAutomation,
  DiagnosticoBeforeAfter,
  DiagnosticoMetric,
  DiagnosticoOpportunity,
  DiagnosticoResult,
  DiagnosticoRoadmapPhase,
} from "@/lib/diagnostico-result";

const SYSTEM_PROMPT = `Você é um consultor sênior de automação e IA da CRIV Tecnologia.
Analise as respostas de um diagnóstico de automação preenchido por um lead e gere um
relatório estruturado, realista e específico para o negócio descrito — nada genérico.
Valores de horas e economia devem ser plausíveis para o porte e volume informados.
Escreva em português do Brasil, tom consultivo e direto.
Responda apenas com o JSON no formato definido pelo schema.`;

const RESPONSE_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: [
    "resumoExecutivo",
    "score",
    "metrics",
    "opportunities",
    "automations",
    "roi",
    "beforeAfter",
    "roadmap",
    "proximosPassos",
  ],
  properties: {
    resumoExecutivo: {
      type: "string",
      description: "Resumo executivo do diagnóstico, 2 a 4 frases.",
    },
    score: {
      type: "integer",
      minimum: 0,
      maximum: 100,
      description: "Score de maturidade de automação de 0 a 100.",
    },
    metrics: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "value", "hint"],
        properties: {
          label: { type: "string" },
          value: { type: "string" },
          hint: { type: "string" },
        },
      },
    },
    opportunities: {
      type: "array",
      minItems: 2,
      maxItems: 3,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "description", "impact"],
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          impact: { type: "string", enum: ["Alto", "Médio", "Baixo"] },
        },
      },
    },
    automations: {
      type: "array",
      minItems: 2,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "description", "timeframe"],
        properties: {
          title: { type: "string" },
          description: { type: "string" },
          timeframe: { type: "string" },
        },
      },
    },
    roi: {
      type: "object",
      additionalProperties: false,
      required: ["hoursPerMonth", "savingsPerMonth", "paybackMonths"],
      properties: {
        hoursPerMonth: { type: "integer", minimum: 0 },
        savingsPerMonth: { type: "integer", minimum: 0 },
        paybackMonths: { type: "integer", minimum: 1 },
      },
    },
    beforeAfter: {
      type: "array",
      minItems: 3,
      maxItems: 3,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["label", "before", "after", "unit", "formatType"],
        properties: {
          label: { type: "string" },
          before: { type: "number" },
          after: { type: "number" },
          unit: { type: "string" },
          formatType: { type: "string", enum: ["horas", "moeda"] },
        },
      },
    },
    roadmap: {
      type: "array",
      minItems: 3,
      maxItems: 4,
      items: {
        type: "object",
        additionalProperties: false,
        required: ["phase", "title", "description"],
        properties: {
          phase: { type: "string" },
          title: { type: "string" },
          description: { type: "string" },
        },
      },
    },
    proximosPassos: {
      type: "array",
      minItems: 2,
      maxItems: 4,
      items: { type: "string" },
    },
  },
} as const;

type OpenAIDiagnosticoPayload = {
  resumoExecutivo: string;
  score: number;
  metrics: DiagnosticoMetric[];
  opportunities: DiagnosticoOpportunity[];
  automations: DiagnosticoAutomation[];
  roi: DiagnosticoResult["roi"];
  beforeAfter: DiagnosticoBeforeAfter[];
  roadmap: DiagnosticoRoadmapPhase[];
  proximosPassos: string[];
};

function buildUserPrompt(answers: DiagnosticoAnswers): string {
  return JSON.stringify(
    {
      empresa: answers.empresa,
      segmento: answers.segmento,
      tamanhoEquipe: answers.tamanhoEquipe,
      ferramentas: answers.ferramentas,
      volumeOperacional: answers.volumeOperacional,
      problemasAtuais: answers.problemasAtuais,
      maiorGargalo: answers.maiorGargalo,
      objetivoPrincipal: answers.objetivoPrincipal,
      urgencia: answers.urgencia,
    },
    null,
    2
  );
}

const VALID_IMPACT = new Set(["Alto", "Médio", "Baixo"]);
const VALID_FORMAT_TYPE = new Set(["horas", "moeda"]);

function isValidPayload(value: unknown): value is OpenAIDiagnosticoPayload {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;

  if (typeof v.resumoExecutivo !== "string") return false;
  if (typeof v.score !== "number") return false;
  if (!Array.isArray(v.metrics) || v.metrics.length === 0) return false;
  if (!Array.isArray(v.opportunities) || v.opportunities.length === 0) return false;
  if (!Array.isArray(v.automations) || v.automations.length === 0) return false;
  if (!Array.isArray(v.beforeAfter) || v.beforeAfter.length === 0) return false;
  if (!Array.isArray(v.roadmap) || v.roadmap.length === 0) return false;
  if (!Array.isArray(v.proximosPassos) || v.proximosPassos.length === 0) return false;

  const roi = v.roi as Record<string, unknown> | undefined;
  if (
    !roi ||
    typeof roi.hoursPerMonth !== "number" ||
    typeof roi.savingsPerMonth !== "number" ||
    typeof roi.paybackMonths !== "number"
  ) {
    return false;
  }

  const opportunitiesValid = (v.opportunities as unknown[]).every(
    (o) =>
      o &&
      typeof (o as Record<string, unknown>).title === "string" &&
      typeof (o as Record<string, unknown>).description === "string" &&
      VALID_IMPACT.has((o as Record<string, unknown>).impact as string)
  );
  if (!opportunitiesValid) return false;

  const beforeAfterValid = (v.beforeAfter as unknown[]).every(
    (b) =>
      b &&
      typeof (b as Record<string, unknown>).label === "string" &&
      typeof (b as Record<string, unknown>).before === "number" &&
      typeof (b as Record<string, unknown>).after === "number" &&
      typeof (b as Record<string, unknown>).unit === "string" &&
      VALID_FORMAT_TYPE.has((b as Record<string, unknown>).formatType as string)
  );
  if (!beforeAfterValid) return false;

  return true;
}

/**
 * Gera diagnóstico via OpenAI. Retorna null se não configurado, resposta
 * inválida ou qualquer falha — chamador deve cair no fallback mock.
 */
export async function gerarDiagnosticoComOpenAI(
  answers: DiagnosticoAnswers
): Promise<DiagnosticoResult | null> {
  const client = getOpenAIClient();
  if (!client) return null;

  try {
    const completion = await client.chat.completions.create({
      model: OPENAI_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: buildUserPrompt(answers) },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "diagnostico_criv",
          strict: true,
          schema: RESPONSE_JSON_SCHEMA,
        },
      },
      temperature: 0.4,
      max_tokens: 2000,
    });

    const raw = completion.choices[0]?.message?.content;
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!isValidPayload(parsed)) {
      console.warn("[openai] resposta fora do formato esperado, usando fallback mock.");
      return null;
    }

    return {
      metrics: parsed.metrics,
      opportunities: parsed.opportunities.slice(0, 3),
      automations: parsed.automations.slice(0, 4),
      roi: parsed.roi,
      score: Math.max(0, Math.min(100, Math.round(parsed.score))),
      beforeAfter: parsed.beforeAfter,
      roadmap: parsed.roadmap.slice(0, 4),
      resumoExecutivo: parsed.resumoExecutivo,
      proximosPassos: parsed.proximosPassos,
    };
  } catch (error) {
    console.warn(
      "[openai] falha ao gerar diagnóstico:",
      error instanceof Error ? error.message : error
    );
    return null;
  }
}
