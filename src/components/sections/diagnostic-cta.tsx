import Link from "next/link";
import { ArrowRight, Clock, Lock, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";

const BENEFITS = [
  "Oportunidades de automação identificadas no seu processo",
  "Estimativa de horas recuperadas e economia mensal",
  "Automações sugeridas com ferramentas e prazo de implementação",
];

const META = [
  { icon: Clock, label: "5 minutos" },
  { icon: Lock, label: "Seus dados são protegidos" },
  { icon: Sparkles, label: "Sem compromisso" },
];

export function DiagnosticCta() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-electric/8 via-card to-pulse/8 p-8 sm:p-12 lg:p-16">
          <div
            className="bg-grid-tech-center pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-32 -right-32 size-80 rounded-full bg-electric/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-32 size-80 rounded-full bg-pulse/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Descubra o que pode ser automatizado no seu negócio — agora.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                Nosso agente conversa com você, entende como sua empresa opera
                e gera um diagnóstico com as oportunidades reais de automação
                no seu caso — com estimativa de economia e próximos passos.
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm sm:text-base">
                    <span className="mt-0.5 text-highlight" aria-hidden="true">✓</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/diagnostico"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Iniciar diagnóstico gratuito
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
                {META.map(({ icon: Icon, label }) => (
                  <span key={label} className="flex items-center gap-1.5">
                    <Icon className="size-3.5" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <Card className="relative border-border/60 bg-card/80 p-6 backdrop-blur">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-sm font-semibold">Relatório de diagnóstico</span>
                <span className="rounded-full bg-highlight/15 px-2.5 py-0.5 text-xs font-medium text-highlight">
                  Concluído
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Horas recuperadas / mês
                  </p>
                  <p className="mt-1 text-2xl font-semibold">32h</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Economia estimada / mês
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-highlight">R$ 4.800</p>
                </div>

                <div className="flex flex-col gap-2 border-t border-border pt-4">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">
                    Automações sugeridas
                  </p>
                  {[
                    "Atendimento inicial via chat",
                    "Confirmação automática de agendamentos",
                    "Follow-up de leads sem resposta",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-md bg-secondary/50 px-3 py-2 text-sm"
                    >
                      <span className="text-highlight" aria-hidden="true">✓</span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
