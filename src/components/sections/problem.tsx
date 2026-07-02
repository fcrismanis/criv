import Link from "next/link";
import { ArrowRight, FileClock, Headset, Repeat } from "lucide-react";

const CARDS = [
  {
    icon: Headset,
    text: "Atendimento que nunca para — e nunca avança.",
  },
  {
    icon: Repeat,
    text: "Dado saiu de um sistema. Entrou em outro. Na mão.",
  },
  {
    icon: FileClock,
    text: "O relatório que poderia existir sozinho.",
  },
];

export function Problem() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Sua equipe está presa no manual.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Não é falta de competência. É falta de automação. O trabalho
            repetitivo consome o tempo que deveria ir para o que realmente faz
            o negócio crescer.
          </p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-border pt-10 sm:grid-cols-3 sm:gap-8">
          {CARDS.map(({ icon: Icon, text }) => (
            <div key={text} className="flex flex-col items-start gap-4">
              <Icon className="size-5 text-electric" aria-hidden="true" />
              <p className="text-base font-medium leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm font-medium text-muted-foreground">
          Isso não é problema de equipe. É problema de processo.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            href="/diagnostico"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Descobrir quais processos posso automatizar
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
