import { cn } from "@/lib/utils";

interface LiveDotProps {
  className?: string;
  color?: "electric" | "highlight" | "pulse";
}

const COLOR_MAP = {
  electric: "bg-electric",
  highlight: "bg-highlight",
  pulse: "bg-pulse",
} as const;

export function LiveDot({ className, color = "highlight" }: LiveDotProps) {
  return (
    <span
      className={cn("relative flex size-1.5", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
          COLOR_MAP[color]
        )}
      />
      <span
        className={cn(
          "relative inline-flex size-1.5 rounded-full",
          COLOR_MAP[color]
        )}
      />
    </span>
  );
}
