import * as React from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Clock,
  Quote,
  Sparkles,
  TrendingDown,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Blocos de conteúdo dos artigos do blog CRIV.
 *
 * São usados dentro dos arquivos .mdx (registrados em src/mdx-components.tsx),
 * então cada artigo escreve `<Cena>`, `<Custo>` etc. sem precisar importar nada.
 * Tudo é server-safe (sem estado / sem "use client").
 */

/** Cena de abertura — a situação real que o leitor precisa reconhecer. */
export function Cena({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 rounded-xl border border-border bg-card/70 p-6 not-prose">
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <Quote className="size-3.5" aria-hidden="true" />
        Na prática
      </p>
      <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/90 [&_p]:m-0">
        {children}
      </div>
    </aside>
  );
}

type CustoItem = { label: string; value: string };

/** Escalada de custo: por dia → por mês → por ano. */
export function Custo({
  titulo = "Quanto isso custa para sua empresa",
  itens,
  nota,
}: {
  titulo?: string;
  itens: CustoItem[];
  nota?: string;
}) {
  return (
    <div className="my-8 overflow-hidden rounded-xl border border-pulse/30 bg-pulse/5 not-prose">
      <div className="flex items-center gap-2 border-b border-pulse/20 px-6 py-3">
        <TrendingDown className="size-4 text-pulse" aria-hidden="true" />
        <p className="text-sm font-semibold text-foreground">{titulo}</p>
      </div>
      <div className="grid gap-px bg-border sm:grid-cols-3">
        {itens.map((item) => (
          <div key={item.label} className="bg-card px-6 py-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {item.label}
            </p>
            <p className="mt-1 text-2xl font-semibold text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
      {nota && <p className="px-6 py-3 text-xs text-muted-foreground">{nota}</p>}
    </div>
  );
}

/** Fluxo em etapas numeradas — como o processo roda ponta a ponta. */
export function Fluxo({ passos }: { passos: React.ReactNode[] }) {
  return (
    <ol className="my-8 space-y-3 not-prose">
      {passos.map((passo, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex size-6 flex-none items-center justify-center rounded-full bg-electric/15 text-xs font-semibold text-electric">
            {i + 1}
          </span>
          <span className="text-[15px] leading-relaxed text-foreground/90">{passo}</span>
        </li>
      ))}
    </ol>
  );
}

/** Antes x Depois — o contraste operacional. */
export function AntesDepois({
  antes,
  depois,
}: {
  antes: React.ReactNode[];
  depois: React.ReactNode[];
}) {
  return (
    <div className="my-8 grid gap-4 not-prose sm:grid-cols-2">
      <div className="rounded-xl border border-border bg-card/60 p-5">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
          <X className="size-4" aria-hidden="true" />
          Antes
        </p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {antes.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-electric/30 bg-electric/5 p-5">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-electric">
          <Check className="size-4" aria-hidden="true" />
          Depois
        </p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/90">
          {depois.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Checklist — "o que verificar amanhã na sua empresa". */
export function Checklist({
  titulo = "O que verificar amanhã na sua empresa",
  itens,
}: {
  titulo?: string;
  itens: React.ReactNode[];
}) {
  return (
    <div className="my-8 rounded-xl border border-border bg-card/60 p-6 not-prose">
      <p className="text-sm font-semibold text-foreground">{titulo}</p>
      <ul className="mt-4 space-y-2.5">
        {itens.map((item, i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-relaxed text-foreground/90">
            <span className="mt-0.5 flex size-5 flex-none items-center justify-center rounded border border-electric/40 text-electric">
              <Check className="size-3" aria-hidden="true" />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Como a CRIV resolveria — a leitura de consultoria. */
export function ComoCriv({ children }: { children: React.ReactNode }) {
  return (
    <section className="my-10 rounded-2xl border border-electric/25 bg-gradient-to-b from-electric/8 to-transparent p-6 not-prose sm:p-8">
      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-electric">
        <Sparkles className="size-3.5" aria-hidden="true" />
        Como a CRIV resolveria
      </p>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/90 [&_h4]:mt-6 [&_h4]:text-base [&_h4]:font-semibold [&_h4]:text-foreground [&_strong]:text-foreground [&_ul]:mt-2 [&_ul]:space-y-1.5 [&_ul]:pl-5 [&_ul]:list-disc [&_ul]:text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

type CalloutVariant = "info" | "alerta" | "quando-nao";

/** Callout — inclui o box "Quando NÃO automatizar" e "Erros que vemos todos os dias". */
export function Callout({
  variant = "info",
  titulo,
  children,
}: {
  variant?: CalloutVariant;
  titulo: string;
  children: React.ReactNode;
}) {
  const styles: Record<CalloutVariant, string> = {
    info: "border-border bg-card/60",
    alerta: "border-pulse/30 bg-pulse/5",
    "quando-nao": "border-amber-500/30 bg-amber-500/5",
  };
  const Icon = variant === "info" ? Sparkles : AlertTriangle;
  return (
    <div className={cn("my-8 rounded-xl border p-6 not-prose", styles[variant])}>
      <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="size-4 flex-none" aria-hidden="true" />
        {titulo}
      </p>
      <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted-foreground [&_strong]:text-foreground [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  );
}

/** Próximo passo — CTA discreto no fim do artigo. */
export function ProximoPasso({
  children,
  href = "/diagnostico",
  label = "Descubra quanto da sua operação pode ser automatizada",
}: {
  children?: React.ReactNode;
  href?: string;
  label?: string;
}) {
  return (
    <div className="my-10 rounded-2xl border border-border bg-card/70 p-6 not-prose sm:p-8">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Próximo passo
      </p>
      {children && (
        <div className="mt-3 space-y-2 text-[15px] leading-relaxed text-foreground/90">
          {children}
        </div>
      )}
      <a
        href={href}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-electric px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        {label}
        <ArrowRight className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Estimativa de leitura embutida no corpo, quando útil. */
export function Leitura({ minutos }: { minutos: number }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs text-muted-foreground not-prose">
      <Clock className="size-3.5" aria-hidden="true" />
      {minutos} min de leitura
    </span>
  );
}
