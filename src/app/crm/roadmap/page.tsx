import type { Metadata } from "next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Roadmap | CRIV",
  description: "Roadmap trimestral interno CRIV. Dados de demonstração.",
};

type ItemRoadmap = {
  id: string;
  titulo: string;
  trimestre: string;
  status: "planejado" | "em-progresso" | "entregue";
  descricao: string;
};

const statusLabel: Record<ItemRoadmap["status"], string> = {
  planejado: "Planejado",
  "em-progresso": "Em progresso",
  entregue: "Entregue",
};

const itens: ItemRoadmap[] = [
  { id: "rm-1", titulo: "Hermes v2 — Assistente CRIV", trimestre: "Q3 2026", status: "em-progresso", descricao: "Escalonamento automático para suporte e comercial." },
  { id: "rm-2", titulo: "Portal do Cliente", trimestre: "Q3 2026", status: "em-progresso", descricao: "Área logada com projetos, chamados e relatórios." },
  { id: "rm-3", titulo: "Toolkits de Automação v2", trimestre: "Q4 2026", status: "planejado", descricao: "Novos conectores WhatsApp e ERP." },
  { id: "rm-4", titulo: "Diagnóstico Gratuito v1", trimestre: "Q2 2026", status: "entregue", descricao: "Formulário de diagnóstico com score automático." },
];

export default function RoadmapPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Roadmap</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Planejamento trimestral de produto. Dados de demonstração — sem persistência.
      </p>

      <div className="mt-12 space-y-4">
        {itens.map((item) => (
          <Card key={item.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
              <div>
                <CardTitle className="text-base">{item.titulo}</CardTitle>
                <p className="text-xs text-muted-foreground">{item.trimestre}</p>
              </div>
              <Badge variant={item.status === "entregue" ? "default" : "secondary"}>
                {statusLabel[item.status]}
              </Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground">{item.descricao}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
