"use client";

import * as React from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ASSUNTOS = [
  { value: "geral", label: "Assunto geral" },
  { value: "comercial", label: "Vendas / proposta" },
  { value: "suporte", label: "Suporte técnico" },
  { value: "financeiro", label: "Financeiro / contrato" },
];

export function ContatoForm() {
  const [status, setStatus] = React.useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = new FormData(event.currentTarget);
    const nome = String(form.get("nome") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const empresa = String(form.get("empresa") ?? "").trim();
    const assunto = String(form.get("assunto") ?? "geral");
    const mensagem = String(form.get("mensagem") ?? "").trim();

    if (!nome) return setError("Digite seu nome.");
    if (!email || !EMAIL_REGEX.test(email)) return setError("Informe um e-mail válido.");
    if (!mensagem || mensagem.length < 10) return setError("Escreva uma mensagem um pouco mais detalhada.");

    setStatus("sending");
    try {
      const response = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, email, empresa, assunto, mensagem }),
      });

      if (!response.ok) {
        setStatus("error");
        setError("Não conseguimos enviar agora. Tente de novo em instantes ou escreva direto para contato@criv.dev.");
        return;
      }

      setStatus("sent");
    } catch {
      setStatus("error");
      setError("Não conseguimos enviar agora. Tente de novo em instantes ou escreva direto para contato@criv.dev.");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-8 text-center">
        <CheckCircle2 className="size-8 text-electric" aria-hidden="true" />
        <p className="text-lg font-semibold">Mensagem enviada.</p>
        <p className="text-muted-foreground">Respondemos o mais rápido possível.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="nome" placeholder="Seu nome" required autoComplete="name" />
        <Input name="email" type="email" placeholder="seu@email.com" required autoComplete="email" />
      </div>

      <Input name="empresa" placeholder="Empresa (opcional)" autoComplete="organization" />

      <select
        name="assunto"
        defaultValue="geral"
        className="flex h-10 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {ASSUNTOS.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>

      <textarea
        name="mensagem"
        placeholder="Como podemos ajudar?"
        required
        rows={5}
        className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />

      {error && (
        <p role="alert" className="text-sm font-medium text-red-400">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "sending"} className="self-start">
        {status === "sending" ? "Enviando..." : "Enviar mensagem"}
        {status !== "sending" && <ArrowRight className="size-4" aria-hidden="true" />}
      </Button>
    </form>
  );
}
