import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPostDate, getAuthorBySlug, getCategoryBySlug, getInitials } from "@/lib/blog";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

export function PostCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  const author = getAuthorBySlug(post.authorSlug);
  const category = getCategoryBySlug(post.category);

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card
        className={cn(
          "relative flex h-full flex-col gap-4 overflow-hidden p-6 transition-all hover:-translate-y-1 hover:border-electric/40 hover:shadow-xl hover:shadow-black/20",
          featured && "gap-5 p-8 lg:p-10"
        )}
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full bg-electric/0 blur-3xl transition-colors group-hover:bg-electric/10"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-2">
          {category && <Badge variant="secondary">{category.label}</Badge>}
          {featured && (
            <span className="rounded-full border border-electric/40 bg-electric/10 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-electric">
              Em destaque
            </span>
          )}
        </div>

        <h3
          className={cn(
            "font-semibold leading-snug transition-colors group-hover:text-electric",
            featured ? "text-2xl lg:text-3xl" : "text-lg"
          )}
        >
          {post.title}
        </h3>

        <p
          className={cn(
            "flex-1 leading-relaxed text-muted-foreground",
            featured ? "text-base" : "text-sm"
          )}
        >
          {post.excerpt}
        </p>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-secondary-foreground">
              {getInitials(author?.name ?? "VOLFE")}
            </span>
            {author?.name ?? "VOLFE"}
          </span>
          <span className="flex items-center gap-3">
            <span>{formatPostDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readingTimeMinutes} min
            </span>
          </span>
        </div>

        {featured && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-electric">
            Ler artigo
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        )}
      </Card>
    </Link>
  );
}
