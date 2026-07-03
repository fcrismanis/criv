import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { categories } from "@/config/blog";
import { getCategoryBySlug, getPostsByCategory } from "@/lib/blog";
import { PostCard } from "@/components/blog/post-card";
import { CategoryNav } from "@/components/blog/category-nav";
import { Newsletter } from "@/components/blog/newsletter";

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  return {
    title: category ? `Insights · ${category.label}` : "Insights",
    description: category?.description,
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const posts = getPostsByCategory(categorySlug);

  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todos os artigos
        </Link>

        <h1 className="tracking-display mt-6 text-3xl font-semibold sm:text-4xl lg:text-5xl">
          {category.label}
        </h1>

        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {category.description}
        </p>

        <div className="mt-10">
          <CategoryNav activeSlug={category.slug} />
        </div>

        {posts.length === 0 ? (
          <p className="mt-8 text-muted-foreground">
            Ainda não há artigos publicados nesta categoria. Volte em breve.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}

        <div className="mt-16">
          <Newsletter />
        </div>
      </div>
    </section>
  );
}
