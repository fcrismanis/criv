import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type StageMock = {
  nome: string;
  count: number;
  valor: number;
};

function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}

export function StageCard({ stage }: { stage: StageMock }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {stage.nome}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-2xl font-semibold text-foreground">{stage.count}</p>
        <p className="text-xs text-muted-foreground">{formatBRL(stage.valor)}</p>
      </CardContent>
    </Card>
  );
}
