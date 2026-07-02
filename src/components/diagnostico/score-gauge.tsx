"use client";

import * as React from "react";

import { AnimatedNumber } from "@/components/diagnostico/animated-number";

const RADIUS = 70;
const CIRCUMFERENCE = Math.PI * RADIUS;

function scoreLabel(score: number): string {
  if (score >= 80) return "Alto potencial";
  if (score >= 60) return "Bom potencial";
  return "Potencial inicial";
}

export function ScoreGauge({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const [filled, setFilled] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setFilled(true), 50);
    return () => window.clearTimeout(timer);
  }, []);

  const offset = CIRCUMFERENCE - ((filled ? clamped : 0) / 100) * CIRCUMFERENCE;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        viewBox="0 0 160 90"
        className="w-full max-w-[220px]"
        role="img"
        aria-label={`Score de automação: ${clamped} de 100`}
      >
        <path
          d="M 10 80 A 70 70 0 0 1 150 80"
          fill="none"
          stroke="var(--border)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M 10 80 A 70 70 0 0 1 150 80"
          fill="none"
          stroke="url(#score-gradient)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="score-gradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--electric)" />
            <stop offset="100%" stopColor="var(--highlight)" />
          </linearGradient>
        </defs>
        <text
          x="80"
          y="68"
          textAnchor="middle"
          fontSize="34"
          fontWeight="600"
          fill="var(--foreground)"
        >
          <AnimatedNumber value={clamped} duration={1200} />
        </text>
        <text
          x="80"
          y="84"
          textAnchor="middle"
          fontSize="10"
          fill="var(--muted-foreground)"
        >
          / 100
        </text>
      </svg>
      <p className="text-sm font-medium text-highlight">{scoreLabel(clamped)}</p>
    </div>
  );
}
