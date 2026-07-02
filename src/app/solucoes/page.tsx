import type { Metadata } from "next";

import { SolutionsGrid } from "@/components/sections/solutions-grid";
import { FinalCta } from "@/components/sections/final-cta";

export const metadata: Metadata = {
  title: "Soluções",
  description:
    "Automação de processos e integrações para pequenas e médias empresas, por segmento.",
};

export default function SolucoesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-tech-center opacity-60"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
          <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Soluções
          </span>
          <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Automação feita para o seu segmento
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Cada negócio tem seus próprios gargalos. Escolha o seu segmento e veja exemplos
            reais de automação, ROI estimado e ferramentas integradas.
          </p>
        </div>
      </section>

      <SolutionsGrid />
      <FinalCta />
    </>
  );
}
