import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ScoreCard({
  scoreMedio,
  totalLeads,
}: {
  scoreMedio: number;
  totalLeads: number;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Score médio de diagnóstico
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-2xl font-semibold text-foreground">{scoreMedio}/100</p>
        <p className="text-xs text-muted-foreground">{totalLeads} leads avaliados</p>
      </CardContent>
    </Card>
  );
}
