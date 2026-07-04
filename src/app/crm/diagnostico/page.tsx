import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { listDiagnosticos, listLeads } from "@/lib/supabase/crm-repo";
import type { DiagnosticoAnswers } from "@/types/diagnostico";

export const metadata: Metadata = {
  title: "Diagnóstico | CRIV",
  description: "Diagnósticos gratuitos recebidos, visão interna. Dados de demonstração.",
};

type DiagnosticoRow = {
  id: string;
  nome: string;
  empresa: string;
  segmento: string;
  score: number;
  data: string;
  status: "novo" | "qualificado" | "convertido" | "contatado" | "descartado";
};

const statusLabel: Record<DiagnosticoRow["status"], string> = {
  novo: "Novo",
  qualificado: "Qualificado",
  convertido: "Convertido",
  contatado: "Contatado",
  descartado: "Descartado",
};

const mockDiagnosticos: DiagnosticoRow[] = [
  { id: "diag-1", nome: "Marina Alves", empresa: "Loja Boa Vista", segmento: "Varejo", score: 82, data: "01/07/2026", status: "convertido" },
  { id: "diag-2", nome: "Rafael Souza", empresa: "Clínica Vitalis", segmento: "Saúde", score: 74, data: "29/06/2026", status: "qualificado" },
  { id: "diag-3", nome: "Juliana Prado", empresa: "Prado Contabilidade", segmento: "Serviços", score: 58, data: "28/06/2026", status: "novo" },
  { id: "diag-4", nome: "Bruno Lima", empresa: "Studio Neon", segmento: "Design", score: 91, data: "26/06/2026", status: "qualificado" },
];

async function buildDiagnosticos(): Promise<{ usingMock: boolean; diagnosticos: DiagnosticoRow[] }> {
  if (!isSupabaseConfigured()) {
    return { usingMock: true, diagnosticos: mockDiagnosticos };
  }

  const [diagnosticoRows, leadRows] = await Promise.all([listDiagnosticos(), listLeads()]);
  if (diagnosticoRows.length === 0) {
    return { usingMock: true, diagnosticos: mockDiagnosticos };
  }

  const leadsById = new Map(leadRows.map((lead) => [lead.id, lead]));

  const diagnosticos: DiagnosticoRow[] = diagnosticoRows.map((d) => {
    const lead = leadsById.get(d.lead_id ?? "");
    const respostas = d.respostas as DiagnosticoAnswers | null;
    return {
      id: d.id,
      nome: lead?.nome ?? respostas?.nome ?? "—",
      empresa: lead?.empresa ?? respostas?.empresa ?? "—",
      segmento: lead?.segmento ?? respostas?.segmento ?? "—",
      score: d.score ?? 0,
      data: new Date(d.created_at).toLocaleDateString("pt-BR"),
      status: (d.status as DiagnosticoRow["status"]) ?? "novo",
    };
  });

  return { usingMock: false, diagnosticos };
}

export default async function DiagnosticoInternoPage() {
  const { usingMock, diagnosticos } = await buildDiagnosticos();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Diagnóstico</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Diagnósticos gratuitos recebidos pelo site.{" "}
        {usingMock ? "Dados de demonstração — sem persistência." : "Dados reais do Supabase."}
      </p>

      <div className="mt-12 overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="bg-secondary/40 text-left text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-medium">Nome</th>
              <th className="px-4 py-3 font-medium">Empresa</th>
              <th className="px-4 py-3 font-medium">Segmento</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3 font-medium">Data</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {diagnosticos.map((d) => (
              <tr key={d.id}>
                <td className="px-4 py-3 font-medium text-foreground">{d.nome}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.empresa}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.segmento}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.score}</td>
                <td className="px-4 py-3 text-muted-foreground">{d.data}</td>
                <td className="px-4 py-3">
                  <Badge variant={d.status === "convertido" ? "default" : "secondary"}>
                    {statusLabel[d.status]}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
