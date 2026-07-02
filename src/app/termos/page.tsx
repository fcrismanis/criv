import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso da VOLFE.",
};

export default function TermosPage() {
  return (
    <PlaceholderPage
      badge="Documento em elaboração"
      title="Termos de Uso"
      description="Nossos termos de uso estão sendo finalizados e serão publicados aqui em breve. Dúvidas? Escreva para contato@volfe.com.br."
      ctaLabel="Voltar para a Home"
      ctaHref="/"
    />
  );
}
