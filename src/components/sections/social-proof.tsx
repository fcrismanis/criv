import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Wrench,
} from "lucide-react";

import { Card } from "@/components/ui/card";

const EXAMPLES = [
  {
    icon: Stethoscope,
    segment: "Clínica Odontológica",
    before:
      "Recepção sobrecarregada respondendo WhatsApp o dia todo e agenda com faltas frequentes por falta de confirmação.",
    automated:
      "Atendimento inicial, confirmação de consultas e lembrete automático via WhatsApp.",
    result: "Redução estimada de 60% no tempo gasto com agendamento manual.",
    detail: "Agente conversacional integrado à agenda + disparo automático de lembretes.",
    timeframe: "2 a 3 semanas",
  },
  {
    icon: Briefcase,
    segment: "Escritório de Contabilidade",
    before:
      "Equipe cobrando documentos de clientes manualmente todo mês por e-mail e planilha de controle desatualizada.",
    automated:
      "Coleta de documentos, cobrança recorrente e organização automática por cliente.",
    result: "Estimativa de 15h/mês recuperadas por contador na operação.",
    detail: "Fluxo automatizado de coleta + integração com armazenamento em nuvem.",
    timeframe: "3 a 4 semanas",
  },
  {
    icon: ShoppingBag,
    segment: "E-commerce de Moda",
    before:
      "Dúvidas de pedido e troca respondidas manualmente, gerando fila de atendimento e clientes insatisfeitos.",
    automated:
      "Status de pedido, trocas e dúvidas frequentes respondidas automaticamente.",
    result: "Estimativa de queda de 40% no volume de tickets manuais.",
    detail: "Agente integrado ao sistema de pedidos + base de respostas frequentes.",
    timeframe: "2 semanas",
  },
];

export function SocialProof() {
  return (
    <section className="border-b border-border bg-secondary/10">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Na prática, é assim que funciona
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Exemplos reais de como a automação muda a operação de empresas
            como a sua.
          </p>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Wrench className="size-3.5" aria-hidden="true" />
            Exemplos ilustrativos baseados em cenários comuns — não são cases
            de clientes reais.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {EXAMPLES.map(
            ({ icon: Icon, segment, before, automated, result, detail, timeframe }) => (
              <Card key={segment} className="relative flex flex-col gap-4 overflow-hidden p-6">
                <div
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-electric/60 via-pulse/60 to-transparent"
                  aria-hidden="true"
                />
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground">
                  <Icon className="size-3.5" aria-hidden="true" />
                  {segment}
                </span>

                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    Situação antes
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{before}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    O que foi automatizado
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{automated}</p>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    Resultado
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-highlight">
                    {result}
                  </p>
                </div>

                <div className="mt-auto flex flex-col gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
                  <span className="flex items-start gap-1.5">
                    <Sparkles className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                    {detail}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5 shrink-0" aria-hidden="true" />
                    Tempo de implementação: {timeframe}
                  </span>
                </div>
              </Card>
            ),
          )}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg font-medium">
            Quer ver o que seria possível no seu negócio?
          </p>
          <Link
            href="/diagnostico"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Fazer diagnóstico do meu negócio
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
