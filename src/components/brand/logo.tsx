import * as React from "react";

import { cn } from "@/lib/utils";

interface LogoProps {
  /** Altura do símbolo (mark) em px. O texto e o gap escalam junto. */
  size?: number;
  /** Layout do lockup. */
  variant?: "mark" | "horizontal" | "stacked";
  /** Remove o gradiente Electric/Pulse/Highlight, usa 1 cor sólida (currentColor). */
  monochrome?: boolean;
  /** Anima o traço se desenhando e os nós acendendo em sequência, uma vez, no mount. */
  animated?: boolean;
  /** Força mostrar/esconder o wordmark "CRIV", independente do variant. */
  showText?: boolean;
  className?: string;
}

/**
 * Símbolo Flow Graph: 3 nós em diagonal ascendente (N1 → N2 dominante → N3),
 * geometria fixa em grid 24×24. Ver /branding e BRAND.md para a especificação completa.
 */
export function Logo({
  size = 24,
  variant = "horizontal",
  monochrome = false,
  animated = false,
  showText,
  className,
}: LogoProps) {
  const gradientId = React.useId();
  const shouldShowText = showText ?? variant !== "mark";
  const stacked = variant === "stacked";

  const mark = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(animated && "logo-mark-animated")}
    >
      {!monochrome && (
        <defs>
          <linearGradient
            id={gradientId}
            x1="4"
            y1="16"
            x2="20"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>
        </defs>
      )}
      <path
        d="M4 16 L12 10 L20 4"
        stroke={monochrome ? "currentColor" : `url(#${gradientId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className={cn(animated && "logo-mark-animated-path")}
      />
      <circle
        cx="4"
        cy="16"
        r="1.6"
        fill={monochrome ? "currentColor" : "#2563eb"}
        className={cn(animated && "logo-mark-animated-node")}
        style={animated ? { animationDelay: "0ms" } : undefined}
      />
      <circle
        cx="12"
        cy="10"
        r="2.6"
        fill={monochrome ? "currentColor" : "#6366f1"}
        className={cn(animated && "logo-mark-animated-node")}
        style={animated ? { animationDelay: "180ms" } : undefined}
      />
      <circle
        cx="20"
        cy="4"
        r="1.9"
        fill={monochrome ? "currentColor" : "#0ea5e9"}
        className={cn(animated && "logo-mark-animated-node")}
        style={animated ? { animationDelay: "320ms" } : undefined}
      />
    </svg>
  );

  if (!shouldShowText) {
    return <span className={cn("inline-flex shrink-0", className)}>{mark}</span>;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center text-foreground",
        stacked ? "flex-col gap-1.5" : "flex-row gap-2",
        className
      )}
    >
      {mark}
      <span
        className="font-semibold tracking-tight leading-none"
        style={{ fontSize: size * 0.625 }}
      >
        CRIV
      </span>
    </span>
  );
}
