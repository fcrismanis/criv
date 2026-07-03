import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a CRIV por e-mail ou agende uma conversa.",
};

export default function ContatoPage() {
  return (
    <PlaceholderPage
      title="Fale com a gente"
      description="O formulário de contato está em construção. Enquanto isso: assuntos gerais em contato@criv.dev, vendas e propostas em comercial@criv.dev, suporte em suporte@criv.dev — ou faça o diagnóstico gratuito, respondemos rápido."
    />
  );
}
