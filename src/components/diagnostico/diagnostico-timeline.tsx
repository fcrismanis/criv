import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { StepId } from "@/types/diagnostico";

const PHASES: { label: string; steps: StepId[] }[] = [
  { label: "Perfil", steps: ["boas-vindas", "nome", "empresa", "segmento", "tamanho-equipe"] },
  { label: "Operação", steps: ["ferramentas", "volume-operacional", "problemas-atuais", "maior-gargalo"] },
  { label: "Objetivo", steps: ["objetivo-principal", "urgencia"] },
  { label: "Contato", steps: ["contato", "consentimento", "processando"] },
];

function getPhaseIndex(stepId: StepId): number {
  const index = PHASES.findIndex((phase) => phase.steps.includes(stepId));
  return index === -1 ? 0 : index;
}

type DiagnosticoTimelineProps = {
  currentStepId: StepId;
};

export function DiagnosticoTimeline({ currentStepId }: DiagnosticoTimelineProps) {
  const currentPhase = getPhaseIndex(currentStepId);
  const isFinishing = currentStepId === "processando";

  return (
    <ol className="flex w-full items-center" aria-label="Progresso do diagnóstico">
      {PHASES.map((phase, index) => {
        const isDone = index < currentPhase || (isFinishing && index <= currentPhase);
        const isCurrent = index === currentPhase && !isDone;

        return (
          <li key={phase.label} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-colors",
                  isDone
                    ? "border-electric bg-electric text-white"
                    : isCurrent
                      ? "border-electric bg-electric/10 text-electric status-pulse"
                      : "border-border bg-card text-muted-foreground"
                )}
              >
                {isDone ? <Check className="size-3.5" aria-hidden="true" /> : index + 1}
              </span>
              <span
                className={cn(
                  "text-[11px] font-medium uppercase tracking-wide",
                  isDone || isCurrent ? "text-foreground" : "text-muted-foreground/60"
                )}
              >
                {phase.label}
              </span>
            </div>

            {index < PHASES.length - 1 && (
              <span
                className={cn(
                  "mx-2 h-px flex-1 -translate-y-2.5 transition-colors",
                  index < currentPhase ? "bg-electric" : "bg-border"
                )}
                aria-hidden="true"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
