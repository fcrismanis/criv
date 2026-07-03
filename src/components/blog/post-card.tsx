import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PostCover } from "@/components/blog/post-cover";
import { getCategoryBySlug } from "@/lib/blog";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

export function PostCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  const category = getCategoryBySlug(post.category);
  const isPillar = featured && post.isPillar;

  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card
        className={cn(
          "relative flex h-full flex-col overflow-hidden p-0 transition-all hover:-translate-y-1 hover:border-electric/40 hover:shadow-xl hover:shadow-black/20",
          isPillar && "border-electric/30 lg:grid lg:grid-cols-[1.1fr_1fr]"
        )}
      >
        <div className={cn("relative", isPillar ? "lg:h-full" : "aspect-[9/4]")}>
          <PostCover
            slug={post.slug}
            pillar={isPillar}
            className="h-full w-full"
          />
          {isPillar && (
            <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-electric/40 bg-background/80 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-electric backdrop-blur-sm">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Artigo pilar
            </span>
          )}
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col gap-3 p-6",
            featured && "gap-4 p-8 lg:p-10"
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            {category && <Badge variant="secondary">{category.label}</Badge>}
            {post.segment && (
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground/70">
                Segmento: {category?.label ?? post.segment}
              </span>
            )}
          </div>

          <h3
            className={cn(
              "tracking-display font-semibold leading-snug transition-colors group-hover:text-electric",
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

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readingTimeMinutes} min de leitura
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-electric opacity-0 transition-opacity group-hover:opacity-100">
              Ler artigo
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
}
