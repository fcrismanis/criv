import type { Metadata } from "next";
import {
  Users,
  MessageCircle,
  Mail,
  Wallet,
  UserCheck,
  Briefcase,
  Headphones,
  FileText,
  FileSignature,
  Boxes,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

import {
  PageHero,
  Section,
  PrimaryCta,
  SecondaryCta,
} from "@/components/institucional/institucional";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Automações",
  description:
    "Biblioteca oficial de automações da CRIV: CRM, WhatsApp, Email, Financeiro, RH, Comercial, Suporte, Documentos, Contratos, ERP e Marketing.",
};

type Categoria = {
  nome: string;
  icon: LucideIcon;
  descricao: string;
};

const categorias: Categoria[] = [
  {
    nome: "CRM",
    icon: Users,
    descricao: "Captura, qualificação e atualização automática de leads e clientes.",
  },
  {
    nome: "WhatsApp",
    icon: MessageCircle,
    descricao: "Atendimento, disparo e roteamento de conversas via WhatsApp.",
  },
  {
    nome: "Email",
    icon: Mail,
    descricao: "Sequências, notificações e follow-ups automáticos por e-mail.",
  },
  {
    nome: "Financeiro",
    icon: Wallet,
    descricao: "Cobrança, conciliação e emissão de documentos financeiros.",
  },
  {
    nome: "RH",
    icon: UserCheck,
    descricao: "Onboarding, admissão e processos internos de pessoas.",
  },
  {
    nome: "Comercial",
    icon: Briefcase,
    descricao: "Propostas, pipeline e follow-up de vendas sem esforço manual.",
  },
  {
    nome: "Suporte",
    icon: Headphones,
    descricao: "Triagem, resposta e escalonamento de chamados de suporte.",
  },
  {
    nome: "Documentos",
    icon: FileText,
    descricao: "Geração, organização e arquivamento automático de documentos.",
  },
  {
    nome: "Contratos",
    icon: FileSignature,
    descricao: "Criação, envio e assinatura de contratos com rastreio.",
  },
  {
    nome: "ERP",
    icon: Boxes,
    descricao: "Integração de estoque, pedidos e dados operacionais entre sistemas.",
  },
  {
    nome: "Marketing",
    icon: Megaphone,
    descricao: "Campanhas, conteúdo e nutrição de audiência automatizados.",
  },
];

export default function AutomacoesPage() {
  return (
    <>
      <PageHero
        showMark
        eyebrow="Biblioteca CRIV"
        title="A biblioteca oficial de automações da CRIV."
        description="Catálogo vivo de automações organizadas por área — cada uma documentada com problema, fluxo, ferramentas, ROI e checklist de implantação."
      >
        <PrimaryCta href="/diagnostico">Começar pelo diagnóstico</PrimaryCta>
        <SecondaryCta href="/agendar">Agendar conversa</SecondaryCta>
      </PageHero>

      <Section
        eyebrow="Categorias"
        title="Onze frentes, um método."
        description="Cada categoria reúne automações prontas para diagnóstico e proposta comercial."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categorias.map(({ nome, icon: Icon, descricao }) => (
            <Card
              key={nome}
              className="flex h-full flex-col gap-4 p-6 transition-colors hover:border-electric/40"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-electric/30 bg-background text-electric shadow-[0_0_12px_-2px_var(--electric)]">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{nome}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {descricao}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
