import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export type LeadMock = {
  id: string;
  nome: string;
  empresa: string;
  origem: string;
  score: number | null;
  responsavel: string;
};

export function LeadCard({ lead }: { lead: LeadMock }) {
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
        <div>
          <p className="text-sm font-semibold text-foreground">{lead.nome}</p>
          <p className="text-xs text-muted-foreground">{lead.empresa}</p>
        </div>
        <Badge variant="outline">{lead.origem}</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between pt-0 text-xs text-muted-foreground">
        <span>Score: {lead.score ?? "—"}</span>
        <span>{lead.responsavel}</span>
      </CardContent>
    </Card>
  );
}
