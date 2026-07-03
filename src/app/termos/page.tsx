import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Termos de uso da CRIV Tecnologia.",
};

export default function TermosPage() {
  return (
    <PlaceholderPage
      badge="Documento em elaboração"
      title="Termos de Uso"
      description="Nossos termos de uso estão sendo finalizados e serão publicados aqui em breve. Dúvidas gerais? Escreva para contato@criv.dev. Questões de cobrança, pagamentos e notas fiscais: financeiro@criv.dev."
      ctaLabel="Voltar para a Home"
      ctaHref="/"
    />
  );
}
