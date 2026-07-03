import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { notFound } from "next/navigation";

import { siteConfig } from "@/config/site";
import { posts } from "@/config/blog";
import {
  formatPostDate,
  getAuthorBySlug,
  getCategoryBySlug,
  getInitials,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";
import type { BlogPost } from "@/types/blog";
import { Badge } from "@/components/ui/badge";
import { PostCard } from "@/components/blog/post-card";
import { PostCover } from "@/components/blog/post-cover";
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

  const url = `${siteConfig.url}/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.seoDescription,
      url,
      publishedTime: post.publishedAt,
      authors: [getAuthorBySlug(post.authorSlug)?.name ?? "Equipe CRIV"],
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.seoDescription,
    },
  };
}

function jsonLd(post: BlogPost) {
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const author = getAuthorBySlug(post.authorSlug);

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: author?.name ?? "Equipe CRIV" },
    publisher: {
      "@type": "Organization",
      name: siteConfig.company,
      url: siteConfig.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    keywords: post.keywords.join(", "),
  };

  const faqPage =
    post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }
      : null;

  return [article, ...(faqPage ? [faqPage] : [])];
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const author = getAuthorBySlug(post.authorSlug);
  const category = getCategoryBySlug(post.category);
  const relatedPosts = getRelatedPosts(post);

  // Corpo do artigo (MDX) só existe para posts marcados com hasBody.
  let Body: ComponentType | null = null;
  if (post.hasBody) {
    const mod = await import(`@/content/blog/${post.slug}.mdx`);
    Body = mod.default as ComponentType;
  }

  const tocItems: TocItem[] = [
    { id: "resumo", label: "Resumo" },
    { id: "conteudo", label: post.hasBody ? "Artigo completo" : "Conteúdo" },
    ...(post.faq.length > 0 ? [{ id: "faq", label: "Perguntas frequentes" }] : []),
    ...(relatedPosts.length > 0 ? [{ id: "relacionados", label: "Leia também" }] : []),
  ];

  return (
    <article className="relative overflow-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(post)) }}
      />
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      {/* Capa editorial em tela cheia — SVG próprio por artigo, sem foto de stock. */}
      <div className="relative h-56 w-full overflow-hidden border-b border-border sm:h-72 lg:h-80">
        <PostCover
          slug={post.slug}
          pillar={post.isPillar}
          className="h-full w-full"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"
          aria-hidden="true"
        />
        {category && (
          <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-electric/40 bg-background/80 px-3 py-1 text-xs font-medium text-electric backdrop-blur-sm sm:left-6 lg:left-8">
            {post.isPillar ? "Artigo pilar · Método CRIV" : category.label}
          </span>
        )}
      </div>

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
              {category && (
                <Link href={`/blog/categoria/${category.slug}`}>
                  <Badge variant="secondary">{category.label}</Badge>
                </Link>
              )}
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
                  {getInitials(author?.name ?? "CRIV")}
                </span>
                Por <span className="font-medium text-foreground">{author?.name ?? "CRIV"}</span>
              </span>
              <span>{formatPostDate(post.publishedAt)}</span>
              <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-xs">
                <Clock className="size-3.5" aria-hidden="true" />
                {post.readingTimeMinutes} min de leitura
              </span>
              {category?.kind === "segmento" && (
                <span className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-xs font-medium text-electric">
                  Segmento: {category.label}
                </span>
              )}
              {post.isPillar && (
                <span className="rounded-full border border-electric/30 bg-electric/10 px-2.5 py-1 text-xs font-medium text-electric">
                  Artigo pilar · Método CRIV
                </span>
              )}
            </div>

            <section id="resumo" className="mt-10 scroll-mt-24">
              <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <Link
                href="/diagnostico"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-electric"
              >
                Ver quanto isso vale para a sua operação
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </section>

            <section id="conteudo" className="mt-4 scroll-mt-24">
              {Body ? (
                <div className="text-foreground">
                  <Body />
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-border bg-card/60 p-8 text-center">
                  <p className="text-sm text-muted-foreground">
                    Este artigo faz parte da nossa linha editorial e está em produção. Enquanto o
                    texto completo não sai, veja o que já resolvemos em casos parecidos.
                  </p>
                  <Link
                    href="/diagnostico"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-electric hover:underline"
                  >
                    Faça o diagnóstico gratuito da sua operação
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </section>

            {post.faq.length > 0 && (
              <section id="faq" className="mt-16 scroll-mt-24">
                <h2 className="text-2xl font-semibold tracking-tight">Perguntas frequentes</h2>
                <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-card/40">
                  {post.faq.map((item) => (
                    <div key={item.question} className="p-5">
                      <dt className="font-medium text-foreground">{item.question}</dt>
                      <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                        {item.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {author && (
              <div className="mt-10">
                <AuthorCard author={author} />
              </div>
            )}

            {relatedPosts.length > 0 && (
              <section id="relacionados" className="mt-16 scroll-mt-24">
                <h2 className="text-xl font-semibold tracking-tight">Leia também</h2>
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
