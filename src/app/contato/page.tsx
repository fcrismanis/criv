import type { Metadata } from "next";

import { PageHero } from "@/components/institucional/institucional";
import { ContatoForm } from "@/components/contato/contato-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a CRIV por e-mail ou agende uma conversa.",
};

export default function ContatoPage() {
  return (
    <PageHero
      eyebrow="Contato"
      title="Fale com a gente"
      description={`Preencha o formulário abaixo — respondemos rápido. Assuntos gerais em ${siteConfig.emails.contato.address}, vendas e propostas em ${siteConfig.emails.comercial.address}, suporte em ${siteConfig.emails.suporte.address}.`}
    >
      <div className="mx-auto mt-4 w-full max-w-md">
        <ContatoForm />
      </div>
    </PageHero>
  );
}
