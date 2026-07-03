import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getSortedPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/post-card";

export function BlogPreview() {
  const posts = getSortedPosts().slice(0, 3);

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Da nossa mesa de trabalho
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            O que enxergamos operando por dentro de clínicas, escritórios, lojas e imobiliárias —
            com a conta de quanto cada gargalo custa.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          >
            Ver todos os artigos
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
