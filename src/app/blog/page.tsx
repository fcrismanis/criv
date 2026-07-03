import type { Metadata } from "next";

import { getSortedPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/post-card";
import { BlogHero } from "@/components/blog/blog-hero";
import { CategoryNav } from "@/components/blog/category-nav";
import { Newsletter } from "@/components/blog/newsletter";

export const metadata: Metadata = {
  title: "Insights · Inteligência Operacional",
  description:
    "A biblioteca curada da CRIV: 8 artigos sobre onde a automação realmente resolve — um por segmento, e o método por trás de todos eles.",
};

export default function BlogPage() {
  const posts = getSortedPosts();
  const pillar = posts.find((post) => post.isPillar);
  const restPosts = posts.filter((post) => post.slug !== pillar?.slug);

  return (
    <>
      <BlogHero />

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <CategoryNav />

          {pillar && (
            <div className="mt-12">
              <PostCard post={pillar} featured />
            </div>
          )}

          <div className="mt-12 flex items-baseline justify-between">
            <h2 className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
              Por segmento
            </h2>
            <span className="text-xs text-muted-foreground">
              {restPosts.length} artigos
            </span>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>

          <div className="mt-16">
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
