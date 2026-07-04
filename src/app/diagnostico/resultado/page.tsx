import { Suspense } from "react";
import type { Metadata } from "next";

import { DiagnosticoResultado } from "@/components/diagnostico/diagnostico-resultado";

export const metadata: Metadata = {
  title: "Seu diagnóstico",
  description: "Veja as oportunidades de automação identificadas para sua empresa.",
};

export default function DiagnosticoResultadoPage() {
  return (
    <section className="bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <Suspense fallback={null}>
          <DiagnosticoResultado />
        </Suspense>
      </div>
    </section>
  );
}
