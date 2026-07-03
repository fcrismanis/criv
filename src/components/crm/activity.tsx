import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type ActivityItemMock = {
  id: string;
  texto: string;
  data: string;
};

export function Activity({ items }: { items: ActivityItemMock[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Atividade recente
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 pt-0">
        {items.map((item) => (
          <div key={item.id} className="flex items-start justify-between gap-3 text-sm">
            <p className="text-foreground">{item.texto}</p>
            <span className="shrink-0 text-xs text-muted-foreground">{item.data}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
