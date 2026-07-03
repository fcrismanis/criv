import type { Metadata } from "next";
import {
  Search,
  ListTree,
  Target,
  Calculator,
  Users,
  CheckCircle2,
} from "lucide-react";

import {
  PageHero,
  Section,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Metodologia",
  description:
    "Como a CRIV avalia processos, prioriza automações e estima retorno antes de propor qualquer solução — método, não achismo.",
};

const steps = [
  {
    icon: Search,
    title: "Diagnóstico do processo real",
    description:
      "Mapeamos como o trabalho acontece hoje, do início ao fim — quem faz, com que ferramenta, quanto tempo leva e onde trava. Sem isso, qualquer automação é aposta.",
  },
  {
    icon: ListTree,
    title: "Mapa de processo estruturado",
    description:
      "Cada etapa vira um mapa claro: gatilho, passos, gargalos, dependências. O cliente enxerga o próprio processo com a mesma clareza que a gente.",
  },
  {
    icon: Target,
    title: "Priorização por impacto x esforço",
    description:
      "Cada oportunidade é avaliada por impacto real na operação e esforço de implementação. Resultado rápido primeiro, apostas maiores em fase própria.",
  },
  {
    icon: Calculator,
    title: "Estimativa de retorno (ROI)",
    description:
      "Antes de propor investimento, calculamos retorno esperado com base em dados reais do cliente — tempo economizado, custo reduzido, payback estimado.",
  },
  {
    icon: Users,
    title: "Reunião conduzida, não vendida",
    description:
      "A avaliação é guiada por perguntas, não por discurso de venda. O objetivo da primeira conversa é entender o negócio — proposta vem depois, com base no que foi ouvido.",
  },
  {
    icon: CheckCircle2,
    title: "Clareza no final",
    description:
      "O cliente sai da reunião sabendo exatamente o que foi identificado, o que será priorizado e qual o próximo passo — nunca com vaguidão ou promessa genérica.",
  },
];

export default function MetodologiaPage() {
  return (
    <>
      <PageHero
        eyebrow="Metodologia CRIV"
        title="Automação séria começa por entender o processo, não por vender ferramenta."
        description="Antes de qualquer proposta, avaliamos como o trabalho realmente acontece na sua empresa. É essa disciplina que garante que a automação entregue retorno de verdade — não só tecnologia por tecnologia."
      >
        <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
        <SecondaryCta href="/agendar">Agendar conversa</SecondaryCta>
      </PageHero>

      <Section
        eyebrow="Como avaliamos"
        title="Seis etapas, uma disciplina"
        description="Cada avaliação de processo segue a mesma estrutura — independente do segmento ou tamanho da empresa."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <Card key={step.title} className="flex flex-col gap-4 p-8">
              <div className="flex size-11 items-center justify-center rounded-md bg-gradient-to-br from-electric to-pulse text-white">
                <step.icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        muted
        dotGrid
        eyebrow="Como priorizamos"
        title="Resultado rápido primeiro, escala depois"
        description="Nem toda automação tem o mesmo peso. Priorizamos pelo que gera retorno real mais rápido, e organizamos o resto em fases."
      >
        <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-3">
          <Card className="p-6 text-center">
            <p className="font-mono text-sm font-semibold uppercase tracking-wide text-electric">
              Fase 1 · 0-30 dias
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Ganhos rápidos: alto impacto, baixo esforço de implementação.
            </p>
          </Card>
          <Card className="p-6 text-center">
            <p className="font-mono text-sm font-semibold uppercase tracking-wide text-electric">
              Fase 2 · 30-60 dias
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Consolidação: ajustes com base em uso real, automações de complexidade média.
            </p>
          </Card>
          <Card className="p-6 text-center">
            <p className="font-mono text-sm font-semibold uppercase tracking-wide text-electric">
              Fase 3 · 60-90 dias
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Escala: integrações mais complexas, apostas de maior retorno estrutural.
            </p>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="Como estimamos ROI"
        title="Retorno com base em dado, não em promessa"
        description="Calculamos economia estimada a partir do custo real do processo hoje — tempo gasto, custo-hora da equipe, volume de execução — e uma taxa de redução conservadora por tipo de automação."
      >
        <div className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            O cliente sempre vê a conta por trás do número: quanto custa o
            processo hoje, quanto esperamos economizar e em quanto tempo o
            investimento se paga. Sem estimativa inflada — quando o dado é
            incompleto, dizemos isso com todas as letras.
          </p>
        </div>
      </Section>

      <Section
        muted
        eyebrow="Conduzida por Janaina"
        title="Uma pessoa, um método, sem improviso"
        description="A avaliação comercial da CRIV é conduzida com o mesmo roteiro em toda conversa — perguntas estruturadas, checklist de descoberta, critérios objetivos de priorização."
      >
        <div className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            Você não recebe um discurso de vendas genérico. Recebe perguntas
            sobre como seu processo funciona de verdade, e sai da conversa
            sabendo exatamente o que foi identificado e qual o próximo passo —
            com prioridade clara e retorno estimado, antes de qualquer
            proposta ser formalizada.
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Quer ver esse método aplicado na sua operação?
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Comece pelo diagnóstico gratuito ou agende uma conversa direta com
            nosso time comercial.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <SecondaryCta href="/agendar">Agendar conversa</SecondaryCta>
          </div>
        </div>
      </Section>
    </>
  );
}
