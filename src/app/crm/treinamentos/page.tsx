import type { Metadata } from "next";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Treinamentos | CRIV",
  description: "Trilhas de treinamento interno da equipe CRIV. Dados de demonstração.",
};

type TreinamentoMock = {
  id: string;
  titulo: string;
  categoria: string;
  duracao: string;
  progresso: number;
};

const treinamentos: TreinamentoMock[] = [
  { id: "tr-1", titulo: "Fundamentos de Automação WhatsApp", categoria: "Produto", duracao: "45min", progresso: 100 },
  { id: "tr-2", titulo: "Atendimento com Hermes", categoria: "Suporte", duracao: "30min", progresso: 60 },
  { id: "tr-3", titulo: "Diagnóstico Comercial na Prática", categoria: "Comercial", duracao: "1h", progresso: 20 },
  { id: "tr-4", titulo: "Segurança e LGPD para CRIV", categoria: "Compliance", duracao: "50min", progresso: 0 },
];

export default function TreinamentosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Treinamentos</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Trilhas de capacitação da equipe. Dados de demonstração — sem persistência.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {treinamentos.map((tr) => (
          <Card key={tr.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
              <CardTitle className="text-base">{tr.titulo}</CardTitle>
              <Badge variant="outline">{tr.categoria}</Badge>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-primary" style={{ width: `${tr.progresso}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{tr.duracao}</span>
                <span>{tr.progresso}% concluído</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
