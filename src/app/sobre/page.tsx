import type { Metadata } from "next";

import { PlaceholderPage } from "@/components/placeholder-page";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a VOLFE e nossa missão de automatizar o trabalho manual das PMEs brasileiras.",
};

export default function SobrePage() {
  return (
    <PlaceholderPage
      title="Sobre a VOLFE"
      description="Existimos para libertar pequenas e médias empresas do trabalho manual repetitivo. Em breve você conhece nossa história, nosso time e nossa forma de trabalhar."
    />
  );
}
