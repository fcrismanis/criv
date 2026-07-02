const STATS = [
  { value: "12h", label: "Recuperadas por semana, em média" },
  { value: "48h", label: "Tempo médio de implementação inicial" },
  { value: "R$ 2.400", label: "Economia operacional estimada/mês" },
  { value: "5 min", label: "Para receber seu diagnóstico gratuito" },
];

export function TrustBar() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-1.5 py-5 pl-0 pr-6 first:pl-0 lg:py-0 lg:pl-6 lg:first:pl-0"
            >
              <span className="font-mono text-3xl font-semibold tracking-tight text-electric sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted-foreground">
          Valores estimados com base em projetos similares. Cada diagnóstico
          gera uma análise específica para o seu negócio.
        </p>
      </div>
    </section>
  );
}
