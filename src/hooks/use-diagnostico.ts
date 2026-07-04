"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { diagnosticoSteps } from "@/config/diagnostico";
import { diagnosticoStore } from "@/lib/diagnostico-store";
import type { ChatMessage, DiagnosticoAnswers } from "@/types/diagnostico";

export const PROCESSING_DELAY_MS = 3200;

function buildHistoryMessages(stepIndex: number, answers: DiagnosticoAnswers): ChatMessage[] {
  const messages: ChatMessage[] = [];
  for (let i = 0; i <= stepIndex && i < diagnosticoSteps.length; i += 1) {
    const step = diagnosticoSteps[i];
    messages.push({ id: `${step.id}-agent`, role: "agent", content: step.agentMessage });
    if (i < stepIndex) {
      const summary = summarizeAnswer(step.id, answers);
      if (summary) messages.push({ id: `${step.id}-user`, role: "user", content: summary });
    }
  }
  return messages;
}

function summarizeAnswer(stepId: string, answers: DiagnosticoAnswers): string | null {
  switch (stepId) {
    case "nome":
      return answers.nome ?? null;
    case "empresa":
      return answers.empresa ?? null;
    case "segmento":
      return answers.segmento ?? null;
    case "tamanho-equipe":
      return answers.tamanhoEquipe ?? null;
    case "ferramentas":
      return answers.ferramentas?.join(", ") ?? null;
    case "volume-operacional":
      return answers.volumeOperacional ?? null;
    case "problemas-atuais":
      return answers.problemasAtuais?.join(", ") ?? null;
    case "maior-gargalo":
      return answers.maiorGargalo ?? null;
    case "objetivo-principal":
      return answers.objetivoPrincipal ?? null;
    case "urgencia":
      return answers.urgencia ?? null;
    case "contato":
      return [answers.email, answers.whatsapp].filter(Boolean).join(" · ") || null;
    case "consentimento":
      return answers.consentimentoLgpd ? "Consentimento confirmado" : null;
    default:
      return null;
  }
}

export function useDiagnostico() {
  const router = useRouter();
  const [error, setError] = React.useState<string | null>(null);

  const state = React.useSyncExternalStore(
    diagnosticoStore.subscribe,
    diagnosticoStore.getSnapshot,
    diagnosticoStore.getServerSnapshot
  );
  const { stepIndex, answers } = state;
  const currentStep = diagnosticoSteps[stepIndex];
  const totalSteps = diagnosticoSteps.length;
  const progress = Math.round(((stepIndex + 1) / totalSteps) * 100);
  const canGoBack = stepIndex > 0 && currentStep.kind !== "processing";

  const messages = React.useMemo(
    () => buildHistoryMessages(stepIndex, answers),
    [stepIndex, answers]
  );

  const goBack = React.useCallback(() => {
    setError(null);
    diagnosticoStore.set({
      ...diagnosticoStore.getSnapshot(),
      stepIndex: Math.max(0, diagnosticoStore.getSnapshot().stepIndex - 1),
    });
  }, []);

  const submitAnswer = React.useCallback((partial: Partial<DiagnosticoAnswers>) => {
    setError(null);
    const current = diagnosticoStore.getSnapshot();
    diagnosticoStore.set({
      stepIndex: Math.min(diagnosticoSteps.length - 1, current.stepIndex + 1),
      answers: { ...current.answers, ...partial },
    });
  }, []);

  const startProcessing = React.useCallback(() => {
    const timer = window.setTimeout(async () => {
      const current = diagnosticoStore.getSnapshot();
      diagnosticoStore.set({ ...current, completedAt: new Date().toISOString() });

      try {
        const response = await fetch("/api/diagnostico/gerar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ answers: current.answers }),
        });
        if (response.ok) {
          const body = await response.json();
          if (body?.id) {
            router.push(`/diagnostico/resultado?id=${body.id}`);
            return;
          }
          if (body?.resultado) {
            diagnosticoStore.set({ ...diagnosticoStore.getSnapshot(), resultado: body.resultado });
            router.push("/diagnostico/resultado?mock=true");
            return;
          }
        }
      } catch {
        // OpenAI/Supabase indisponíveis — segue no fallback local abaixo.
      }
      router.push("/diagnostico/resultado?mock=true");
    }, PROCESSING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [router]);

  const reset = React.useCallback(() => {
    setError(null);
    diagnosticoStore.reset();
  }, []);

  return {
    currentStep,
    stepIndex,
    totalSteps,
    progress,
    answers,
    messages,
    error,
    setError,
    canGoBack,
    goBack,
    submitAnswer,
    startProcessing,
    reset,
  };
}
