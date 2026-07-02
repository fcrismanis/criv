import { ClipboardCheck, FileText, Rocket, type LucideIcon } from "lucide-react";

export type HowItWorksStep = {
  icon: LucideIcon;
  title: string;
  description: string;
  detail: string;
  example: {
    scenario: string;
    before: string;
    after: string;
  };
};

export const howItWorksSteps: HowItWorksStep[] = [
  {
    icon: ClipboardCheck,
    title: "Diagnóstico gratuito",
    description:
      "Nosso agente conversa com você sobre o seu negócio. Entende seus processos, ferramentas e dificuldades. Em 5 minutos, você recebe um relatório com as oportunidades de automação identificadas no seu caso específico.",
    detail: "Sem compromisso. Sem precisar instalar nada.",
    example: {
      scenario: "Clínica com 3 recepcionistas confirmando consultas por telefone",
      before: "12h/semana ao telefone confirmando e remarcando consultas",
      after: "Confirmação automática por WhatsApp, equipe livre para atendimento presencial",
    },
  },
  {
    icon: FileText,
    title: "Proposta personalizada",
    description:
      "Com base no diagnóstico, criamos uma proposta feita para o seu processo — não um pacote genérico. Você recebe escopo, prazo, investimento e resultado esperado antes de decidir qualquer coisa.",
    detail: "Só avançamos se a proposta fizer sentido para você.",
    example: {
      scenario: "Escritório contábil recebendo documentos por e-mail e WhatsApp",
      before: "Proposta genérica de \"automação de atendimento\" sem contexto",
      after: "Escopo específico: coleta de documentos, prazos fiscais e conciliação, com prazo e preço fechados",
    },
  },
  {
    icon: Rocket,
    title: "Implementação e resultado",
    description:
      "Construímos as automações, integramos com as ferramentas que você já usa e garantimos que tudo funciona. Você acompanha, valida e começa a recuperar tempo desde os primeiros dias.",
    detail: "Suporte e evolução contínua disponíveis após a entrega.",
    example: {
      scenario: "E-commerce com suporte sobrecarregado no WhatsApp",
      before: "Tempo médio de resposta de 4 horas, cliente frustrado",
      after: "Resposta automática em segundos para status de pedido, cliente humano só entra quando necessário",
    },
  },
];
