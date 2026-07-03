import Link from "next/link";

import { categories } from "@/config/blog";
import { getPostsByCategory } from "@/lib/blog";
import { cn } from "@/lib/utils";

export function CategoryNav({ activeSlug }: { activeSlug?: string }) {
  const activeCategories = categories.filter(
    (category) => getPostsByCategory(category.slug).length > 0
  );

  return (
    <nav
      aria-label="Categorias do blog"
      className="flex flex-wrap justify-center gap-2"
    >
      <Link
        href="/blog"
        className={cn(
          "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          !activeSlug
            ? "border-electric/50 bg-electric/10 text-foreground"
            : "border-border bg-card text-muted-foreground hover:border-electric/50 hover:text-foreground"
        )}
      >
        Todos
      </Link>
      {activeCategories.map((category) => {
        const isActive = category.slug === activeSlug;
        return (
          <Link
            key={category.slug}
            href={`/blog/categoria/${category.slug}`}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              isActive
                ? "border-electric/50 bg-electric/10 text-foreground"
                : "border-border bg-card text-muted-foreground hover:border-electric/50 hover:text-foreground"
            )}
          >
            {category.label}
          </Link>
        );
      })}
    </nav>
  );
}
