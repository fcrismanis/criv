import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Chamados | CRIV",
  description: "Fila de chamados de suporte CRIV. Dados de demonstração.",
};

type ChamadoMock = {
  id: string;
  titulo: string;
  cliente: string;
  prioridade: "baixa" | "media" | "alta";
  status: "aberto" | "em-atendimento" | "resolvido";
  atualizado: string;
};

const prioridadeLabel: Record<ChamadoMock["prioridade"], string> = {
  baixa: "Baixa",
  media: "Média",
  alta: "Alta",
};

const statusLabel: Record<ChamadoMock["status"], string> = {
  aberto: "Aberto",
  "em-atendimento": "Em atendimento",
  resolvido: "Resolvido",
};

const chamados: ChamadoMock[] = [
  { id: "ch-1042", titulo: "Fluxo de automação parou de responder", cliente: "Loja Boa Vista", prioridade: "alta", status: "em-atendimento", atualizado: "há 1h" },
  { id: "ch-1041", titulo: "Dúvida sobre integração ERP", cliente: "Prado Contabilidade", prioridade: "media", status: "aberto", atualizado: "há 3h" },
  { id: "ch-1039", titulo: "Solicitação de nova automação", cliente: "Clínica Vitalis", prioridade: "baixa", status: "aberto", atualizado: "ontem" },
  { id: "ch-1035", titulo: "Erro no envio de relatório mensal", cliente: "Studio Neon", prioridade: "alta", status: "resolvido", atualizado: "2 dias" },
];

export default function ChamadosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Chamados</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Fila de suporte. Escalonamento via Hermes para {" "}
        <span className="font-medium text-foreground">suporte@criv.dev</span>. Dados de
        demonstração — sem persistência.
      </p>

      <div className="mt-12 divide-y divide-border rounded-lg border border-border">
        {chamados.map((ch) => (
          <div key={ch.id} className="flex flex-wrap items-center gap-3 px-4 py-4">
            <span className="w-20 shrink-0 text-xs font-mono text-muted-foreground">{ch.id}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{ch.titulo}</p>
              <p className="text-xs text-muted-foreground">{ch.cliente} · {ch.atualizado}</p>
            </div>
            <Badge variant={ch.prioridade === "alta" ? "default" : "outline"}>
              {prioridadeLabel[ch.prioridade]}
            </Badge>
            <Badge variant="secondary">{statusLabel[ch.status]}</Badge>
          </div>
        ))}
      </div>
    </section>
  );
}
