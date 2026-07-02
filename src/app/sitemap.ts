import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { categories, posts } from "@/config/blog";
import { segments } from "@/config/segments";

const STATIC_ROUTES = [
  "",
  "/solucoes",
  "/como-funciona",
  "/diagnostico",
  "/blog",
  "/sobre",
  "/contato",
  "/agendar",
  "/termos",
  "/privacidade",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const segmentEntries: MetadataRoute.Sitemap = Object.values(segments).map((segment) => ({
    url: `${siteConfig.url}/solucoes/${segment.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteConfig.url}/blog/categoria/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticEntries, ...segmentEntries, ...categoryEntries, ...postEntries];
}
