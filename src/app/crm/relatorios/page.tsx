import type { Metadata } from "next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Relatórios | CRIV",
  description: "Relatórios internos de performance e faturamento CRIV. Dados de demonstração.",
};

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

const kpis = [
  { label: "Faturamento mês", valor: formatBRL(84500) },
  { label: "Novos clientes", valor: "6" },
  { label: "Ticket médio", valor: formatBRL(14083) },
  { label: "Churn", valor: "2,1%" },
];

const relatorios = [
  { id: "rel-1", nome: "Faturamento Q2 2026", tipo: "Financeiro", data: "01/07/2026" },
  { id: "rel-2", nome: "Performance de Diagnósticos", tipo: "Comercial", data: "28/06/2026" },
  { id: "rel-3", nome: "Satisfação de Suporte", tipo: "Suporte", data: "25/06/2026" },
  { id: "rel-4", nome: "Uso de Automações", tipo: "Produto", data: "20/06/2026" },
];

export default function RelatoriosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Relatórios</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Indicadores e relatórios internos. Dados de demonstração — sem persistência.
      </p>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.label}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-2xl font-semibold text-foreground">{kpi.valor}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-12">
        <h2 className="text-lg font-semibold text-foreground">Relatórios recentes</h2>
        <div className="mt-4 divide-y divide-border rounded-lg border border-border">
          {relatorios.map((rel) => (
            <div key={rel.id} className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium text-foreground">{rel.nome}</span>
              <span className="text-muted-foreground">{rel.tipo}</span>
              <span className="text-muted-foreground">{rel.data}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
