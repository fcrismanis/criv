import { authors, categories, posts } from "@/config/blog";
import type { BlogPost } from "@/types/blog";

export function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatPostDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Biblioteca curada: exclui artigos arquivados. Usado em toda listagem/nav/sitemap. */
export function getSortedPosts(): BlogPost[] {
  return [...posts]
    .filter((post) => !post.archived)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

/** Todos os posts, arquivados inclusos — só para resolver URLs/links existentes. */
export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return getSortedPosts().filter((post) => post.category === categorySlug);
}

/** Posts referenciados nos internalLinks (href sem "/" = slug de artigo). Arquivados ficam fora. */
export function getLinkedPosts(post: BlogPost): BlogPost[] {
  return post.internalLinks
    .filter((link) => !link.href.startsWith("/"))
    .map((link) => getPostBySlug(link.href))
    .filter((item): item is BlogPost => item !== undefined && !item.archived);
}

/** Relacionados: prioriza links entre artigos, completa com a mesma categoria. */
export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  const linked = getLinkedPosts(post);
  const sameCategory = getPostsByCategory(post.category).filter(
    (item) => item.slug !== post.slug
  );
  const merged = [...linked, ...sameCategory];
  const unique = merged.filter(
    (item, index) =>
      item.slug !== post.slug && merged.findIndex((p) => p.slug === item.slug) === index
  );
  return unique.slice(0, limit);
}

export function getAuthorBySlug(slug: string) {
  return authors.find((author) => author.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
