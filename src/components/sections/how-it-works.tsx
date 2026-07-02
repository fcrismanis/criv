"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

import { howItWorksSteps } from "@/config/how-it-works";
import { cn } from "@/lib/utils";

export function HowItWorks() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  return (
    <section className="relative overflow-hidden border-b border-border bg-secondary/10">
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Como a VOLFE funciona
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Três etapas. Sem contrato inicial. Sem surpresas. Clique em cada uma para ver um
            exemplo prático.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 sm:grid-cols-3">
          <div
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-electric/40 to-transparent sm:block"
            aria-hidden="true"
          />

          {howItWorksSteps.map(({ icon: Icon, title, description, detail, example }, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={title}
                className={cn(
                  "relative flex flex-col items-start gap-4 rounded-lg border bg-card/60 p-6 text-left shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),0_8px_24px_-12px_rgba(0,0,0,0.6)] backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_40px_-16px_var(--electric)]",
                  isOpen ? "border-electric/60" : "border-border hover:border-electric/40"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full flex-col items-start gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
                >
                  <div className="flex w-full items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-background font-mono text-sm font-semibold text-electric shadow-[0_0_12px_-2px_var(--electric)]">
                        {index + 1}
                      </span>
                      <Icon className="size-6 text-primary" aria-hidden="true" />
                    </div>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground transition-transform",
                        isOpen && "rotate-180 text-electric"
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <p className="text-sm font-medium">{detail}</p>
                  <span className="text-xs font-medium text-electric">
                    {isOpen ? "Ocultar exemplo prático" : "Ver exemplo prático"}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-1 w-full animate-fade-up rounded-md border border-electric/20 bg-background/60 p-4 text-sm">
                    <p className="font-medium text-foreground">{example.scenario}</p>
                    <div className="mt-3 flex flex-col gap-2">
                      <p>
                        <span className="font-semibold text-muted-foreground">Antes: </span>
                        {example.before}
                      </p>
                      <p>
                        <span className="font-semibold text-highlight">Depois: </span>
                        {example.after}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/diagnostico"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Começar pelo diagnóstico
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
