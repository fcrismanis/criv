import type { Metadata } from "next";
import {
  MessageCircle,
  Search,
  Gauge,
  Target,
  FileText,
  Users,
} from "lucide-react";

import {
  PageHero,
  Section,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Hermes",
  description:
    "Hermes é o consultor de inteligência operacional da CRIV: conversa com sua operação, identifica gargalos, calcula maturidade e prepara o diagnóstico antes da reunião comercial.",
};

const comoFunciona = [
  {
    icon: MessageCircle,
    title: "Como conversa",
    description:
      "Tom direto e sem jargão de vendedor. Hermes pergunta pra entender de verdade — se a resposta é vaga, ele aprofunda até achar o processo real por trás.",
  },
  {
    icon: Search,
    title: "Como identifica gargalos",
    description:
      "Cruza frequência, quem executa e impacto de cada processo citado. Diferencia sintoma de causa antes de sugerir qualquer automação.",
  },
  {
    icon: Gauge,
    title: "Como calcula maturidade",
    description:
      "Classifica a operação em uma escala de 0 a 4 — de caótico a orientado a dado — com base nos sinais da conversa, nunca perguntando o score direto.",
  },
  {
    icon: Target,
    title: "Como identifica oportunidades",
    description:
      "Aponta de 1 a 3 oportunidades plausíveis de automação, com estimativa de ganho em tempo — sem prometer solução técnica fechada.",
  },
  {
    icon: FileText,
    title: "Como monta o diagnóstico",
    description:
      "Reúne perfil, gargalo principal e maturidade operacional num diagnóstico que o próprio cliente reconhece como retrato fiel da operação.",
  },
  {
    icon: Users,
    title: "Como prepara a reunião",
    description:
      "Gera um resumo executivo estruturado para a equipe comercial — a reunião começa no ponto certo, sem redescobrir a operação do zero.",
  },
];

export default function HermesPage() {
  return (
    <>
      <PageHero
        showMark
        eyebrow="Hermes"
        title="O primeiro consultor da CRIV não é um chatbot."
        description="Hermes é o Consultor de Inteligência Operacional da CRIV: conversa com sua operação, identifica gargalos reais e prepara o terreno para uma conversa comercial que já começa no ponto certo."
      >
        <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
        <SecondaryCta href="/agendar">Falar com a equipe</SecondaryCta>
      </PageHero>

      <Section
        eyebrow="Quem é Hermes"
        title="Consultor, não atendente"
        description="O nome vem do mensageiro: ponte entre a operação real do seu negócio e a clareza que a CRIV entrega. Hermes não vende software — ele entende processo, com o raciocínio de um consultor sênior e a acessibilidade de uma conversa direta."
      >
        <div className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            Ele não substitui a reunião comercial com a Janaina — ele a
            prepara. Cada conversa com Hermes converge para um diagnóstico
            concreto, nunca fica só no papo.
          </p>
        </div>
      </Section>

      <Section
        muted
        dotGrid
        eyebrow="Como funciona"
        title="Da conversa ao resumo executivo"
        description="Seis capacidades que transformam uma conversa solta em inteligência operacional estruturada."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {comoFunciona.map((item) => (
            <Card key={item.title} className="flex flex-col gap-4 p-6">
              <item.icon className="h-6 w-6 text-electric" aria-hidden="true" />
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Status"
        title="Em construção"
        description="Hermes hoje é arquitetura e desenho de conversa — documentação completa de personalidade, fluxo, regras e prompts. A próxima etapa é a implementação funcional."
      >
        <div className="mx-auto max-w-2xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            Enquanto isso, o diagnóstico gratuito da CRIV já está disponível
            e segue o mesmo espírito: entender sua operação antes de falar de
            automação.
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Quer ver esse raciocínio aplicado hoje?
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Faça o diagnóstico gratuito da CRIV e entenda onde sua operação
            trava.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <SecondaryCta href="/sobre">Conhecer a CRIV</SecondaryCta>
          </div>
        </div>
      </Section>
    </>
  );
}
