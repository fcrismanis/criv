"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useDiagnostico } from "@/hooks/use-diagnostico";
import { AgentMessage } from "@/components/diagnostico/agent-message";
import { ProgressBar } from "@/components/diagnostico/progress-bar";
import { DiagnosticoTimeline } from "@/components/diagnostico/diagnostico-timeline";
import { OptionCard } from "@/components/diagnostico/option-card";
import { DiagnosticInput } from "@/components/diagnostico/diagnostic-input";
import { ProcessingScreen } from "@/components/diagnostico/processing-screen";
import type { DiagnosticoAnswers, DiagnosticoStep } from "@/types/diagnostico";

const SINGLE_SELECT_DELAY_MS = 220;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type StepPanelProps = {
  step: DiagnosticoStep;
  answers: DiagnosticoAnswers;
  setError: (error: string | null) => void;
  submitAnswer: (partial: Partial<DiagnosticoAnswers>) => void;
  startProcessing: () => void;
};

function StepPanel({ step, answers, setError, submitAnswer, startProcessing }: StepPanelProps) {
  const [selectedMulti, setSelectedMulti] = React.useState<string[]>(() =>
    step.id === "ferramentas" ? answers.ferramentas ?? [] : answers.problemasAtuais ?? []
  );
  const [selectedSingle, setSelectedSingle] = React.useState<string | null>(null);
  const [consentChecked, setConsentChecked] = React.useState(() => Boolean(answers.consentimentoLgpd));
  const singleSelectTimer = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    if (step.kind !== "processing") return;
    return startProcessing();
  }, [step.kind, startProcessing]);

  React.useEffect(() => {
    return () => window.clearTimeout(singleSelectTimer.current);
  }, []);

  function toggleMulti(value: string) {
    setSelectedMulti((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }

  function handleMultiSubmit() {
    if (step.required && selectedMulti.length === 0) {
      setError("Selecione ao menos uma opção para continuar.");
      return;
    }
    if (step.id === "ferramentas") {
      submitAnswer({ ferramentas: selectedMulti });
    } else if (step.id === "problemas-atuais") {
      submitAnswer({ problemasAtuais: selectedMulti });
    }
  }

  function handleSingleOption(value: string) {
    if (selectedSingle) return;
    setSelectedSingle(value);
    singleSelectTimer.current = window.setTimeout(() => {
      switch (step.id) {
        case "segmento":
          submitAnswer({ segmento: value });
          break;
        case "tamanho-equipe":
          submitAnswer({ tamanhoEquipe: value });
          break;
        case "volume-operacional":
          submitAnswer({ volumeOperacional: value });
          break;
        case "maior-gargalo":
          submitAnswer({ maiorGargalo: value });
          break;
        case "objetivo-principal":
          submitAnswer({ objetivoPrincipal: value });
          break;
        case "urgencia":
          submitAnswer({ urgencia: value });
          break;
        default:
          break;
      }
    }, SINGLE_SELECT_DELAY_MS);
  }

  function handleTextSubmit(values: Record<string, string>) {
    if (step.id === "nome") {
      const value = values.nome?.trim();
      if (!value) return setError("Digite seu nome para continuar.");
      submitAnswer({ nome: value });
    } else if (step.id === "empresa") {
      const value = values.empresa?.trim();
      if (!value) return setError("Digite o nome da empresa para continuar.");
      submitAnswer({ empresa: value });
    }
  }

  function handleContactSubmit(values: Record<string, string>) {
    const email = values.email?.trim();
    const whatsapp = values.whatsapp?.trim();
    if (!email || !EMAIL_REGEX.test(email)) {
      setError("Informe um e-mail válido.");
      return;
    }
    if (!whatsapp || whatsapp.length < 8) {
      setError("Informe um WhatsApp válido.");
      return;
    }
    submitAnswer({ email, whatsapp });
  }

  function handleConsentSubmit() {
    if (!consentChecked) {
      setError("É necessário aceitar o uso dos dados para continuar.");
      return;
    }
    submitAnswer({ consentimentoLgpd: true });
  }

  if (step.kind === "intro") {
    return (
      <Button onClick={() => submitAnswer({})} size="lg" className="self-start">
        Começar diagnóstico
        <ArrowRight className="size-4" aria-hidden="true" />
      </Button>
    );
  }

  if (step.kind === "text") {
    return (
      <DiagnosticInput
        fields={[
          {
            name: step.id === "nome" ? "nome" : "empresa",
            placeholder: step.placeholder ?? "",
            required: true,
          },
        ]}
        onSubmit={handleTextSubmit}
      />
    );
  }

  if (step.kind === "options") {
    return (
      <div className="flex flex-col gap-2.5">
        {step.options?.map((option) => (
          <OptionCard
            key={option.value}
            option={option}
            selected={selectedSingle === option.value}
            onSelect={handleSingleOption}
          />
        ))}
      </div>
    );
  }

  if (step.kind === "multi-options") {
    return (
      <div className="flex flex-col gap-2.5">
        {step.options?.map((option) => (
          <OptionCard
            key={option.value}
            option={option}
            selected={selectedMulti.includes(option.value)}
            multi
            onSelect={toggleMulti}
          />
        ))}
        <Button onClick={handleMultiSubmit} className="mt-2 self-end">
          Continuar
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    );
  }

  if (step.kind === "contact") {
    return (
      <DiagnosticInput
        fields={[
          { name: "email", placeholder: "seu@email.com", type: "email", required: true },
          { name: "whatsapp", placeholder: "WhatsApp com DDD", type: "tel", required: true },
        ]}
        onSubmit={handleContactSubmit}
        submitLabel="Continuar"
      />
    );
  }

  if (step.kind === "consent") {
    return (
      <div className="flex flex-col gap-4">
        <label className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm">
          <input
            type="checkbox"
            checked={consentChecked}
            onChange={(event) => setConsentChecked(event.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-border accent-electric"
          />
          <span>
            Concordo com o uso dos meus dados conforme a{" "}
            <span className="font-medium text-foreground">Política de Privacidade</span> da VOLFE, em
            conformidade com a LGPD.
          </span>
        </label>
        <Button onClick={handleConsentSubmit} className="self-end">
          <ShieldCheck className="size-4" aria-hidden="true" />
          Confirmar e gerar diagnóstico
        </Button>
      </div>
    );
  }

  return <ProcessingScreen />;
}

export function AgentChat() {
  const {
    currentStep,
    stepIndex,
    totalSteps,
    progress,
    answers,
    messages,
    error,
    setError,
    canGoBack,
    goBack,
    submitAnswer,
    startProcessing,
  } = useDiagnostico();

  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <DiagnosticoTimeline currentStepId={currentStep.id} />
        <ProgressBar stepIndex={stepIndex} totalSteps={totalSteps} progress={progress} />
      </div>

      <div
        ref={scrollRef}
        className="flex max-h-[50vh] min-h-[220px] flex-col gap-4 overflow-y-auto rounded-xl border border-border bg-background/40 p-4 sm:p-6"
        aria-live="polite"
      >
        {messages.map((message) => (
          <AgentMessage key={message.id} message={message} />
        ))}
      </div>

      <div className="flex flex-col gap-4">
        {error && (
          <p role="alert" className="text-sm font-medium text-red-400">
            {error}
          </p>
        )}

        <div key={currentStep.id} className="animate-step-in">
          <StepPanel
            step={currentStep}
            answers={answers}
            setError={setError}
            submitAnswer={submitAnswer}
            startProcessing={startProcessing}
          />
        </div>

        {canGoBack && (
          <Button variant="ghost" size="sm" onClick={goBack} className="self-start text-muted-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Voltar etapa
          </Button>
        )}
      </div>
    </div>
  );
}
