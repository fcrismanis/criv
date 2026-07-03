import type { Metadata } from "next";

import {
  PageHero,
  Section,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";
import { companyFacts, founders } from "@/config/institucional";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a CRIV e seus fundadores, Fabio Crismanis e Janaina Volfe Crismanis, e nossa missão de automatizar o trabalho manual das PMEs brasileiras.",
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        showMark
        eyebrow="Sobre a CRIV"
        title="Existimos para libertar empresas do trabalho manual repetitivo."
        description={`Empresa brasileira de tecnologia, processos, governança e automação. ${companyFacts.cnpjStatus} desde ${companyFacts.foundedDate} — mais de ${companyFacts.yearsActive} anos construindo automação que respeita o jeito real de cada operação.`}
      />

      <Section
        eyebrow="Nossa história"
        title="Método antes de ferramenta"
        description="A CRIV nasceu da união entre engenharia e governança. Aprendemos, ao longo de anos em tecnologia e gestão de processos, que automação só dura quando começa pela realidade do negócio — não pela venda de uma plataforma."
      >
        <div className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            Trabalhamos com pequenas e médias empresas brasileiras porque é onde
            o trabalho manual repetitivo mais pesa e menos aparece. Nosso
            objetivo é simples: devolver tempo às pessoas e previsibilidade à
            operação.
          </p>
        </div>
      </Section>

      <Section
        muted
        dotGrid
        eyebrow="Fundadores"
        title="Quem conduz a CRIV"
        description="Dois fundadores, duas frentes que se completam: a técnica e a de processo."
      >
        <div className="flex flex-col gap-6">
          {founders.map((f) => (
            <Card key={f.name} className="p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
                <div className="md:w-64 md:shrink-0">
                  <h3 className="text-2xl font-semibold">{f.name}</h3>
                  <p className="mt-2 text-sm font-medium text-electric">
                    {f.role}
                  </p>
                  <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-4">
                    {f.credentials.map((c) => (
                      <li key={c} className="text-sm text-muted-foreground">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-4">
                  {f.bio.map((paragraph, i) => (
                    <p
                      key={i}
                      className="text-base leading-relaxed text-muted-foreground"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Quer entender como trabalhamos na prática?
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Veja o portfólio completo da CRIV ou comece direto pelo diagnóstico
            gratuito da sua operação.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <SecondaryCta href="/portfolio">Ver portfólio</SecondaryCta>
          </div>
        </div>
      </Section>
    </>
  );
}
