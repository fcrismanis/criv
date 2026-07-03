import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type OpportunityMock = {
  id: string;
  titulo: string;
  estagio: string;
  valorEstimado: number;
  probabilidade: number;
};

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export function OpportunityCard({ opportunity }: { opportunity: OpportunityMock }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
        <p className="text-sm font-semibold text-foreground">{opportunity.titulo}</p>
        <Badge variant="secondary">{opportunity.estagio}</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0 text-xs text-muted-foreground">
        <span>{formatBRL(opportunity.valorEstimado)}</span>
        <span>{opportunity.probabilidade}% prob.</span>
      </CardContent>
    </Card>
  );
}
