import { formatBeforeAfterValue, type DiagnosticoBeforeAfter } from "@/lib/diagnostico-result";

const CHART_WIDTH = 100;

export function BeforeAfterChart({ item }: { item: DiagnosticoBeforeAfter }) {
  const max = Math.max(item.before, item.after, 1);
  const beforeWidth = (item.before / max) * CHART_WIDTH;
  const afterWidth = (item.after / max) * CHART_WIDTH;
  const reduction = item.before > 0 ? Math.round((1 - item.after / item.before) * 100) : 0;

  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{item.label}</span>
        {reduction > 0 && (
          <span className="rounded-full bg-highlight/10 px-2 py-0.5 text-xs font-medium text-highlight">
            -{reduction}%
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs text-muted-foreground">Antes</span>
          <svg viewBox={`0 0 ${CHART_WIDTH} 10`} className="h-2.5 w-full" preserveAspectRatio="none">
            <rect x="0" y="0" width={CHART_WIDTH} height="10" rx="5" fill="var(--secondary)" />
            <rect x="0" y="0" width={beforeWidth} height="10" rx="5" fill="var(--muted-foreground)" />
          </svg>
          <span className="w-20 shrink-0 text-right text-xs text-muted-foreground">
            {formatBeforeAfterValue(item.before, item.formatType)}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="w-12 shrink-0 text-xs text-muted-foreground">Depois</span>
          <svg viewBox={`0 0 ${CHART_WIDTH} 10`} className="h-2.5 w-full" preserveAspectRatio="none">
            <rect x="0" y="0" width={CHART_WIDTH} height="10" rx="5" fill="var(--secondary)" />
            <rect x="0" y="0" width={afterWidth} height="10" rx="5" fill="var(--highlight)" />
          </svg>
          <span className="w-20 shrink-0 text-right text-xs font-medium text-highlight">
            {formatBeforeAfterValue(item.after, item.formatType)}
          </span>
        </div>
      </div>
    </div>
  );
}
