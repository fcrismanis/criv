import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

import { siteConfig } from "@/config/site";
import { toolkits } from "@/config/institucional";
import { Badge } from "@/components/ui/badge";
import { PrimaryCta } from "@/components/institucional/institucional";

export function generateStaticParams() {
  return toolkits.map((toolkit) => ({ slug: toolkit.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const toolkit = toolkits.find((t) => t.slug === slug);
  if (!toolkit) return { title: "Toolkit não encontrado" };

  const url = `${siteConfig.url}/toolkits/${toolkit.slug}`;
  return {
    title: toolkit.title,
    description: toolkit.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: toolkit.title,
      description: toolkit.summary,
      url,
      siteName: siteConfig.name,
    },
  };
}

export default async function ToolkitPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolkit = toolkits.find((t) => t.slug === slug);
  if (!toolkit) notFound();

  const mod = await import(`@/content/toolkits/${toolkit.slug}.mdx`);
  const Body = mod.default as ComponentType;
  const Icon = toolkit.icon;

  return (
    <article className="relative overflow-hidden bg-background">
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/toolkits"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Todos os toolkits
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-background text-electric shadow-[0_0_12px_-2px_var(--electric)]">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <Badge variant="outline" className="font-mono text-[10px] uppercase">
            {toolkit.stage}
          </Badge>
        </div>

        <h1 className="tracking-display mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
          {toolkit.title}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          {toolkit.purpose}
        </p>

        <div className="mt-10 text-foreground">
          <Body />
        </div>

        <div className="mt-16 flex flex-col items-center gap-6 rounded-2xl border border-border bg-card/40 p-8 text-center">
          <h2 className="text-xl font-semibold tracking-tight">
            Quer aplicar este toolkit no seu negócio?
          </h2>
          <PrimaryCta href="/diagnostico">Fazer diagnóstico gratuito</PrimaryCta>
        </div>
      </div>
    </article>
  );
}
