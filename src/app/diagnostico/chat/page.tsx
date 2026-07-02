import type { Metadata } from "next";

import { AgentChat } from "@/components/diagnostico/agent-chat";

export const metadata: Metadata = {
  title: "Diagnóstico em andamento",
  description: "Responda algumas perguntas rápidas para receber seu diagnóstico de automação.",
};

export default function DiagnosticoChatPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <AgentChat />
      </div>
    </section>
  );
}
