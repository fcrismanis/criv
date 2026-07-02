import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Agendar Conversa",
  description: "Agende uma conversa com a VOLFE sobre automação para sua empresa.",
};

export default function AgendarPage() {
  return (
    <PlaceholderPage
      title="Agende uma conversa"
      description="O agendamento online está em construção. Enquanto isso, escreva para contato@volfe.com.br ou comece pelo diagnóstico gratuito — leva 5 minutos."
    />
  );
}
