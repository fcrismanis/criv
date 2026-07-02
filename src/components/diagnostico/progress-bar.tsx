type ProgressBarProps = {
  stepIndex: number;
  totalSteps: number;
  progress: number;
};

export function ProgressBar({ stepIndex, totalSteps, progress }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
        <span>
          Etapa {Math.min(stepIndex + 1, totalSteps)} de {totalSteps}
        </span>
        <span>{progress}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progresso do diagnóstico"
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-electric to-pulse transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
