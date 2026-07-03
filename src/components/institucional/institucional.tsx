import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/brand/logo";

/**
 * Primitivos compartilhados pelas páginas institucionais (portfólio, sobre,
 * toolkits, apresentação). Reaproveitam o design system da CRIV — grid técnico,
 * hairline glow, tracking-display e gradiente Electric/Pulse — sem repetir
 * markup em cada página.
 */

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
      {children}
    </span>
  );
}

type PageHeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Mostra a mark Flow Graph animada acima do eyebrow. */
  showMark?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  children,
  showMark = false,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        {showMark && (
          <div className="mb-6 flex justify-center">
            <Logo variant="mark" size={44} animated />
          </div>
        )}
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="tracking-display mx-auto mt-6 max-w-3xl text-4xl font-semibold sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {children && (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

type SectionProps = {
  eyebrow?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /** Alterna a textura de fundo entre as seções para dar ritmo à página. */
  muted?: boolean;
  dotGrid?: boolean;
  id?: string;
};

export function Section({
  eyebrow,
  title,
  description,
  children,
  className,
  muted = false,
  dotGrid = false,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden border-b border-border",
        muted && "bg-secondary/10"
      )}
    >
      {dotGrid && (
        <div
          className="bg-dot-grid pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
      )}
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        {(eyebrow || title || description) && (
          <div className="mx-auto max-w-2xl text-center">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && (
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        )}
        <div className={cn((eyebrow || title || description) && "mt-14", className)}>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Estatística/credencial em fonte mono, no padrão do TrustBar. */
export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-3xl font-semibold tracking-tight text-electric sm:text-4xl">
        {value}
      </span>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
}

/** CTA primário no gradiente Electric → Pulse. */
export function PrimaryCta({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  );
}

/** CTA secundário em outline. */
export function SecondaryCta({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:border-electric/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {children}
    </Link>
  );
}
