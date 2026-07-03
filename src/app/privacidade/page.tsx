import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Política de privacidade da CRIV Tecnologia.",
};

export default function PrivacidadePage() {
  return (
    <PlaceholderPage
      badge="Documento em elaboração"
      title="Política de Privacidade"
      description="Nossa política de privacidade está sendo finalizada e será publicada aqui em breve. Dúvidas sobre o tratamento dos seus dados? Escreva para contato@criv.dev."
      ctaLabel="Voltar para a Home"
      ctaHref="/"
    />
  );
}
