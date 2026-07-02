import type { DiagnosticoRoadmapPhase } from "@/lib/diagnostico-result";

export function RoadmapTimeline({ phases }: { phases: DiagnosticoRoadmapPhase[] }) {
  return (
    <ol className="relative flex flex-col gap-6 sm:gap-8">
      <div
        className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-electric via-pulse to-highlight/40 sm:left-[7px]"
        aria-hidden="true"
      />
      {phases.map((phase, index) => (
        <li key={phase.phase} className="relative flex gap-4 pl-0">
          <span className="relative z-10 mt-1.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2 border-electric bg-background">
            <span className="size-1.5 rounded-full bg-electric" aria-hidden="true" />
          </span>
          <div className="-mt-0.5 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                {phase.phase}
              </span>
              {index === 0 && (
                <span className="text-xs font-medium text-highlight">Próximo passo</span>
              )}
            </div>
            <p className="mt-1.5 text-sm font-semibold">{phase.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {phase.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
