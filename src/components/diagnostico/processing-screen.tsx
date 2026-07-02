"use client";

import * as React from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { PROCESSING_DELAY_MS } from "@/hooks/use-diagnostico";

const PROCESSING_ITEMS = [
  "Analisando respostas",
  "Identificando gargalos",
  "Calculando ROI",
  "Gerando oportunidades",
  "Preparando relatório",
];

const STEP_DELAY_MS = PROCESSING_DELAY_MS / (PROCESSING_ITEMS.length + 0.5);

export function ProcessingScreen() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  React.useEffect(() => {
    const timers = PROCESSING_ITEMS.map((_, index) =>
      window.setTimeout(() => setActiveIndex(index + 1), (index + 1) * STEP_DELAY_MS)
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const statusLabel = PROCESSING_ITEMS[Math.min(activeIndex, PROCESSING_ITEMS.length - 1)];
  const progress = Math.min(100, Math.round((activeIndex / PROCESSING_ITEMS.length) * 100));

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-border bg-card/60 p-6">
      <div className="flex items-center gap-3 text-foreground" aria-live="polite">
        <Loader2 className="size-5 shrink-0 animate-spin text-electric" aria-hidden="true" />
        <span className="font-medium">{statusLabel}...</span>
        <span className="ml-auto flex gap-1" aria-hidden="true">
          <span className="size-1.5 rounded-full bg-electric animate-typing-dot" style={{ animationDelay: "0ms" }} />
          <span
            className="size-1.5 rounded-full bg-electric animate-typing-dot"
            style={{ animationDelay: "160ms" }}
          />
          <span
            className="size-1.5 rounded-full bg-electric animate-typing-dot"
            style={{ animationDelay: "320ms" }}
          />
        </span>
      </div>

      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso da análise"
        className="h-1.5 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-electric to-pulse transition-[width] ease-linear"
          style={{ width: `${progress}%`, transitionDuration: `${STEP_DELAY_MS}ms` }}
        />
      </div>

      <ul className="flex flex-col gap-3">
        {PROCESSING_ITEMS.map((item, index) => (
          <li
            key={item}
            className={cn(
              "flex items-center gap-2.5 text-sm transition-colors duration-300",
              index < activeIndex ? "text-foreground" : "text-muted-foreground/50"
            )}
          >
            <CheckCircle2
              className={cn(
                "size-4 shrink-0 transition-colors duration-300",
                index < activeIndex ? "text-highlight" : "text-muted-foreground/30"
              )}
              aria-hidden="true"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
