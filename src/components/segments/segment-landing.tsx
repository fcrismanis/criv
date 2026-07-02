import Link from "next/link";
import { ArrowRight, CheckCircle2, Quote, Sparkles, TrendingUp } from "lucide-react";

import type { SegmentConfig } from "@/types/segment";
import { Card } from "@/components/ui/card";
import { FaqAccordion } from "@/components/ui/faq-accordion";

export function SegmentLanding({ segment }: { segment: SegmentConfig }) {
  const Icon = segment.icon;

  return (
    <>
      <section className="relative overflow-hidden bg-background">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-tech-center opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-electric/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
          <span className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            <Icon className="size-3.5" aria-hidden="true" />
            {segment.heroEyebrow}
          </span>

          <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl lg:text-6xl">
            {segment.heroHeadline}
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {segment.heroSubheadline}
          </p>

          <Link
            href="/diagnostico"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-8 py-4 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {segment.heroCtaLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border bg-secondary/10">
        <div className="bg-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {segment.problemsHeading}
          </h2>
          <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {segment.problems.map((problem) => (
              <p key={problem} className="text-sm leading-relaxed text-muted-foreground">
                {problem}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {segment.automationsHeading}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {segment.automations.map((automation) => (
              <Card key={automation.title} className="flex flex-col gap-2 p-5">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-highlight" aria-hidden="true" />
                  <h3 className="text-sm font-semibold">{automation.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {automation.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {segment.flowsHeading}
          </h2>
          <div className="mt-8 flex flex-col gap-4">
            {segment.beforeAfter.map((item) => (
              <div
                key={item.label}
                className="grid gap-3 rounded-lg border border-border bg-card p-5 sm:grid-cols-[1fr_2px_1fr] sm:items-center"
              >
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    {item.label} — antes
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{item.before}</p>
                </div>
                <div className="hidden h-full bg-border sm:block" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-highlight">
                    {item.label} — depois
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{item.after}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            <Sparkles className="size-6 text-electric" aria-hidden="true" />
            {segment.examplesHeading}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {segment.examples.map((example) => (
              <Card key={example.title} className="flex flex-col gap-2 p-5">
                <h3 className="text-sm font-semibold">{example.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {example.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/10">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {segment.casesHeading}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {segment.cases.map((item) => (
              <Card key={item.name} className="flex flex-col gap-3 p-5">
                <Quote className="size-4 text-electric" aria-hidden="true" />
                <p className="text-sm leading-relaxed">{item.quote}</p>
                <div className="mt-auto">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.detail}</p>
                  <p className="mt-1 font-mono text-xs font-medium text-highlight">{item.result}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {segment.benefitsHeading}
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {segment.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm sm:text-base">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 text-2xl font-semibold tracking-tight sm:text-3xl">
                {segment.toolsHeading}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {segment.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                <TrendingUp className="size-6 text-electric" aria-hidden="true" />
                {segment.roiHeading}
              </h2>
              <div className="mt-6 flex flex-col gap-4">
                {segment.roi.map((metric) => (
                  <Card key={metric.label} className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-mono text-3xl font-semibold text-highlight">{metric.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{metric.hint}</p>
                  </Card>
                ))}
              </div>
              <p className="mt-3 text-xs text-muted-foreground">{segment.roiDisclaimer}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/10">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
            {segment.faqHeading}
          </h2>
          <div className="mt-8">
            <FaqAccordion items={segment.faq} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background">
        <div className="divider-glow absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="tracking-display text-3xl font-semibold sm:text-4xl">
            {segment.ctaHeadline}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {segment.ctaSubheadline}
          </p>
          <Link
            href="/diagnostico"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {segment.ctaButtonLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
