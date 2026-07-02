import { Check } from "lucide-react";

import { cn } from "@/lib/utils";
import type { StepOption } from "@/types/diagnostico";

type OptionCardProps = {
  option: StepOption;
  selected: boolean;
  multi?: boolean;
  onSelect: (value: string) => void;
};

export function OptionCard({ option, selected, multi = false, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      onClick={() => onSelect(option.value)}
      className={cn(
        "flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors sm:text-base",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        selected
          ? "border-electric bg-electric/10 text-foreground"
          : "border-border bg-card text-foreground hover:border-electric/50 hover:bg-accent"
      )}
    >
      <span>
        {option.label}
        {option.description && (
          <span className="block text-xs font-normal text-muted-foreground">
            {option.description}
          </span>
        )}
      </span>
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-full border",
          multi ? "rounded-md" : "rounded-full",
          selected
            ? "border-electric bg-electric text-white"
            : "border-border bg-transparent"
        )}
        aria-hidden="true"
      >
        {selected && <Check className="size-3.5" />}
      </span>
    </button>
  );
}
