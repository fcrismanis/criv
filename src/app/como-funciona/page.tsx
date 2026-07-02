import type { Metadata } from "next";

import { HowItWorks } from "@/components/sections/how-it-works";
import { TrustBar } from "@/components/sections/trust-bar";
import { FinalCta } from "@/components/sections/final-cta";
import { FaqAccordion } from "@/components/ui/faq-accordion";

export const metadata: Metadata = {
  title: "Como Funciona",
  description:
    "Entenda como a VOLFE identifica e automatiza os processos manuais da sua empresa, do diagnóstico à automação rodando.",
};

const FAQ_ITEMS = [
  {
    question: "Preciso trocar de ferramentas para automatizar?",
    answer:
      "Não. Integramos com o que sua empresa já usa — WhatsApp, planilhas, CRM, ERP. A automação entra por cima do que já funciona.",
  },
  {
    question: "Quanto tempo leva para colocar no ar?",
    answer:
      "A maioria das primeiras automações fica pronta em 1 a 4 semanas, dependendo da complexidade identificada no diagnóstico.",
  },
  {
    question: "E se a proposta não fizer sentido para mim?",
    answer:
      "Sem problema. O diagnóstico é gratuito e a proposta não tem compromisso — você só avança se fizer sentido para o seu negócio.",
  },
  {
    question: "Preciso ter equipe técnica interna?",
    answer:
      "Não. Cuidamos da implementação, integração e ajustes. Sua equipe só precisa usar o que já automatizamos para eles.",
  },
];

export default function ComoFuncionaPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-tech-center opacity-60"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
          <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Como funciona
          </span>
          <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            Do diagnóstico à automação rodando
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Três etapas, sem contrato inicial e sem letras miúdas. Veja exatamente o que
            acontece em cada uma — com exemplos reais de empresas parecidas com a sua.
          </p>
        </div>
      </section>

      <HowItWorks />
      <TrustBar />

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
            Perguntas frequentes
          </h2>
          <div className="mt-10">
            <FaqAccordion items={FAQ_ITEMS} />
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
