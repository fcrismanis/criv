import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Política de cookies da VOLFE.",
};

export default function CookiesPage() {
  return (
    <PlaceholderPage
      badge="Documento em elaboração"
      title="Política de Cookies"
      description="Nossa política de cookies está sendo finalizada e será publicada aqui em breve. Dúvidas? Escreva para contato@volfe.com.br."
      ctaLabel="Voltar para a Home"
      ctaHref="/"
    />
  );
}
