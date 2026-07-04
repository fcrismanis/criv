import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PrimaryCta, SecondaryCta } from "@/components/institucional/institucional";
import {
  ApresentacaoNav,
  type ApresentacaoSlide,
} from "@/components/apresentacao/apresentacao-nav";
import {
  automationExamples,
  companyFacts,
  credentials,
  founders,
  methodology,
  toolkits,
} from "@/config/institucional";

export const metadata: Metadata = {
  title: "Apresentação Institucional",
  description:
    "Apresentação institucional da CRIV: o problema do trabalho manual, agentes de IA, diagnóstico operacional, metodologia, credenciais e próximos passos.",
};

/** Índice usado pelo componente de navegação lateral (client-side). */
const SLIDES: ApresentacaoSlide[] = [
  { id: "capa", n: "01", label: "Capa" },
  { id: "problema", n: "02", label: "O problema das empresas" },
  { id: "custo", n: "03", label: "O custo do trabalho manual" },
  { id: "o-que-fazemos", n: "04", label: "O que a CRIV faz" },
  { id: "agentes-ia", n: "05", label: "Agentes de IA" },
  { id: "diagnostico", n: "06", label: "Diagnóstico operacional" },
  { id: "metodologia", n: "07·08", label: "Como trabalhamos · Metodologia" },
  { id: "toolkits", n: "09", label: "Toolkits e documentos" },
  { id: "fundadores", n: "10·11", label: "Fundadores" },
  { id: "credenciais", n: "12", label: "Credenciais" },
  { id: "empresa", n: "13", label: "Empresa constituída" },
  { id: "exemplos", n: "14", label: "Exemplos de automações" },
  { id: "proximos-passos", n: "15", label: "Próximos passos" },
];

/** Um "slide" da apresentação — seção full-height com número e fundo alternado. */
function Slide({
  id,
  n,
  eyebrow,
  title,
  children,
  variant = "plain",
}: {
  id: string;
  n: string;
  eyebrow?: string;
  title?: React.ReactNode;
  children: React.ReactNode;
  variant?: "plain" | "muted" | "grid";
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative flex min-h-screen scroll-mt-16 snap-start items-center overflow-hidden border-b border-border pb-28",
        variant === "muted" && "bg-secondary/10"
      )}
    >
      {variant === "grid" && (
        <div
          className="bg-grid-tech-center pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
      )}
      <div className="relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center gap-4">
          <span className="font-mono text-sm text-electric">{n}</span>
          <span className="h-px flex-1 bg-gradient-to-r from-electric/40 to-transparent" />
        </div>
        {eyebrow && (
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 className="tracking-display mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        <div className={cn(title && "mt-10")}>{children}</div>
      </div>
    </section>
  );
}

/**
 * CTA secundário discreto, só para esta página: um link de texto (sem
 * borda/fundo) para não competir visualmente com o "Diagnóstico gratuito",
 * que é a ação primária dos slides de fechamento.
 */
function ApresentacaoGhostLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {children}
    </Link>
  );
}

export default function ApresentacaoPage() {
  return (
    <div
      id="apresentacao-scroll"
      className="h-screen snap-y snap-mandatory overflow-y-auto"
    >
      <ApresentacaoNav slides={SLIDES} />

      {/* 1 · Capa */}
      <section
        id="capa"
        className="relative flex min-h-screen scroll-mt-16 snap-start items-center overflow-hidden border-b border-border pb-28"
      >
        <div
          className="bg-grid-tech pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-8 flex justify-center">
            <Logo variant="stacked" size={64} animated />
          </div>
          <Badge variant="outline" className="font-mono uppercase">
            Apresentação institucional
          </Badge>
          <h1 className="tracking-display mx-auto mt-6 max-w-3xl text-4xl font-semibold sm:text-6xl">
            Automação inteligente para empresas brasileiras.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Agentes de IA, automação e inteligência operacional para pequenas e
            médias empresas — com método, governança e foco no processo real.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <ApresentacaoGhostLink href="/portfolio">Ver portfólio</ApresentacaoGhostLink>
          </div>
        </div>
      </section>

      {/* 2 · O problema das empresas */}
      <Slide
        id="problema"
        n="02"
        variant="muted"
        eyebrow="O problema das empresas"
        title="A operação trava no trabalho manual"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "Tarefas repetitivas consomem horas que deveriam ir para o cliente.",
            "Processos vivem na cabeça das pessoas, não no sistema.",
            "Erros de digitação e retrabalho corroem a margem em silêncio.",
          ].map((p) => (
            <Card key={p} className="p-6">
              <p className="text-base leading-relaxed text-muted-foreground">{p}</p>
            </Card>
          ))}
        </div>
      </Slide>

      {/* 3 · O custo do trabalho manual */}
      <Slide
        id="custo"
        n="03"
        variant="grid"
        eyebrow="O custo do trabalho manual"
        title="O que ninguém mede também sai caro"
      >
        <div className="border-t border-border">
          {[
            {
              v: "12h",
              l: "Perdidas por semana em tarefa manual, em média",
              impact: "≈ 48h/mês de time alocado no operacional",
            },
            {
              v: "R$ 2.400",
              l: "Custo operacional escondido por mês (estimado)",
              impact: "R$ 28.800/ano sem linha no orçamento",
            },
            {
              v: "1 erro",
              l: "Basta para desfazer horas de trabalho",
              impact: "Retrabalho não planejado, direto na margem",
            },
            {
              v: "0",
              l: "Visibilidade sobre onde o tempo escoa",
              impact: "Decisão de investimento no escuro",
            },
          ].map((s, i) => (
            <div
              key={s.l}
              className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-1 border-b border-border py-5 sm:grid-cols-[3rem_1fr_auto] sm:gap-x-6"
            >
              <span className="font-mono text-xs text-electric sm:text-sm">
                0{i + 1}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {s.l}
              </span>
              <span className="col-span-2 font-mono text-2xl font-semibold tracking-tight text-highlight sm:col-span-1 sm:text-right sm:text-3xl">
                {s.v}
              </span>
              <span className="col-span-2 text-xs text-muted-foreground/70 sm:col-start-2 sm:col-span-1">
                {s.impact}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Valores estimados com base em projetos similares. Cada diagnóstico gera
          uma análise específica para o negócio.
        </p>
      </Slide>

      {/* 4 · O que a CRIV faz */}
      <Slide
        id="o-que-fazemos"
        n="04"
        variant="muted"
        eyebrow="O que a CRIV faz"
        title="Transformamos processo manual em fluxo automatizado"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {companyFacts.segments.map((seg, i) => (
            <Card key={seg} className="flex items-start gap-4 p-6">
              <span className="font-mono text-sm text-electric">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{seg}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {seg === "Tecnologia" &&
                    "Engenharia e integração de sistemas sob medida."}
                  {seg === "Processos" &&
                    "Mapeamento e padronização do jeito real de operar."}
                  {seg === "Governança" &&
                    "Controle e previsibilidade apoiados em frameworks."}
                  {seg === "Automação" &&
                    "Fluxos e agentes que executam sozinhos, com confiança."}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Slide>

      {/* 5 · Agentes de IA para empresas */}
      <Slide
        id="agentes-ia"
        n="05"
        variant="grid"
        eyebrow="Agentes de IA para empresas"
        title="Agentes que leem, decidem e agem"
      >
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Leem",
              d: "Mensagens, planilhas e sistemas viram entrada estruturada.",
            },
            {
              t: "Decidem",
              d: "Classificam intenção e escolhem a ação certa dentro de limites definidos.",
            },
            {
              t: "Agem",
              d: "Respondem, registram, encaminham e disparam as próximas etapas.",
            },
          ].map((c) => (
            <Card key={c.t} className="p-6">
              <h3 className="text-lg font-semibold text-electric">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {c.d}
              </p>
            </Card>
          ))}
        </div>
      </Slide>

      {/* 6 · Diagnóstico operacional */}
      <Slide
        id="diagnostico"
        n="06"
        variant="muted"
        eyebrow="Diagnóstico operacional"
        title="Entender antes de propor"
      >
        <div className="grid gap-8 md:grid-cols-2">
          <p className="text-base leading-relaxed text-muted-foreground">
            Todo projeto começa por um diagnóstico. Mapeamos o processo real,
            medimos o tempo gasto em cada etapa manual e localizamos os gargalos
            que mais pesam. Só então falamos de automação.
          </p>
          <ul className="flex flex-col gap-3">
            {[
              "Mapa do processo atual, etapa por etapa",
              "Tempo manual medido, não estimado no chute",
              "Dores separadas entre pontuais e estruturais",
              "Oportunidades ordenadas por impacto e esforço",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-electric"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Slide>

      {/* 7 · Como trabalhamos + 8 · Metodologia */}
      <Slide
        id="metodologia"
        n="07 · 08"
        variant="grid"
        eyebrow="Como trabalhamos · Metodologia CRIV"
        title="Do diagnóstico à parceria de longo prazo"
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
      </Slide>

      {/* 9 · Toolkits e documentos */}
      <Slide
        id="toolkits"
        n="09"
        variant="muted"
        eyebrow="Toolkits e documentos"
        title="Método destilado em ferramenta"
      >
        <div className="flex flex-wrap gap-3">
          {toolkits.map((t) => (
            <span
              key={t.slug}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm text-muted-foreground"
            >
              <t.icon className="size-4 text-electric" aria-hidden="true" />
              {t.title}
            </span>
          ))}
        </div>
        <div className="mt-8">
          <SecondaryCta href="/toolkits">Ver todos os toolkits</SecondaryCta>
        </div>
      </Slide>

      {/* 10 · Perfil Fabio + 11 · Perfil Janaina */}
      <Slide
        id="fundadores"
        n="10 · 11"
        variant="grid"
        eyebrow="Fundadores"
        title="Feita por quem executa"
      >
        <div className="grid gap-6 md:grid-cols-2">
          {founders.map((f) => (
            <Card key={f.name} className="flex flex-col gap-4 p-8">
              <div>
                <h3 className="text-xl font-semibold">{f.name}</h3>
                <p className="mt-1 text-sm font-medium text-electric">{f.role}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {f.bio[0]}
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
      </Slide>

      {/* 12 · Credenciais */}
      <Slide
        id="credenciais"
        n="12"
        variant="muted"
        eyebrow="Credenciais"
        title="Frameworks que dão base ao método"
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
      </Slide>

      {/* 13 · Empresa constituída */}
      <Slide
        id="empresa"
        n="13"
        variant="grid"
        eyebrow="Empresa constituída"
        title="CNPJ ativo"
      >
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-4xl font-semibold text-electric">
              {companyFacts.cnpjStatus}
            </span>
            <span className="text-sm text-muted-foreground">
              Empresa brasileira constituída
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-4xl font-semibold text-electric">
              PMEs
            </span>
            <span className="text-sm text-muted-foreground">
              Foco no mercado brasileiro
            </span>
          </div>
        </div>
      </Slide>

      {/* 14 · Exemplos de automações */}
      <Slide
        id="exemplos"
        n="14"
        variant="muted"
        eyebrow="Exemplos de automações"
        title="O que já colocamos para rodar"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          {automationExamples.map((ex) => (
            <Card key={ex.title} className="p-6">
              <h3 className="text-lg font-semibold">{ex.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {ex.description}
              </p>
            </Card>
          ))}
        </div>
      </Slide>

      {/* 15 · Próximos passos */}
      <section
        id="proximos-passos"
        className="relative flex min-h-screen scroll-mt-16 snap-start items-center overflow-hidden pb-28"
      >
        <div
          className="bg-grid-tech-center pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-mono text-sm text-electric">15 · Próximos passos</span>
          <h2 className="tracking-display mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Vamos olhar sua operação juntos?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            O primeiro passo é o diagnóstico gratuito. Em poucos minutos você
            recebe uma leitura inicial das oportunidades de automação no seu
            negócio.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
            <ApresentacaoGhostLink href="/agendar">Agendar uma conversa</ApresentacaoGhostLink>
          </div>
          <p className="mt-10 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Logo variant="mark" size={18} />
            CRIV · Automação inteligente para empresas brasileiras
            <ArrowRight className="size-4" aria-hidden="true" />
          </p>
        </div>
      </section>
    </div>
  );
}
