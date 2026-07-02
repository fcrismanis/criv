import { Handshake, SearchCheck, Settings2, Sparkles } from "lucide-react";

const DIFFERENTIALS = [
  {
    icon: SearchCheck,
    title: "Diagnóstico antes da venda",
    description:
      "Entendemos seu processo antes de propor qualquer ferramenta. Sem automação genérica empurrada às cegas.",
  },
  {
    icon: Settings2,
    title: "Solução construída para o seu processo",
    description:
      "Cada automação é desenhada em cima do jeito real que sua empresa opera, não do jeito que a ferramenta impõe.",
  },
  {
    icon: Sparkles,
    title: "Stack técnica moderna e própria",
    description:
      "Construímos com tecnologia própria e atual, sem depender de plataformas engessadas de terceiros.",
  },
  {
    icon: Handshake,
    title: "Parceria de longo prazo",
    description:
      "Acompanhamos a evolução do seu processo e ajustamos a automação conforme seu negócio cresce.",
  },
];

export function Differentials() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Por que a VOLFE?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Existem muitas formas de automatizar. A maioria falha porque
            começa pela ferramenta, não pelo processo.
          </p>
        </div>

        <div className="mt-16 grid divide-y divide-border border-t border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:border-b">
          {DIFFERENTIALS.map(({ icon: Icon, title, description }, index) => (
            <div key={title} className="flex flex-col gap-4 py-8 pr-0 sm:px-8 sm:first:pl-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-pulse">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Icon className="size-4 text-pulse" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
