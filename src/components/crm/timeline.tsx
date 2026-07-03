import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export type TimelineEntryMock = {
  id: string;
  tipo: string;
  descricao: string;
  autor: string;
  data: string;
};

export function Timeline({ entries }: { entries: TimelineEntryMock[] }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          Histórico
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <ol className="space-y-4 border-l border-border pl-4">
          {entries.map((entry) => (
            <li key={entry.id} className="relative">
              <span className="absolute -left-[21px] top-1 size-2 rounded-full bg-pulse" />
              <p className="text-sm text-foreground">{entry.descricao}</p>
              <p className="text-xs text-muted-foreground">
                {entry.autor} · {entry.data} · {entry.tipo}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
