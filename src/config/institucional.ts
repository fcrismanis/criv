import {
  Bot,
  ClipboardCheck,
  FileText,
  Gauge,
  GitBranch,
  ListChecks,
  Map,
  Presentation,
  Route,
  UserCheck,
  type LucideIcon,
} from "lucide-react";

/**
 * Dados institucionais e comerciais da CRIV. Fonte única para as páginas
 * /portfolio, /sobre, /toolkits e /apresentacao — mantém texto e credenciais
 * consistentes em todo o site.
 */

/** CNPJ ativo desde 10/01/2018. Base para "mais de 8 anos" (ref. 2026). */
export const companyFacts = {
  foundedDate: "10 de janeiro de 2018",
  foundedYear: 2018,
  yearsActive: 8,
  cnpjStatus: "CNPJ ativo",
  segments: [
    "Tecnologia",
    "Processos",
    "Governança",
    "Automação",
  ],
} as const;

export type Founder = {
  name: string;
  role: string;
  focus: string;
  bio: string[];
  credentials: string[];
};

/**
 * TEXTO PROVISÓRIO: bios de Fabio e Janaina ainda não foram revisadas com
 * dados reais e precisos. Ajustar antes de qualquer divulgação externa.
 */
export const founders: Founder[] = [
  {
    name: "Fabio Crismanis",
    role: "Cofundador · Tecnologia & Automação",
    focus:
      "Arquitetura de automação, agentes de IA e engenharia dos processos que sustentam a operação.",
    bio: [
      "Fabio conduz a frente técnica da CRIV. Trabalha com tecnologia há mais de uma década, com formação na área e prática direta em desenvolvimento, integração de sistemas e automação de processos.",
      "Traz experiência em governança e gestão de serviços de TI apoiada em frameworks de mercado — ISO, ITIL, COBIT e PMI —, o que dá à automação da CRIV uma base de método, controle e previsibilidade, e não só código.",
      "É movido por uma paixão genuína por tecnologia: gosta de entender o processo real da empresa antes de escrever qualquer linha e de transformar trabalho manual repetitivo em fluxo automatizado confiável.",
    ],
    credentials: [
      "Formação em tecnologia",
      "Experiência com ISO, ITIL, COBIT e PMI",
      "Automação, integração de sistemas e agentes de IA",
    ],
  },
  {
    name: "Janaina Volfe Crismanis",
    role: "Cofundadora · Processos & Governança",
    focus:
      "Diagnóstico operacional, mapeamento de processos e a leitura humana de cada negócio.",
    bio: [
      "Janaina conduz a frente de processos e relacionamento da CRIV. É quem entra fundo na operação do cliente para entender como o trabalho realmente acontece — e onde ele trava.",
      "Combina rigor de governança com escuta atenta: sua avaliação separa o que é dor pontual do que é gargalo estrutural, garantindo que a automação resolva a causa, não só o sintoma.",
      "Sua atuação garante que cada projeto comece pela realidade do negócio brasileiro — respeitando o tamanho, o ritmo e a cultura de pequenas e médias empresas.",
    ],
    credentials: [
      "Gestão de processos e governança",
      "Diagnóstico e avaliação operacional",
      "Relacionamento e condução de clientes",
    ],
  },
];

export const credentials: { label: string; description: string }[] = [
  {
    label: "ISO",
    description: "Qualidade e padronização como base dos processos.",
  },
  {
    label: "ITIL",
    description: "Gestão de serviços de TI orientada a valor.",
  },
  {
    label: "COBIT",
    description: "Governança e controle de tecnologia.",
  },
  {
    label: "PMI",
    description: "Gestão de projetos com método e previsibilidade.",
  },
];

export type Toolkit = {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  /** Para quê serve, do ponto de vista do cliente/reunião. */
  purpose: string;
  /** Etapa da jornada comercial em que o toolkit entra. */
  stage: "Diagnóstico" | "Priorização" | "Reunião" | "Proposta" | "Entrega";
  /** Caminho do documento de referência no repositório (não é rota web). */
  doc: string;
};

export const toolkits: Toolkit[] = [
  {
    slug: "diagnostico-processos",
    title: "Diagnóstico de Processos",
    icon: Gauge,
    stage: "Diagnóstico",
    summary:
      "Estrutura para mapear o processo atual, medir tempo manual e localizar gargalos.",
    purpose:
      "Entender como a empresa opera hoje antes de propor qualquer automação.",
    doc: "docs/toolkits/diagnostico-processos.md",
  },
  {
    slug: "checklist-automacao",
    title: "Checklist de Automação",
    icon: ListChecks,
    stage: "Priorização",
    summary:
      "Critérios objetivos para decidir se um processo é bom candidato à automação.",
    purpose:
      "Filtrar o que vale automatizar agora, depois ou nunca.",
    doc: "docs/toolkits/checklist-automacao.md",
  },
  {
    slug: "matriz-priorizacao",
    title: "Matriz de Priorização",
    icon: GitBranch,
    stage: "Priorização",
    summary:
      "Impacto × esforço para ordenar as automações por retorno.",
    purpose:
      "Escolher por onde começar com base em dado, não em achismo.",
    doc: "docs/toolkits/matriz-priorizacao.md",
  },
  {
    slug: "mapa-dor-operacional",
    title: "Mapa de Dor Operacional",
    icon: Map,
    stage: "Diagnóstico",
    summary:
      "Visão das dores por área, frequência e custo escondido.",
    purpose:
      "Tornar visível o custo do trabalho manual que ninguém mede.",
    doc: "docs/toolkits/mapa-dor-operacional.md",
  },
  {
    slug: "canvas-agentes-ia",
    title: "Canvas de Agentes de IA",
    icon: Bot,
    stage: "Proposta",
    summary:
      "Modelo para desenhar um agente de IA: objetivo, entradas, ações e limites.",
    purpose:
      "Especificar o agente antes de construir, com escopo claro.",
    doc: "docs/toolkits/canvas-agentes-ia.md",
  },
  {
    slug: "roteiro-reuniao-inicial",
    title: "Roteiro de Reunião Inicial",
    icon: Route,
    stage: "Reunião",
    summary:
      "Guia de condução da primeira conversa comercial, do contexto ao próximo passo.",
    purpose:
      "Conduzir a reunião inicial com foco e sair com direção definida.",
    doc: "docs/toolkits/roteiro-reuniao-inicial.md",
  },
  {
    slug: "avaliacao-janaina",
    title: "Roteiro de Avaliação da Janaina",
    icon: UserCheck,
    stage: "Diagnóstico",
    summary:
      "Roteiro de leitura humana e de processo: o que perguntar e o que observar.",
    purpose:
      "Separar dor pontual de gargalo estrutural na avaliação inicial.",
    doc: "docs/toolkits/avaliacao-janaina.md",
  },
  {
    slug: "modelo-proposta",
    title: "Modelo de Proposta Comercial",
    icon: FileText,
    stage: "Proposta",
    summary:
      "Estrutura de proposta: escopo, entregáveis, cronograma e investimento.",
    purpose:
      "Apresentar a solução de forma clara e comparável.",
    doc: "docs/toolkits/modelo-proposta.md",
  },
  {
    slug: "modelo-relatorio",
    title: "Modelo de Relatório de Diagnóstico",
    icon: Presentation,
    stage: "Entrega",
    summary:
      "Relatório que entrega o diagnóstico com achados, oportunidades e plano.",
    purpose:
      "Devolver ao cliente uma leitura profissional do que foi encontrado.",
    doc: "docs/toolkits/modelo-relatorio.md",
  },
  {
    slug: "checklist-pos-reuniao",
    title: "Checklist Pós-reunião",
    icon: ClipboardCheck,
    stage: "Entrega",
    summary:
      "Passos após a reunião: registro, follow-up, próximos passos e prazos.",
    purpose:
      "Garantir que nada se perca entre a conversa e a execução.",
    doc: "docs/toolkits/checklist-pos-reuniao.md",
  },
];

/** Exemplos de automação usados na apresentação e no portfólio. */
export const automationExamples: { title: string; description: string }[] = [
  {
    title: "Triagem e resposta de atendimento",
    description:
      "Agente lê mensagens recebidas, classifica a intenção e responde ou encaminha ao humano certo.",
  },
  {
    title: "Follow-up comercial automático",
    description:
      "Leads sem resposta recebem sequência de contato no tempo certo, sem esforço manual da equipe.",
  },
  {
    title: "Conciliação e relatórios operacionais",
    description:
      "Dados de planilhas e sistemas são cruzados e consolidados em relatório pronto para decisão.",
  },
  {
    title: "Onboarding e cadastros",
    description:
      "Novos clientes ou pedidos entram no fluxo, geram registros e disparam as próximas etapas sozinhos.",
  },
];

/** Metodologia CRIV em etapas — usada em /portfolio e /apresentacao. */
export const methodology: { step: string; title: string; description: string }[] =
  [
    {
      step: "01",
      title: "Diagnóstico",
      description:
        "Mapeamos o processo real, medimos o tempo manual e localizamos os gargalos.",
    },
    {
      step: "02",
      title: "Priorização",
      description:
        "Ordenamos as oportunidades por impacto e esforço. Você vê por onde começar.",
    },
    {
      step: "03",
      title: "Construção",
      description:
        "Desenhamos e implementamos a automação sobre o jeito real da sua operação.",
    },
    {
      step: "04",
      title: "Acompanhamento",
      description:
        "Ajustamos o fluxo conforme o negócio evolui. Parceria de longo prazo.",
    },
  ];
