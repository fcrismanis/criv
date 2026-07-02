"use client";

import * as React from "react";
import { CheckCircle2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [status, setStatus] = React.useState<"idle" | "submitted">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitted");
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-electric/8 via-card to-pulse/8 p-8 sm:p-10">
      <div
        className="bg-grid-tech-center pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-4 text-center">
        <span className="flex size-11 items-center justify-center rounded-full border border-electric/40 bg-electric/10 text-electric">
          <Mail className="size-5" aria-hidden="true" />
        </span>

        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Receba novos artigos por e-mail
        </h2>
        <p className="text-muted-foreground">
          Automação, IA e processos — direto na sua caixa de entrada, sem spam.
        </p>

        {status === "submitted" ? (
          <p className="mt-2 flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-sm font-medium text-emerald-400">
            <CheckCircle2 className="size-4" aria-hidden="true" />
            Inscrição confirmada. Bem-vindo(a)!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-2 flex w-full flex-col gap-2.5 sm:flex-row"
          >
            <Input
              type="email"
              required
              placeholder="seu@email.com"
              aria-label="Seu e-mail"
              className="h-11 flex-1 bg-background/60"
            />
            <Button type="submit" size="lg" className="shrink-0">
              Inscrever-se
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
