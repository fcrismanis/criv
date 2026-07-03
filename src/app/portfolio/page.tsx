import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";

import {
  PageHero,
  Section,
  Stat,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";
import {
  companyFacts,
  credentials,
  founders,
  methodology,
} from "@/config/institucional";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Conheça a CRIV: empresa brasileira de tecnologia, processos, governança e automação, com CNPJ ativo desde 2018 e foco em pequenas e médias empresas.",
};

const whatWeDo = [
  {
    title: "Automação inteligente",
    description:
      "Transformamos trabalho manual repetitivo em fluxos automatizados confiáveis, desenhados sobre o processo real da sua empresa.",
  },
  {
    title: "Agentes de IA",
    description:
      "Construímos agentes que leem, decidem e agem — atendimento, triagem, follow-up e conciliação — com escopo e limites claros.",
  },
  {
    title: "Processos e governança",
    description:
      "Mapeamos, padronizamos e colocamos controle onde antes havia improviso, com base em ISO, ITIL, COBIT e PMI.",
  },
  {
    title: "Inteligência operacional",
    description:
      "Consolidamos dados dispersos em relatórios prontos para decisão, para você operar com número e não com achismo.",
  },
];

const trustReasons = [
  `Empresa constituída, com ${companyFacts.cnpjStatus.toLowerCase()} desde ${companyFacts.foundedDate}.`,
  `Mais de ${companyFacts.yearsActive} anos de existência empresarial.`,
  "Fundada e conduzida por quem executa: Fabio e Janaina.",
  "Método apoiado em frameworks reconhecidos (ISO, ITIL, COBIT, PMI).",
  "Diagnóstico antes da venda — nada de automação genérica empurrada às cegas.",
  "Foco declarado em pequenas e médias empresas brasileiras.",
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        showMark
        eyebrow="Portfólio institucional"
        title="Tecnologia, processo e automação para empresas brasileiras."
        description="A CRIV existe para libertar pequenas e médias empresas do trabalho manual repetitivo — unindo engenharia, governança e agentes de IA em automações que respeitam o jeito real de cada operação."
      >
        <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
        <SecondaryCta href="/apresentacao">Ver apresentação</SecondaryCta>
      </PageHero>

      {/* Números / credenciais em destaque */}
      <Section muted>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <Stat value={`${companyFacts.foundedYear}`} label="CNPJ ativo desde 10/01" />
          <Stat value={`${companyFacts.yearsActive}+ anos`} label="De existência empresarial" />
          <Stat value="2" label="Fundadores que executam" />
          <Stat value="PMEs" label="Foco no mercado brasileiro" />
        </div>
      </Section>

      {/* Quem somos */}
      <Section
        eyebrow="Quem somos"
        title="Uma empresa de tecnologia com raiz em processo"
        description="A CRIV nasceu da união entre engenharia e governança. Não vendemos ferramenta: entendemos como sua empresa trabalha e construímos a automação certa para ela."
      >
        <div className="mx-auto max-w-3xl text-center text-base leading-relaxed text-muted-foreground">
          <p>
            Atuamos nas quatro frentes que sustentam uma operação saudável —{" "}
            {companyFacts.segments.join(", ")} — sempre começando pelo
            diagnóstico do processo real, nunca pela venda de tecnologia
            genérica. É isso que separa automação que dura de automação que
            vira problema.
          </p>
        </div>
      </Section>

      {/* O que fazemos */}
      <Section
        muted
        dotGrid
        eyebrow="O que fazemos"
        title="Quatro frentes, um objetivo: menos trabalho manual"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {whatWeDo.map((item) => (
            <Card key={item.title} className="p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Por que confiar */}
      <Section
        eyebrow="Por que confiar"
        title="Empresa constituída, método comprovado"
        description="Confiança não se pede, se demonstra. Aqui está o que sustenta a nossa."
      >
        <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
          {trustReasons.map((reason) => (
            <li key={reason} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 size-5 shrink-0 text-electric"
                aria-hidden="true"
              />
              <span className="text-sm leading-relaxed text-muted-foreground">
                {reason}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Experiência técnica / credenciais */}
      <Section
        muted
        eyebrow="Experiência técnica"
        title="Frameworks que dão base ao nosso método"
        description="A automação da CRIV tem controle e previsibilidade porque nasce de anos de prática em governança e gestão de tecnologia."
      >
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {credentials.map((c) => (
            <Card key={c.label} className="flex flex-col gap-2 p-6">
              <span className="font-mono text-xl font-semibold text-electric">
                {c.label}
              </span>
              <span className="text-sm text-muted-foreground">
                {c.description}
              </span>
            </Card>
          ))}
        </div>
      </Section>

      {/* Fundadores */}
      <Section
        eyebrow="Fundadores"
        title="Feita por quem executa"
        description="Fabio e Janaina fundaram a CRIV e continuam com a mão na operação de cada projeto."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <Card key={f.name} className="flex flex-col gap-4 p-8">
              <div>
                <h3 className="text-xl font-semibold">{f.name}</h3>
                <p className="mt-1 text-sm font-medium text-electric">
                  {f.role}
                </p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.focus}
              </p>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-4">
                {f.credentials.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-highlight"
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <SecondaryCta href="/sobre">Ler as biografias completas</SecondaryCta>
        </div>
      </Section>

      {/* Metodologia */}
      <Section
        muted
        dotGrid
        eyebrow="Como trabalhamos"
        title="Metodologia CRIV"
        description="Quatro etapas do primeiro contato à parceria de longo prazo."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {methodology.map((m) => (
            <div
              key={m.step}
              className="flex flex-col gap-3 rounded-lg border border-border bg-card/60 p-6"
            >
              <span className="font-mono text-sm font-semibold text-electric">
                {m.step}
              </span>
              <h3 className="text-lg font-semibold">{m.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {m.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA final */}
      <Section>
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Pronto para ver onde a automação encaixa no seu negócio?
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Comece pelo diagnóstico gratuito. Em poucos minutos você recebe uma
            leitura inicial das oportunidades na sua operação.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <SecondaryCta href="/toolkits">Conhecer os toolkits</SecondaryCta>
          </div>
        </div>
      </Section>
    </>
  );
}
