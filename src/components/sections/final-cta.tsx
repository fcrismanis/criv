import Link from "next/link";
import { ArrowRight } from "lucide-react";

const MICROCOPY = ["Sem cadastro", "Sem cartão de crédito", "Sem compromisso"];

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="divider-glow absolute inset-x-0 top-0" aria-hidden="true" />
      <div
        className="bg-grid-tech-center pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 size-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/6 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        <h2 className="tracking-display text-3xl font-semibold sm:text-4xl">
          Pronto para parar de fazer manual?
        </h2>

        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          O diagnóstico é gratuito, leva 5 minutos e você já sai com um mapa
          das oportunidades de automação no seu negócio.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/diagnostico"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-electric to-pulse px-6 py-3 text-base font-semibold text-white shadow-lg shadow-pulse/20 transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Fazer diagnóstico gratuito
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>

          <Link
            href="/contato"
            className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Prefiro falar com alguém
          </Link>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          {MICROCOPY.join(" · ")}
        </p>
      </div>
    </section>
  );
}
