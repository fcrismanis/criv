import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import { PlaceholderPage } from "@/components/placeholder-page";
import { CalEmbed } from "@/components/agendar/cal-embed";

export const metadata: Metadata = {
  title: "Agendar Conversa",
  description: "Agende uma conversa com a CRIV sobre automação para sua empresa.",
};

function AgendarPlaceholder() {
  return (
    <PlaceholderPage
      title="Agende uma conversa"
      description="O agendamento online está em construção. Enquanto isso, escreva para comercial@criv.dev ou comece pelo diagnóstico gratuito — leva 5 minutos."
    />
  );
}

export default function AgendarPage() {
  // cacheComponents exige boundary <Suspense> em torno de qualquer acesso
  // dinâmico (connection()) pra ainda extrair shell estático em volta.
  // Fallback = mesmo placeholder final, sem flash visual (SSR resolve rápido).
  return (
    <Suspense fallback={<AgendarPlaceholder />}>
      <AgendarContent />
    </Suspense>
  );
}

async function AgendarContent() {
  // cacheComponents: sem API request-time, Next extrai shell 100% static no
  // build (env lida uma vez, cacheada pra sempre — x-nextjs-prerender HIT).
  // connection() força boundary dinâmico por request, sem route segment
  // config (incompatível com cacheComponents) e sem depender de rebuild.
  await connection();

  const calLink = process.env.NEXT_PUBLIC_CAL_LINK;

  if (!calLink) {
    return <AgendarPlaceholder />;
  }

  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
        <span className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Agendamento
        </span>

        <h1 className="tracking-display mt-6 text-4xl font-semibold sm:text-5xl">
          Agende uma conversa
        </h1>

        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Escolha o melhor horário para falar com nosso time sobre automação para sua empresa.
        </p>

        <CalEmbed calLink={calLink} />
      </div>
    </section>
  );
}
