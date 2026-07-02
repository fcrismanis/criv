import type { Metadata } from "next";

import { getSortedPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/post-card";
import { BlogHero } from "@/components/blog/blog-hero";
import { CategoryNav } from "@/components/blog/category-nav";
import { Newsletter } from "@/components/blog/newsletter";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Conteúdo prático sobre automação, IA e produtividade para pequenas e médias empresas.",
};

export default function BlogPage() {
  const posts = getSortedPosts();
  const [featuredPost, ...restPosts] = posts;

  return (
    <>
      <BlogHero />

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <CategoryNav />

          {featuredPost && (
            <div className="mt-12">
              <PostCard post={featuredPost} featured />
            </div>
          )}

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
