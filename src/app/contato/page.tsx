import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a VOLFE por e-mail ou agende uma conversa.",
};

export default function ContatoPage() {
  return (
    <PlaceholderPage
      title="Fale com a gente"
      description="O formulário de contato está em construção. Enquanto isso, escreva para contato@volfe.com.br ou faça o diagnóstico gratuito — respondemos rápido."
    />
  );
}
