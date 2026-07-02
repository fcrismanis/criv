import { Card } from "@/components/ui/card";
import { getInitials } from "@/lib/blog";
import type { BlogAuthor } from "@/types/blog";

export function AuthorCard({ author }: { author: BlogAuthor }) {
  return (
    <Card className="flex items-center gap-4 border-border/80 bg-card/60 p-5">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-electric to-pulse text-sm font-semibold text-white">
        {getInitials(author.name)}
      </span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Escrito por</p>
        <p className="truncate font-semibold">{author.name}</p>
        <p className="truncate text-sm text-muted-foreground">{author.role}</p>
      </div>
    </Card>
  );
}
