import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "A página que você procura não existe ou foi movida.",
};

export default function NotFound() {
  return (
    <PlaceholderPage
      badge="404"
      title="Página não encontrada"
      description="A página que você está procurando não existe ou foi movida. Volte para a home ou comece o diagnóstico gratuito."
    />
  );
}
