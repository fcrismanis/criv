"use client";

import * as React from "react";
import { Activity } from "lucide-react";

import { LiveDot } from "@/components/ui/live-dot";
import { cn } from "@/lib/utils";

const EVENTS = [
  "Agente analisando novo diagnóstico…",
  "Webhook recebido · CRM sincronizado",
  "Fila de automações: 3 em execução",
  "Integração WhatsApp conectada",
  "Evento processado em 184ms",
  "Lead qualificado automaticamente",
  "Sincronização com agenda concluída",
  "4 automações ativas neste instante",
];

const ROTATE_MS = 4200;

export function SystemPulse() {
  const [index, setIndex] = React.useState(0);
  const [visible, setVisible] = React.useState(true);
  const [pastHero, setPastHero] = React.useState(false);

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setVisible(false);
      const timeout = window.setTimeout(() => {
        setIndex((current) => (current + 1) % EVENTS.length);
        setVisible(true);
      }, 250);
      return () => window.clearTimeout(timeout);
    }, ROTATE_MS);

    return () => window.clearInterval(interval);
  }, []);

  React.useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "pointer-events-none fixed bottom-4 left-4 z-30 hidden transition-opacity duration-300 sm:block",
        pastHero ? "opacity-100" : "opacity-0"
      )}
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/70 px-3 py-1.5 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] backdrop-blur-sm">
        <Activity className="size-3 text-muted-foreground/70" />
        <LiveDot color="highlight" />
        <span
          className={cn(
            "font-mono text-[11px] tracking-tight text-muted-foreground/80 transition-opacity duration-300",
            visible ? "opacity-100" : "opacity-0"
          )}
        >
          {EVENTS[index]}
        </span>
      </div>
    </div>
  );
}
