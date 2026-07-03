import type { Metadata } from "next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Projetos | CRIV",
  description: "Painel interno de projetos em execução. Dados de demonstração.",
};

type ProjetoMock = {
  id: string;
  nome: string;
  cliente: string;
  status: "planejamento" | "execucao" | "revisao" | "concluido";
  progresso: number;
  responsavel: string;
  prazo: string;
};

const statusLabel: Record<ProjetoMock["status"], string> = {
  planejamento: "Planejamento",
  execucao: "Em execução",
  revisao: "Em revisão",
  concluido: "Concluído",
};

const projetos: ProjetoMock[] = [
  { id: "proj-1", nome: "Automação WhatsApp", cliente: "Loja Boa Vista", status: "execucao", progresso: 65, responsavel: "comercial@criv.dev", prazo: "20/07/2026" },
  { id: "proj-2", nome: "Agente de Atendimento", cliente: "Clínica Vitalis", status: "planejamento", progresso: 15, responsavel: "suporte@criv.dev", prazo: "05/08/2026" },
  { id: "proj-3", nome: "Dashboard Financeiro", cliente: "Prado Contabilidade", status: "revisao", progresso: 90, responsavel: "comercial@criv.dev", prazo: "10/07/2026" },
  { id: "proj-4", nome: "Integração CRM", cliente: "Studio Neon", status: "concluido", progresso: 100, responsavel: "suporte@criv.dev", prazo: "28/06/2026" },
];

export default function ProjetosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Projetos</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Projetos em andamento e concluídos. Dados de demonstração — sem persistência.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {projetos.map((projeto) => (
          <Card key={projeto.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
              <div>
                <CardTitle className="text-base">{projeto.nome}</CardTitle>
                <p className="text-xs text-muted-foreground">{projeto.cliente}</p>
              </div>
              <Badge variant="secondary">{statusLabel[projeto.status]}</Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${projeto.progresso}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{projeto.responsavel}</span>
                <span>Prazo: {projeto.prazo}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
