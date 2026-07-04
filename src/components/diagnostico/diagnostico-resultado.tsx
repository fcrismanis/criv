"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Mail, Map, TrendingUp, Zap } from "lucide-react";

import { diagnosticoStore } from "@/lib/diagnostico-store";
import { buildDiagnosticoResult, type DiagnosticoResult } from "@/lib/diagnostico-result";
import type { DiagnosticoAnswers } from "@/types/diagnostico";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreGauge } from "@/components/diagnostico/score-gauge";
import { BeforeAfterChart } from "@/components/diagnostico/before-after-chart";
import { RoadmapTimeline } from "@/components/diagnostico/roadmap-timeline";
import { AnimatedNumber } from "@/components/diagnostico/animated-number";

const SEGMENT_BENCHMARK_SCORE = 55;

const METRIC_FORMATTERS: Array<(value: number) => string> = [
  (value) => `${value}h`,
  (value) => `R$ ${value.toLocaleString("pt-BR")}`,
  (value) => `${value} ${value === 1 ? "mês" : "meses"}`,
];

export function DiagnosticoResultado() {
  const state = React.useSyncExternalStore(
    diagnosticoStore.subscribe,
    diagnosticoStore.getSnapshot,
    diagnosticoStore.getServerSnapshot
  );
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [remote, setRemote] = React.useState<{
    answers: DiagnosticoAnswers;
    result: DiagnosticoResult;
  } | null>(null);
  const [remoteLoading, setRemoteLoading] = React.useState(Boolean(id));

  React.useEffect(() => {
    if (!id) return;
    let cancelled = false;
    fetch(`/api/diagnostico/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("fetch_failed");
        const body = await res.json();
        return body.diagnostico as { respostas: DiagnosticoAnswers; resultado: DiagnosticoResult };
      })
      .then((diagnostico) => {
        if (cancelled) return;
        setRemote({ answers: diagnostico.respostas, result: diagnostico.resultado });
      })
      .catch(() => {
        // Sem Supabase configurado, id inválido, ou sem acesso — cai no fallback local abaixo.
      })
      .finally(() => {
        if (!cancelled) setRemoteLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const answers = remote?.answers ?? state.answers;
  const result = React.useMemo(
    () =>
      remote?.result ?? state.resultado ?? (answers.nome ? buildDiagnosticoResult(answers) : null),
    [remote, state.resultado, answers]
  );
  const [emailSent, setEmailSent] = React.useState(false);
  const [emailSending, setEmailSending] = React.useState(false);
  const [emailError, setEmailError] = React.useState<string | null>(null);

  const handleSendEmail = React.useCallback(async () => {
    if (!answers.email) {
      setEmailError("Cadastre um e-mail no diagnóstico para receber o resultado.");
      return;
    }
    setEmailSending(true);
    setEmailError(null);
    try {
      const response = await fetch("/api/diagnostico/enviar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        if (body?.error === "not_configured") {
          setEmailError("Envio por e-mail ainda não está configurado. Fale com comercial@criv.dev.");
        } else {
          setEmailError("Não foi possível enviar o e-mail agora. Tente novamente.");
        }
        return;
      }
      setEmailSent(true);
    } catch {
      setEmailError("Não foi possível enviar o e-mail agora. Tente novamente.");
    } finally {
      setEmailSending(false);
    }
  }, [answers]);

  if (remoteLoading && !answers.nome) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-lg text-muted-foreground">Carregando seu diagnóstico...</p>
      </div>
    );
  }

  if (!answers.nome || !result) {
    return (
      <div className="flex flex-col items-center gap-4 text-center">
        <p className="text-lg text-muted-foreground">
          Não encontramos um diagnóstico salvo. Vamos começar um novo?
        </p>
        <Button asChild size="lg">
          <Link href="/diagnostico">
            Iniciar diagnóstico
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="animate-fade-up text-center sm:text-left">
        <Badge variant="secondary">Diagnóstico concluído</Badge>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {answers.nome}, aqui está o diagnóstico de {answers.empresa ?? "sua empresa"}
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Com base nas suas respostas, identificamos oportunidades reais de automação e
          estimamos o impacto financeiro para os próximos meses.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,220px)_1fr]">
        <Card className="flex animate-scale-in flex-col items-center justify-center gap-2 p-6 transition-transform duration-300 hover:-translate-y-1">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Score de automação
          </CardTitle>
          <ScoreGauge score={result.score} />
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          {result.metrics.map((metric, index) => {
            const rawValue = [result.roi.hoursPerMonth, result.roi.savingsPerMonth, result.roi.paybackMonths][
              index
            ];
            const format = METRIC_FORMATTERS[index];
            return (
              <Card
                key={metric.label}
                className="animate-scale-in transition-transform duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <CardHeader>
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-semibold text-highlight">
                    {rawValue !== undefined && format ? (
                      <AnimatedNumber value={rawValue} duration={1100} format={format} />
                    ) : (
                      metric.value
                    )}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="animate-scale-in p-6">
          <h2 className="text-lg font-semibold">Impacto financeiro: antes x depois</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Comparativo estimado entre a operação atual e a operação com automações ativas.
          </p>
          <div className="mt-6 flex flex-col gap-6">
            {result.beforeAfter.map((item) => (
              <BeforeAfterChart key={item.label} item={item} />
            ))}
          </div>
        </Card>

        <Card className="animate-scale-in p-6" style={{ animationDelay: "90ms" }}>
          <h2 className="text-lg font-semibold">Comparativo com o seu segmento</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Seu score frente à média de empresas do mesmo segmento na plataforma.
          </p>
          <div className="mt-6 flex flex-col gap-4">
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Sua empresa</span>
                <span className="font-semibold text-highlight">{result.score}</span>
              </div>
              <svg viewBox="0 0 100 10" className="mt-2 h-2.5 w-full" preserveAspectRatio="none">
                <rect x="0" y="0" width="100" height="10" rx="5" fill="var(--secondary)" />
                <rect
                  x="0"
                  y="0"
                  width={Math.max(0, Math.min(100, result.score))}
                  height="10"
                  rx="5"
                  fill="var(--highlight)"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-muted-foreground">Média do segmento</span>
                <span className="text-muted-foreground">{SEGMENT_BENCHMARK_SCORE}</span>
              </div>
              <svg viewBox="0 0 100 10" className="mt-2 h-2.5 w-full" preserveAspectRatio="none">
                <rect x="0" y="0" width="100" height="10" rx="5" fill="var(--secondary)" />
                <rect
                  x="0"
                  y="0"
                  width={SEGMENT_BENCHMARK_SCORE}
                  height="10"
                  rx="5"
                  fill="var(--muted-foreground)"
                />
              </svg>
            </div>
            <p className="text-sm text-muted-foreground">
              {result.score > SEGMENT_BENCHMARK_SCORE
                ? `Você está ${result.score - SEGMENT_BENCHMARK_SCORE} pontos acima da média do segmento.`
                : `Há espaço para evoluir ${SEGMENT_BENCHMARK_SCORE - result.score} pontos até a média do segmento.`}
            </p>
          </div>
        </Card>
      </section>

      <section>
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <TrendingUp className="size-5 text-electric" aria-hidden="true" />
          Oportunidades identificadas
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {result.opportunities.map((opportunity, index) => (
            <Card
              key={opportunity.title}
              className="animate-scale-in p-5 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_16px_40px_-20px_rgba(37,99,235,0.45)]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold">{opportunity.title}</span>
                <Badge
                  variant="outline"
                  className={
                    "w-fit whitespace-nowrap " +
                    (opportunity.impact === "Alto"
                      ? "border-highlight/40 text-highlight"
                      : "border-border text-muted-foreground")
                  }
                >
                  Impacto {opportunity.impact}
                </Badge>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {opportunity.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Zap className="size-5 text-pulse" aria-hidden="true" />
          Automações sugeridas
        </h2>
        <div className="mt-4 flex flex-col gap-3">
          {result.automations.map((automation, index) => (
            <div
              key={automation.title}
              className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-card px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-pulse/40 animate-scale-in sm:flex-row sm:items-center"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div>
                <p className="text-sm font-semibold">{automation.title}</p>
                <p className="text-sm text-muted-foreground">{automation.description}</p>
              </div>
              <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                {automation.timeframe}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="flex items-center gap-2 text-xl font-semibold">
          <Map className="size-5 text-highlight" aria-hidden="true" />
          Roadmap de implementação
        </h2>
        <Card className="animate-scale-in mt-4 p-6 sm:p-8">
          <RoadmapTimeline phases={result.roadmap} />
        </Card>
      </section>

      <section className="animate-scale-in relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-electric/15 via-card to-pulse/15 p-8 shadow-[0_24px_60px_-30px_rgba(37,99,235,0.5)] sm:p-10">
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Pronto para colocar isso em prática?
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Fale com nosso time e receba um plano de implementação com prazos e prioridades.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/agendar">
                Agendar conversa gratuita
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleSendEmail}
              disabled={emailSent || emailSending}
            >
              <Mail className="size-4" aria-hidden="true" />
              {emailSent
                ? "Diagnóstico enviado"
                : emailSending
                ? "Enviando..."
                : "Receber por e-mail"}
            </Button>
          </div>
          {emailError && (
            <p className="mt-3 text-sm text-red-400 sm:text-right">{emailError}</p>
          )}
        </div>
      </section>
    </div>
  );
}
