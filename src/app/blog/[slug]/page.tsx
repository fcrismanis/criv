import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { notFound } from "next/navigation";

import { posts } from "@/config/blog";
import {
  formatPostDate,
  getAuthorBySlug,
  getCategoryBySlug,
  getInitials,
  getPostBySlug,
  getPostsByCategory,
} from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { PostCard } from "@/components/blog/post-card";
import { ArticleToc, type TocItem } from "@/components/blog/article-toc";
import { AuthorCard } from "@/components/blog/author-card";
import { Newsletter } from "@/components/blog/newsletter";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Artigo não encontrado" };
  return {
    title: post.title,
    description: post.seoDescription,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const author = getAuthorBySlug(post.authorSlug);
  const category = getCategoryBySlug(post.category);
  const relatedPosts = getPostsByCategory(post.category)
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const tocItems: TocItem[] = [
    { id: "resumo", label: "Resumo" },
    { id: "conteudo", label: "Conteúdo completo" },
    ...(relatedPosts.length > 0
      ? [{ id: "relacionados", label: `Mais sobre ${category?.label ?? "este tema"}` }]
      : []),
  ];

  return (
    <article className="relative overflow-hidden bg-background">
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

        <div className="mt-8 grid gap-12 lg:grid-cols-[220px_1fr]">
          <aside className="hidden lg:block">
            <ArticleToc items={tocItems} />
          </aside>

          <div className="min-w-0 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {category && <Badge variant="secondary">{category.label}</Badge>}
              {post.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            <h1 className="tracking-display mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-secondary text-[10px] font-semibold text-secondary-foreground">
                  {getInitials(author?.name ?? "VOLFE")}
                </span>
                Por <span className="font-medium text-foreground">{author?.name ?? "VOLFE"}</span>
              </span>
              <span>{formatPostDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs">
                <Clock className="size-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min de leitura
              </span>
            </div>

            <section id="resumo" className="mt-10 scroll-mt-24">
              <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
            </section>

            <section id="conteudo" className="mt-8 scroll-mt-24">
              <div className="rounded-xl border border-dashed border-border bg-card/60 p-8 text-center">
                <p className="text-sm text-muted-foreground">
                  O conteúdo completo deste artigo está sendo escrito e chega em breve.
                </p>
                <Link
                  href="/diagnostico"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-electric hover:underline"
                >
                  Enquanto isso, faça o diagnóstico gratuito
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </section>

            {author && (
              <div className="mt-10">
                <AuthorCard author={author} />
              </div>
            )}

            {relatedPosts.length > 0 && (
              <section id="relacionados" className="mt-16 scroll-mt-24">
                <h2 className="text-xl font-semibold tracking-tight">
                  Mais sobre {category?.label ?? "este tema"}
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {relatedPosts.map((related) => (
                    <PostCard key={related.slug} post={related} />
                  ))}
                </div>
              </section>
            )}

            <div className="mt-16">
              <Newsletter />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
