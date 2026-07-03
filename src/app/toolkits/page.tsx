import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  PageHero,
  Section,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toolkits } from "@/config/institucional";

export const metadata: Metadata = {
  title: "Toolkits",
  description:
    "Os toolkits comerciais e de diagnóstico da CRIV: instrumentos para diagnosticar, priorizar, propor e entregar automação com método.",
};

/** Ordem das etapas para agrupar os toolkits pela jornada comercial. */
const stageOrder = [
  "Diagnóstico",
  "Priorização",
  "Reunião",
  "Proposta",
  "Entrega",
] as const;

export default function ToolkitsPage() {
  return (
    <>
      <PageHero
        showMark
        eyebrow="Toolkits CRIV"
        title="Os instrumentos que conduzem o cliente do diagnóstico à entrega."
        description="Cada toolkit é um documento de trabalho da CRIV — método destilado em ferramenta prática. Aqui está o conjunto que usamos para diagnosticar, priorizar, propor e entregar automação."
      >
        <PrimaryCta href="/diagnostico">Começar pelo diagnóstico</PrimaryCta>
        <SecondaryCta href="/portfolio">Ver portfólio</SecondaryCta>
      </PageHero>

      {stageOrder.map((stage, index) => {
        const items = toolkits.filter((t) => t.stage === stage);
        if (items.length === 0) return null;
        return (
          <Section
            key={stage}
            muted={index % 2 === 1}
            dotGrid={index % 2 === 1}
            eyebrow={`Etapa · ${stage}`}
            title={stage}
          >
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map(({ icon: Icon, ...t }) => (
                <Link key={t.slug} href={`/toolkits/${t.slug}`} className="group">
                  <Card className="flex h-full flex-col gap-4 p-6 transition-colors group-hover:border-electric/40">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-background text-electric shadow-[0_0_12px_-2px_var(--electric)]">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <Badge variant="outline" className="font-mono text-[10px] uppercase">
                        {t.stage}
                      </Badge>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{t.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {t.summary}
                      </p>
                    </div>
                    <p className="mt-auto border-t border-border pt-4 text-sm text-foreground">
                      {t.purpose}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-electric">
                      Ver toolkit completo
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          </Section>
        );
      })}

      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Os toolkits são a espinha do nosso método
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Cada card acima abre o toolkit completo. Quer ver o método
            aplicado ao seu negócio? Comece pelo diagnóstico.
          </p>
          <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
        </div>
      </Section>
    </>
  );
}
