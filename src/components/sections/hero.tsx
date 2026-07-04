import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Database,
  Mail,
  MessageSquare,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const runningAgents = [
  {
    name: "Agente de Triagem",
    task: "Classificando 42 e-mails novos",
    progress: "85%",
    done: false,
  },
  {
    name: "Agente Financeiro",
    task: "Conciliando extrato bancário",
    progress: "60%",
    done: false,
  },
  {
    name: "Agente de Relatórios",
    task: "Relatório semanal gerado",
    progress: "100%",
    done: true,
  },
];

const integrations = [Mail, MessageSquare, Database, Users];

const liveStats = [
  { label: "Processos mapeados", value: "12" },
  { label: "Horas/semana", value: "18h" },
  { label: "Automação", value: "76%" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 45% at 80% 15%, color-mix(in oklab, var(--electric) 9%, transparent), transparent), radial-gradient(45% 40% at 15% 90%, color-mix(in oklab, var(--pulse) 6%, transparent), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-32">
        <div className="animate-fade-up flex flex-col items-start gap-7 text-left">
          <Badge variant="secondary" className="gap-1.5 py-1">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Automação inteligente para empresas que querem operar melhor
          </Badge>

          <h1 className="tracking-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            Automatize o que consome.
            <br />
            Libere o que importa.
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Sua empresa perde horas todo dia com tarefas repetitivas. A CRIV
            identifica esses processos e automatiza o que consome seu tempo —
            para que você foque no que faz seu negócio crescer.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/diagnostico">
                Fazer diagnóstico gratuito
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#como-funciona">Ver como funciona</Link>
            </Button>
          </div>

          <p className="text-sm text-muted-foreground">
            Gratuito · Sem cadastro · Leva 5 minutos
          </p>

          <div className="flex items-center gap-3 pt-2 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {["FC", "RM", "LA"].map((initials) => (
                <span
                  key={initials}
                  className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-secondary text-xs font-medium text-secondary-foreground"
                >
                  {initials}
                </span>
              ))}
            </div>
            <span>
              Projetos digitais criados para reduzir retrabalho, organizar processos e acelerar a rotina das empresas.
            </span>
          </div>
        </div>

        <div className="animate-fade-up relative [animation-delay:150ms]">
          <div
            className="pointer-events-none absolute -inset-6 rounded-2xl bg-gradient-to-br from-electric/10 via-transparent to-pulse/10 blur-2xl"
            aria-hidden="true"
          />
          <Card className="relative overflow-hidden border-border/80 bg-card/80 p-0 shadow-2xl ring-1 ring-white/5 backdrop-blur">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <Bot className="size-4 text-muted-foreground" aria-hidden="true" />
                <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                  Painel de agentes CRIV
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1">
                <span className="relative flex size-1.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[11px] font-medium text-muted-foreground">
                  Ao vivo
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4 px-6 py-5">
              <div className="flex flex-col gap-2.5">
                {runningAgents.map((agent, i) => (
                  <div
                    key={agent.name}
                    className="animate-fade-up flex items-center gap-3 rounded-md border border-border/70 bg-secondary/40 px-3 py-2.5"
                    style={{ animationDelay: `${200 + i * 120}ms` }}
                  >
                    <span
                      className={cn(
                        "flex size-2 shrink-0 rounded-full",
                        agent.done ? "bg-muted-foreground/40" : "status-pulse bg-electric",
                      )}
                      aria-hidden="true"
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-medium">
                          {agent.name}
                        </span>
                        <span
                          className={cn(
                            "shrink-0 font-mono text-[10px] uppercase tracking-wide",
                            agent.done ? "text-muted-foreground" : "text-electric",
                          )}
                        >
                          {agent.done ? "concluído" : "executando"}
                        </span>
                      </div>
                      <span className="truncate text-xs text-muted-foreground">
                        {agent.task}
                      </span>
                      <div
                        className="h-1 overflow-hidden rounded-full bg-secondary/60"
                        aria-hidden="true"
                      >
                        <div
                          className="bar-grow h-full rounded-full bg-gradient-to-r from-electric to-pulse"
                          style={{
                            width: agent.progress,
                            animationDelay: `${350 + i * 150}ms`,
                          }}
                        />
                      </div>
                    </div>
                    {agent.done && (
                      <CheckCircle2
                        className="size-3.5 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-1 rounded-md border border-border/70 bg-secondary/30 px-3 py-3">
                {integrations.map((Icon, i) => (
                  <div key={i} className="flex items-center gap-1">
                    <span className="flex size-7 items-center justify-center rounded-full border border-border bg-background/60">
                      <Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
                    </span>
                    <span
                      className="flow-line h-px w-4 sm:w-6"
                      aria-hidden="true"
                    />
                  </div>
                ))}
                <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-electric to-pulse">
                  <Workflow className="size-4 text-primary-foreground" aria-hidden="true" />
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {liveStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-md border border-border/70 bg-secondary/30 px-3 py-2.5"
                  >
                    <span className="block font-mono text-base font-semibold text-electric">
                      {stat.value}
                    </span>
                    <span className="block text-[10px] leading-tight text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
