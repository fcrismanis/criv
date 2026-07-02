import Link from "next/link";
import { ArrowRight } from "lucide-react";

type PlaceholderPageProps = {
  badge?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function PlaceholderPage({
  badge = "Em breve",
  title,
  description,
  ctaLabel = "Fazer diagnóstico gratuito",
  ctaHref = "/diagnostico",
}: PlaceholderPageProps) {
  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {badge}
        </span>

        <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl">
          {title}
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {ctaLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          {ctaHref !== "/" && (
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              Voltar para a Home
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
