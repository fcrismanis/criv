import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Lock, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Diagnóstico Gratuito",
  description:
    "Descubra em 5 minutos quais processos da sua empresa podem ser automatizados.",
};

const STEPS = [
  {
    title: "Você responde",
    description: "Um agente faz perguntas rápidas sobre sua operação, equipe e ferramentas.",
  },
  {
    title: "Nós analisamos",
    description: "Cruzamos suas respostas com padrões reais de automação por segmento.",
  },
  {
    title: "Você recebe o diagnóstico",
    description: "Oportunidades, ROI estimado e automações sugeridas — na hora.",
  },
];

const META = [
  { icon: Clock, label: "5 minutos" },
  { icon: Lock, label: "Seus dados são protegidos" },
  { icon: Sparkles, label: "Sem compromisso" },
];

export default function DiagnosticoPage() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-tech-center opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:px-8">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Diagnóstico gratuito
        </span>

        <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl lg:text-6xl">
          Descubra o que pode ser automatizado na sua empresa
        </h1>

        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Converse com nosso agente por alguns minutos e receba um diagnóstico
          personalizado com oportunidades de automação, estimativa de economia
          e próximos passos — sem compromisso.
        </p>

        <Link
          href="/diagnostico/chat"
          className="mt-10 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-8 py-4 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Iniciar diagnóstico
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
          {META.map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-1.5">
              <Icon className="size-3.5" aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>

        <div className="mt-16 grid w-full gap-4 text-left sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <div
              key={step.title}
              className="rounded-xl border border-border bg-card/60 p-5 backdrop-blur"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-foreground">
                {index + 1}
              </span>
              <h2 className="mt-4 text-base font-semibold">{step.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
