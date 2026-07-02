import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Calculator,
  ChefHat,
  ShoppingCart,
  Stethoscope,
  Wrench,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const SEGMENTS = [
  {
    icon: Stethoscope,
    category: "Saúde",
    title: "Clínicas e Consultórios",
    problem: "Agenda lotada de ligações e pacientes que não confirmam presença.",
    automation: "Confirmação e lembrete automático de consultas, triagem inicial via chat.",
    result: "Até 40% menos faltas",
    href: "/solucoes/clinicas",
  },
  {
    icon: Calculator,
    category: "Contabilidade",
    title: "Escritórios Contábeis",
    problem: "Coleta manual de documentos e cobrança repetitiva de clientes.",
    automation: "Solicitação automática de documentos, lembretes de prazos e conciliação.",
    result: "Economia de 15h/semana",
    href: "/solucoes/contabilidade",
  },
  {
    icon: ShoppingCart,
    category: "Varejo",
    title: "E-commerce e Lojas Online",
    problem: "Suporte sobrecarregado com dúvidas repetidas de pedido e entrega.",
    automation: "Atendimento automático de status de pedido, trocas e recuperação de carrinho.",
    result: "Resposta em segundos",
    href: "/solucoes/ecommerce",
  },
  {
    icon: Building2,
    category: "Imóveis",
    title: "Imobiliárias",
    problem: "Leads esfriam por falta de resposta rápida e agendamento manual de visitas.",
    automation: "Qualificação automática de leads e agendamento de visitas sem intervenção.",
    result: "2x mais visitas agendadas",
    href: "/solucoes/imobiliarias",
  },
  {
    icon: Wrench,
    category: "Serviços",
    title: "Prestadores de Serviço",
    problem: "Orçamentos e agendamentos feitos manualmente, um a um, pelo WhatsApp.",
    automation: "Orçamento automático, agendamento e confirmação de horários.",
    result: "Menos retrabalho na agenda",
    href: "/solucoes/prestadores-de-servico",
  },
  {
    icon: ChefHat,
    category: "Alimentação",
    title: "Restaurantes e Delivery",
    problem: "Pedidos por telefone travam a cozinha e geram erros de anotação.",
    automation: "Pedidos automáticos por chat, confirmação e atualização de status.",
    result: "Menos erros de pedido",
    href: "/solucoes/restaurantes",
  },
];

export function SolutionsGrid() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Soluções por segmento
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Cada negócio tem seus próprios gargalos. Veja como automatizamos
            processos manuais em segmentos como o seu.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SEGMENTS.map(
            ({ icon: Icon, category, title, problem, automation, result, href }) => (
              <Link key={title} href={href} className="group block h-full">
                <Card className="flex h-full flex-col gap-4 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/50 text-primary">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {category}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold">{title}</h3>

                  <div className="flex flex-1 flex-col gap-2 text-sm leading-relaxed text-muted-foreground">
                    <p>
                      <span className="font-medium text-foreground">Problema: </span>
                      {problem}
                    </p>
                    <p>
                      <span className="font-medium text-foreground">Automatizamos: </span>
                      {automation}
                    </p>
                  </div>

                  <p className="text-sm font-semibold text-primary">{result}</p>

                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary group-hover:underline">
                    Ver soluções para {title.toLowerCase()}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </Card>
              </Link>
            )
          )}
        </div>

        <div className="mx-auto mt-16 max-w-xl text-center">
          <h3 className="text-xl font-semibold">Não encontrou o seu segmento?</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Atendemos qualquer empresa com processos manuais que possam ser
            automatizados. Faça o diagnóstico e descubra o que é possível no
            seu caso.
          </p>
          <Link
            href="/diagnostico"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Fazer diagnóstico personalizado
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
