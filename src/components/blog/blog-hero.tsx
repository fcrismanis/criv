import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function BlogHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="bg-grid-tech pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(50% 45% at 50% 0%, color-mix(in oklab, var(--electric) 10%, transparent), transparent), radial-gradient(40% 35% at 90% 100%, color-mix(in oklab, var(--pulse) 7%, transparent), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="animate-fade-up mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8 lg:py-28">
        <Badge variant="secondary" className="gap-1.5 py-1">
          <Sparkles className="size-3.5" aria-hidden="true" />
          Blog VOLFE
        </Badge>

        <h1 className="tracking-display mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
          Conteúdo prático sobre automação
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Automação, IA, WhatsApp e processos — direto ao ponto, sem enrolação. Os artigos
          completos estão a caminho.
        </p>
      </div>
    </section>
  );
}
