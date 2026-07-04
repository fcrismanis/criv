import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;

export const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

let client: OpenAI | null = null;

export function isOpenAIConfigured(): boolean {
  return Boolean(apiKey);
}

/**
 * Cliente server-only — nunca importar em código client-side
 * (OPENAI_API_KEY não tem prefixo NEXT_PUBLIC_).
 */
export function getOpenAIClient(): OpenAI | null {
  if (!isOpenAIConfigured()) return null;
  if (!client) {
    client = new OpenAI({ apiKey });
  }
  return client;
}
