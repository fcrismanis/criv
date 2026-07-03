import type { BlogAuthor, BlogCategory, BlogPost } from "@/types/blog";

export const authors: BlogAuthor[] = [
  { slug: "fabio-criv", name: "Fabio Criv", role: "Fundador, CRIV" },
  { slug: "ana-ferreira", name: "Ana Ferreira", role: "Especialista em automação aplicada" },
  { slug: "equipe-criv", name: "Equipe CRIV", role: "Consultoria de Inteligência Operacional" },
];

/**
 * Categorias divididas em temas transversais e segmentos de mercado.
 * Slugs mantidos estáveis (URLs/sitemap); labels e descrições reposicionados
 * para o discurso de Inteligência Operacional — não "IA genérica".
 */
export const categories: BlogCategory[] = [
  {
    slug: "processos",
    label: "Processos & Diagnóstico",
    kind: "tema",
    description:
      "Como enxergar onde o tempo da sua equipe realmente vai antes de gastar um real com tecnologia.",
  },
  {
    slug: "automacao",
    label: "Automação de Processos",
    kind: "tema",
    description:
      "O trabalho repetitivo que consome sua operação — e como tirá-lo das costas das pessoas.",
  },
  {
    slug: "ia",
    label: "Agentes de IA",
    kind: "tema",
    description:
      "Quando faz sentido colocar um agente para executar tarefas, e quando isso só cria problema novo.",
  },
  {
    slug: "whatsapp",
    label: "Atendimento & WhatsApp",
    kind: "tema",
    description:
      "Responder rápido sem soar robótico e sem derrubar o número da empresa.",
  },
  {
    slug: "n8n",
    label: "Integrações",
    kind: "tema",
    description:
      "Fazer os sistemas que você já paga conversarem entre si — em vez de copiar e colar dados o dia inteiro.",
  },
  {
    slug: "produtividade",
    label: "Eficiência Operacional",
    kind: "tema",
    description:
      "Ganhar horas e provar, em número, que a operação ficou mais enxuta.",
  },
  {
    slug: "clinicas",
    label: "Clínicas",
    kind: "segmento",
    description:
      "Agenda cheia, no-show baixo e recepção que não vive apagando incêndio.",
  },
  {
    slug: "contabilidade",
    label: "Contabilidade",
    kind: "segmento",
    description:
      "Escritórios que param de cobrar documento e nunca mais perdem um prazo.",
  },
  {
    slug: "ecommerce",
    label: "E-commerce",
    kind: "segmento",
    description:
      "Recuperar venda perdida e tirar do suporte as perguntas que se repetem o dia todo.",
  },
  {
    slug: "imobiliarias",
    label: "Imobiliárias",
    kind: "segmento",
    description:
      "Responder o lead antes do concorrente e transformar interesse em visita agendada.",
  },
  {
    slug: "prestadores",
    label: "Prestadores de Serviço",
    kind: "segmento",
    description:
      "Orçamento, agenda e cobrança sem o dono virar refém do próprio WhatsApp.",
  },
  {
    slug: "restaurantes",
    label: "Restaurantes",
    kind: "segmento",
    description:
      "Pedido, reserva e fila girando sozinhos — sem erro de comanda nem mesa vazia.",
  },
];

/**
 * Biblioteca curada de Insights CRIV: 7 artigos de segmento + 1 pilar.
 * Tudo que não está aqui é arquivado — some da navegação/listagem/sitemap,
 * mas a URL segue no ar (nenhum link quebra).
 */
export const CURATED_SLUGS = [
  "reduzir-faltas-consultas-clinica",
  "automatizar-coleta-documentos-contabilidade",
  "responder-leads-imobiliarios-rapido",
  "recuperacao-carrinho-abandonado",
  "atendimento-automatico-ecommerce",
  "agendamento-orcamento-whatsapp-prestadores",
  "pedidos-whatsapp-delivery-restaurantes",
  "inteligencia-operacional-pmes",
];

type PostSeed = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorSlug: string;
  publishedAt: string;
  readingTimeMinutes: number;
  segment?: string;
  persona: string;
  searchIntent: string;
  mainProblem: string;
  commercialGoal: string;
  keywords: string[];
  internalLinks: { href: string; label: string }[];
  faq: { question: string; answer: string }[];
  hasBody: boolean;
};

const POST_SEEDS: PostSeed[] = [
  // ============================ 2025 (18) ============================
  {
    slug: "sinais-empresa-precisa-automatizar",
    title:
      "5 sinais de que o gargalo da sua empresa não é falta de gente — é processo manual",
    excerpt:
      "Antes de contratar mais um funcionário, veja como identificar quando o problema é a tarefa manual que ninguém questiona.",
    category: "processos",
    tags: ["diagnóstico", "processos", "eficiência"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-01-15",
    readingTimeMinutes: 12,
    persona: "Dono ou sócio de PME sentindo a operação travar conforme cresce",
    searchIntent: "Descobrir se a empresa precisa automatizar processos",
    mainProblem:
      "A empresa cresce, o time trabalha mais horas e mesmo assim tudo atrasa — sem ninguém saber por quê.",
    commercialGoal:
      "Topo de funil: gerar autodiagnóstico e levar ao diagnóstico gratuito da CRIV.",
    keywords: [
      "sinais de que a empresa precisa automatizar",
      "automatizar processos empresa",
      "gargalo operacional",
      "produtividade PME",
    ],
    internalLinks: [
      { href: "identificar-gargalos-operacionais", label: "Como achar o gargalo escondido" },
      { href: "automacao-por-onde-comecar", label: "Por onde começar a automatizar" },
      { href: "/diagnostico", label: "Diagnóstico gratuito de operação" },
    ],
    faq: [
      {
        question: "Minha empresa é pequena demais para automatizar?",
        answer:
          "Não. Quanto menor o time, mais cada hora perdida pesa. Empresas de 3 a 10 pessoas costumam ter o melhor retorno, porque a mesma pessoa acumula tarefas repetitivas que travam o restante do trabalho.",
      },
      {
        question: "Automatizar significa demitir?",
        answer:
          "Na prática, quase nunca. O objetivo é tirar da equipe o trabalho repetitivo e devolver essas horas para o que gera receita — atendimento, vendas e relacionamento.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "ia-atendimento-sem-perder-toque-humano",
    title:
      "IA no atendimento: onde ela ajuda, onde ela estraga a relação com o cliente",
    excerpt:
      "O mapa honesto de onde colocar automação no atendimento — e onde insistir nela custa clientes.",
    category: "ia",
    tags: ["atendimento", "agentes de IA", "experiência do cliente"],
    authorSlug: "ana-ferreira",
    publishedAt: "2025-01-29",
    readingTimeMinutes: 13,
    persona: "Gestor de atendimento ou dono que teme robotizar demais o contato",
    searchIntent: "Entender como usar IA no atendimento sem perder qualidade",
    mainProblem:
      "O medo de automatizar e afastar o cliente trava decisões que economizariam horas todos os dias.",
    commercialGoal:
      "Meio de funil: posicionar a CRIV como quem sabe onde a IA entra e onde não entra.",
    keywords: [
      "ia no atendimento ao cliente",
      "automação de atendimento",
      "chatbot com atendimento humano",
      "atendimento híbrido",
    ],
    internalLinks: [
      { href: "fluxo-atendimento-whatsapp", label: "Montar um fluxo no WhatsApp" },
      { href: "agentes-de-ia-no-negocio", label: "O que é um agente de IA" },
    ],
    faq: [
      {
        question: "O cliente percebe que está falando com um robô?",
        answer:
          "Se o fluxo for mal desenhado, sim — e ele se irrita. Bem desenhado, a automação resolve o simples na hora e passa o complexo para um humano com todo o histórico já em mãos.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "automacao-whatsapp-o-que-pode",
    title:
      "Automação no WhatsApp: o que a Meta permite, o que derruba seu número e o que realmente converte",
    excerpt:
      "As regras que ninguém conta antes de você tomar bloqueio — e o que fazer para automatizar sem risco.",
    category: "whatsapp",
    tags: ["WhatsApp", "atendimento", "boas práticas"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-02-12",
    readingTimeMinutes: 11,
    persona: "Dono de PME que atende pelo WhatsApp e quer escalar sem tomar bloqueio",
    searchIntent: "Saber o que pode e o que não pode na automação de WhatsApp",
    mainProblem:
      "Empresas automatizam WhatsApp na base do improviso e correm risco de perder o número principal.",
    commercialGoal: "Meio de funil: autoridade técnica em WhatsApp para PMEs.",
    keywords: [
      "automação whatsapp o que pode",
      "whatsapp business regras",
      "número bloqueado whatsapp",
      "disparo em massa whatsapp",
    ],
    internalLinks: [
      { href: "whatsapp-business-api-guia", label: "Quando migrar para a API oficial" },
      { href: "fluxo-atendimento-whatsapp", label: "Montar um fluxo que converte" },
    ],
    faq: [
      {
        question: "Posso disparar mensagem em massa no WhatsApp?",
        answer:
          "Não pelo app comum — é o caminho mais rápido para o bloqueio. Envios ativos em escala só são seguros pela API oficial, com modelos de mensagem aprovados e opt-in do contato.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "mapeamento-de-processos-antes-de-automatizar",
    title: "Automatizar um processo bagunçado só multiplica a bagunça. Mapeie antes.",
    excerpt:
      "Por que a maioria das automações falha na origem — e como mapear um processo em uma tarde, sem consultor caro.",
    category: "processos",
    tags: ["processos", "mapeamento", "diagnóstico"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-03-05",
    readingTimeMinutes: 13,
    persona: "Gestor que quer automatizar mas não sabe por onde estruturar",
    searchIntent: "Aprender a mapear processos antes de automatizar",
    mainProblem:
      "Automatizar sobre um processo mal desenhado congela o erro e o torna mais rápido.",
    commercialGoal: "Meio de funil: mostrar o método CRIV de diagnóstico.",
    keywords: [
      "mapeamento de processos",
      "como mapear um processo",
      "processo antes de automatizar",
      "desenho de processos empresa",
    ],
    internalLinks: [
      { href: "identificar-gargalos-operacionais", label: "Encontrar o gargalo" },
      { href: "automacao-por-onde-comecar", label: "Por onde começar" },
    ],
    faq: [
      {
        question: "Preciso de software caro para mapear processos?",
        answer:
          "Não. Um quadro branco, uma planilha ou um documento simples bastam para o primeiro mapa. A ferramenta vem depois, quando o processo já está claro no papel.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "automacao-por-onde-comecar",
    title: "Por onde começar a automatizar sem parar a operação no meio do caminho",
    excerpt:
      "Um roteiro de priorização para escolher a primeira automação que gera resultado rápido e conquista o time.",
    category: "automacao",
    tags: ["automação", "guia", "priorização"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-03-19",
    readingTimeMinutes: 12,
    persona: "Dono ou diretor pronto para começar, mas com medo de travar a rotina",
    searchIntent: "Descobrir por onde começar a automatizar a empresa",
    mainProblem:
      "Empresas tentam automatizar tudo de uma vez, travam a operação e desistem no meio.",
    commercialGoal: "Meio de funil: método de implantação da CRIV.",
    keywords: [
      "por onde começar a automatizar",
      "primeira automação empresa",
      "priorizar automação",
      "implantar automação",
    ],
    internalLinks: [
      { href: "mapeamento-de-processos-antes-de-automatizar", label: "Mapear antes" },
      { href: "erros-comuns-ao-automatizar", label: "Erros da primeira automação" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
    ],
    faq: [
      {
        question: "Qual processo automatizar primeiro?",
        answer:
          "O mais repetitivo, mais frequente e mais bem definido — não o mais complexo. Vitória rápida gera confiança do time e libera orçamento para o próximo passo.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "o-que-e-n8n",
    title: "n8n: a peça que conecta seus sistemas que já não conversam entre si",
    excerpt:
      "Uma introdução sem jargão à ferramenta que sustenta boa parte das integrações que a CRIV entrega.",
    category: "n8n",
    tags: ["n8n", "integrações", "ferramentas"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-04-09",
    readingTimeMinutes: 11,
    persona: "Gestor que usa vários sistemas desconectados e sente o retrabalho",
    searchIntent: "Entender o que é n8n e para que serve",
    mainProblem:
      "Dados são digitados de novo em cada sistema porque as ferramentas não se falam.",
    commercialGoal: "Meio de funil: autoridade na stack de automação da CRIV.",
    keywords: ["o que é n8n", "n8n para empresas", "integração de sistemas", "automação sem código"],
    internalLinks: [
      { href: "n8n-vs-zapier", label: "n8n x Zapier x Make" },
      { href: "automacao-por-onde-comecar", label: "Por onde começar" },
    ],
    faq: [
      {
        question: "n8n substitui meus sistemas atuais?",
        answer:
          "Não. Ele fica no meio, conectando o que você já usa (CRM, ERP, planilhas, WhatsApp) para que a informação flua sozinha entre eles.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "agentes-de-ia-no-negocio",
    title: "Agente de IA não é chatbot: o que muda quando o software começa a executar tarefas",
    excerpt:
      "A diferença prática entre responder perguntas e realizar trabalho — com cenários reais de aplicação em PMEs.",
    category: "ia",
    tags: ["agentes de IA", "automação", "casos de uso"],
    authorSlug: "ana-ferreira",
    publishedAt: "2025-05-07",
    readingTimeMinutes: 14,
    persona: "Dono ou diretor curioso sobre agentes de IA, sem base técnica",
    searchIntent: "Entender o que é um agente de IA e como aplicar",
    mainProblem:
      "Confusão entre chatbot e agente faz a empresa comprar a solução errada.",
    commercialGoal: "Meio de funil: educar sobre agentes, produto central da CRIV.",
    keywords: [
      "o que é agente de ia",
      "agente de ia para empresas",
      "diferença agente e chatbot",
      "ia que executa tarefas",
    ],
    internalLinks: [
      { href: "ia-generativa-pequenas-empresas", label: "IA generativa na prática" },
      { href: "ia-atendimento-sem-perder-toque-humano", label: "IA no atendimento" },
    ],
    faq: [
      {
        question: "Qual a diferença entre um agente de IA e um chatbot?",
        answer:
          "O chatbot responde. O agente decide e executa: consulta um sistema, agenda, atualiza um cadastro, dispara um e-mail — dentro de regras que você define.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "reduzir-faltas-consultas-clinica",
    title: "Cada falta na agenda é dinheiro que não volta: como cortar o no-show da sua clínica",
    excerpt:
      "O que realmente reduz falta em consulta — e a conta de quanto o horário vago custa por mês na sua clínica.",
    category: "clinicas",
    tags: ["clínicas", "agenda", "no-show"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-05-21",
    readingTimeMinutes: 14,
    segment: "clinicas",
    persona: "Dono, gestor ou administrador de clínica ou consultório",
    searchIntent: "Reduzir faltas e no-show em consultas",
    mainProblem:
      "Pacientes faltam sem avisar, o horário fica vago e a receita daquele slot é perdida para sempre.",
    commercialGoal:
      "Fundo de funil por segmento: converter clínicas em diagnóstico e proposta.",
    keywords: [
      "reduzir faltas em consultas",
      "no-show clínica",
      "confirmação de consulta automática",
      "lembrete de consulta whatsapp",
    ],
    internalLinks: [
      { href: "triagem-automatica-clinicas", label: "Triagem por chat: vale a pena?" },
      { href: "fluxo-atendimento-whatsapp", label: "Fluxo de atendimento no WhatsApp" },
      { href: "/solucoes/clinicas", label: "Soluções para clínicas" },
    ],
    faq: [
      {
        question: "Lembrete automático realmente reduz falta?",
        answer:
          "Sim, e é o item de maior impacto. Uma sequência de confirmação bem calibrada costuma derrubar o no-show de 25–30% para menos de 10% — sem a recepção ligar paciente por paciente.",
      },
      {
        question: "O paciente não acha o lembrete automático impessoal?",
        answer:
          "Ao contrário: mensagem curta, no canal certo e no horário certo é percebida como cuidado. O que irrita é ligação em horário ruim ou cobrança repetida.",
      },
      {
        question: "Preciso trocar meu sistema de agenda?",
        answer:
          "Quase nunca. Na maioria dos casos a automação conversa com a agenda que a clínica já usa, lendo os horários e disparando as confirmações a partir deles.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "fluxo-atendimento-whatsapp",
    title: "O fluxo de atendimento no WhatsApp que responde em segundos sem soar robótico",
    excerpt:
      "O passo a passo para desenhar um atendimento que resolve o simples na hora e entrega o complexo já mastigado para um humano.",
    category: "whatsapp",
    tags: ["WhatsApp", "fluxo", "atendimento"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-06-11",
    readingTimeMinutes: 13,
    persona: "Gestor de atendimento ou dono que vive dentro do WhatsApp da empresa",
    searchIntent: "Montar um fluxo de atendimento automático no WhatsApp",
    mainProblem:
      "Mensagens se acumulam, o cliente espera horas e a equipe responde as mesmas perguntas o dia todo.",
    commercialGoal: "Meio para fundo: mostrar entrega concreta de fluxo.",
    keywords: [
      "fluxo de atendimento whatsapp",
      "automatizar atendimento whatsapp",
      "menu de atendimento whatsapp",
      "chatbot whatsapp empresa",
    ],
    internalLinks: [
      { href: "automacao-whatsapp-o-que-pode", label: "O que pode no WhatsApp" },
      { href: "ia-atendimento-sem-perder-toque-humano", label: "IA no atendimento" },
      { href: "whatsapp-business-api-guia", label: "Quando migrar para a API" },
    ],
    faq: [
      {
        question: "Menu de opções não é ultrapassado?",
        answer:
          "Menu ainda funciona para direcionar rápido, mas a versão atual usa entendimento de linguagem: o cliente escreve com as próprias palavras e o fluxo interpreta a intenção.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "automatizar-coleta-documentos-contabilidade",
    title: "O escritório contábil que para de implorar por documento todo mês",
    excerpt:
      "Como transformar a cobrança de documentos fiscais — a tarefa mais irritante do mês — em um fluxo que se resolve sozinho.",
    category: "contabilidade",
    tags: ["contabilidade", "documentos", "processos"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-07-02",
    readingTimeMinutes: 14,
    segment: "contabilidade",
    persona: "Sócio ou gestor de escritório de contabilidade",
    searchIntent: "Automatizar a coleta de documentos fiscais de clientes",
    mainProblem:
      "Toda virada de mês a equipe gasta dias cobrando cliente por nota, extrato e folha que não chegam.",
    commercialGoal:
      "Fundo de funil por segmento: converter escritórios contábeis.",
    keywords: [
      "automatizar coleta de documentos contábeis",
      "cobrança de documentos cliente contabilidade",
      "portal do cliente contábil",
      "organização documentos fiscais",
    ],
    internalLinks: [
      { href: "prazos-fiscais-alertas-automaticos", label: "Nunca mais perder um prazo" },
      { href: "sinais-empresa-precisa-automatizar", label: "Sinais de gargalo manual" },
      { href: "/solucoes/contabilidade", label: "Soluções para contabilidade" },
    ],
    faq: [
      {
        question: "E os clientes que não têm intimidade com tecnologia?",
        answer:
          "O fluxo se adapta ao canal do cliente — WhatsApp para uns, e-mail ou link simples para outros. O importante é que a cobrança e o lembrete parem de sair do bolso da sua equipe.",
      },
      {
        question: "Isso substitui meu sistema contábil?",
        answer:
          "Não. A automação alimenta o sistema que você já usa: coleta, organiza e entrega o documento no lugar certo, sem redigitação.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "erros-comuns-ao-automatizar",
    title: "Os 7 erros que fazem a primeira automação da empresa virar dor de cabeça",
    excerpt:
      "As armadilhas que a gente vê se repetirem em quem automatiza pela primeira vez — e como não cair nelas.",
    category: "automacao",
    tags: ["automação", "boas práticas", "erros"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-07-23",
    readingTimeMinutes: 12,
    persona: "Dono ou gestor prestes a fazer o primeiro projeto de automação",
    searchIntent: "Evitar erros ao automatizar processos pela primeira vez",
    mainProblem:
      "A primeira automação vira frustração por erros previsíveis de escopo, dados e adoção.",
    commercialGoal: "Meio de funil: mostrar maturidade e reduzir objeção.",
    keywords: [
      "erros ao automatizar",
      "automação que deu errado",
      "boas práticas automação",
      "projeto de automação",
    ],
    internalLinks: [
      { href: "automacao-por-onde-comecar", label: "Por onde começar" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
    ],
    faq: [
      {
        question: "Qual o erro mais comum?",
        answer:
          "Automatizar um processo que ninguém entende direito. Sem clareza do fluxo atual, a automação só acelera a confusão que já existia.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "recuperacao-carrinho-abandonado",
    title: "Carrinho abandonado: por que 7 em cada 10 vendas somem e como trazer parte de volta",
    excerpt:
      "As sequências de recuperação que funcionam de verdade em e-commerce — e o cálculo do que você deixa na mesa hoje.",
    category: "ecommerce",
    tags: ["e-commerce", "conversão", "recuperação de vendas"],
    authorSlug: "ana-ferreira",
    publishedAt: "2025-08-13",
    readingTimeMinutes: 13,
    segment: "ecommerce",
    persona: "Dono ou gestor de loja online",
    searchIntent: "Recuperar carrinhos abandonados no e-commerce",
    mainProblem:
      "A maioria dos visitantes coloca no carrinho e some, e a loja não tem um processo para reagir.",
    commercialGoal: "Fundo de funil por segmento: converter e-commerces.",
    keywords: [
      "recuperação de carrinho abandonado",
      "carrinho abandonado o que funciona",
      "e-mail carrinho abandonado",
      "recuperar vendas e-commerce",
    ],
    internalLinks: [
      { href: "atendimento-automatico-ecommerce", label: "Atendimento que não escala" },
      { href: "pos-venda-automatizado-ecommerce", label: "Pós-venda automatizado" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
      { href: "/solucoes/ecommerce", label: "Soluções para e-commerce" },
    ],
    faq: [
      {
        question: "Qual canal recupera mais carrinho: e-mail ou WhatsApp?",
        answer:
          "Depende do público, mas a combinação vence: e-mail para o registro e a oferta, WhatsApp para a resposta rápida. O erro é depender de um só canal e de um só disparo.",
      },
      {
        question: "Depois de quanto tempo devo disparar o primeiro lembrete?",
        answer:
          "Rápido: entre 30 e 60 minutos, enquanto a intenção ainda está quente. O segundo contato no dia seguinte e um terceiro em 48–72h, este sim podendo carregar um incentivo.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "responder-leads-imobiliarios-rapido",
    title: "O lead imobiliário decide em 5 minutos. Sua imobiliária responde em quantas horas?",
    excerpt:
      "Por que a velocidade da primeira resposta define quem fecha o negócio — e como responder na hora sem inflar a equipe.",
    category: "imobiliarias",
    tags: ["imobiliárias", "leads", "conversão"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-09-03",
    readingTimeMinutes: 14,
    segment: "imobiliarias",
    persona: "Dono, diretor ou gestor comercial de imobiliária",
    searchIntent: "Responder leads imobiliários mais rápido e converter mais",
    mainProblem:
      "O lead chega por vários portais, ninguém responde a tempo e o concorrente fecha primeiro.",
    commercialGoal: "Fundo de funil por segmento: converter imobiliárias.",
    keywords: [
      "responder leads imobiliários",
      "tempo de resposta lead imóvel",
      "atendimento imobiliária whatsapp",
      "distribuição de leads corretor",
    ],
    internalLinks: [
      { href: "agendamento-automatico-visitas", label: "Agendamento automático de visitas" },
      { href: "fluxo-atendimento-whatsapp", label: "Fluxo no WhatsApp" },
      { href: "/solucoes/imobiliarias", label: "Soluções para imobiliárias" },
    ],
    faq: [
      {
        question: "De quanto tempo estamos falando na primeira resposta?",
        answer:
          "Estudos e a prática convergem: responder no primeiro minuto pode multiplicar por várias vezes a chance de conversa em relação a responder depois de uma hora. Cada minuto conta.",
      },
      {
        question: "Automatizar a primeira resposta não esfria o lead?",
        answer:
          "O contrário. Uma resposta imediata e útil segura o interesse enquanto o corretor certo assume — o que esfria é o silêncio de horas.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "ia-generativa-pequenas-empresas",
    title: "IA generativa na PME: 6 usos que economizam horas sem precisar de equipe técnica",
    excerpt:
      "Casos de uso concretos de IA generativa que qualquer PME pode aplicar já — sem contratar desenvolvedor.",
    category: "ia",
    tags: ["IA generativa", "casos de uso", "produtividade"],
    authorSlug: "ana-ferreira",
    publishedAt: "2025-09-24",
    readingTimeMinutes: 12,
    persona: "Dono ou gestor de PME curioso sobre usos práticos de IA generativa",
    searchIntent: "Ver aplicações práticas de IA generativa para pequenas empresas",
    mainProblem:
      "Muito hype, pouca aplicação clara: o dono não sabe o que a IA generativa faz por ele hoje.",
    commercialGoal: "Meio de funil: aterrissar IA em uso concreto.",
    keywords: [
      "ia generativa para pequenas empresas",
      "usos de ia no negócio",
      "ia generativa exemplos",
      "produtividade com ia",
    ],
    internalLinks: [
      { href: "agentes-de-ia-no-negocio", label: "O que é um agente de IA" },
      { href: "tarefas-que-nao-deviam-ser-manuais", label: "Tarefas para tirar do manual" },
    ],
    faq: [
      {
        question: "IA generativa é seguro para dados da empresa?",
        answer:
          "Depende de como é implementada. Com as configurações certas de privacidade e contas empresariais, os dados não são usados para treinar modelos — mas isso precisa ser desenhado, não presumido.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "tarefas-que-nao-deviam-ser-manuais",
    title: "5 tarefas que sua equipe repete todo dia — e que uma máquina faria melhor",
    excerpt:
      "Um checklist rápido para achar o trabalho repetitivo que já dá para tirar das costas do time ainda esta semana.",
    category: "produtividade",
    tags: ["produtividade", "checklist", "eficiência"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-10-01",
    readingTimeMinutes: 11,
    persona: "Gestor ou dono buscando ganhos rápidos de eficiência",
    searchIntent: "Identificar tarefas manuais que podem ser automatizadas",
    mainProblem:
      "A equipe gasta horas em tarefas repetitivas que ninguém percebe porque 'sempre foi assim'.",
    commercialGoal: "Topo para meio: gerar autodiagnóstico prático.",
    keywords: [
      "tarefas para automatizar",
      "trabalho repetitivo empresa",
      "o que automatizar primeiro",
      "eficiência operacional",
    ],
    internalLinks: [
      { href: "sinais-empresa-precisa-automatizar", label: "Sinais de gargalo manual" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
    ],
    faq: [
      {
        question: "Como saber se uma tarefa vale a pena automatizar?",
        answer:
          "Se ela é repetitiva, frequente e segue regras claras, é forte candidata. Se muda toda vez e exige julgamento humano, provavelmente não.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "whatsapp-business-api-guia",
    title: "WhatsApp Business API: quando o app comum trava o crescimento e vale migrar",
    excerpt:
      "O que muda com a API oficial, quanto custa de verdade e o sinal claro de que chegou a hora de migrar.",
    category: "whatsapp",
    tags: ["WhatsApp", "API", "escala"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-10-15",
    readingTimeMinutes: 12,
    persona: "Dono de PME cujo volume de WhatsApp já não cabe no app comum",
    searchIntent: "Entender a WhatsApp Business API e quando adotá-la",
    mainProblem:
      "O app comum não escala: um número, um aparelho, sem múltiplos atendentes nem integração.",
    commercialGoal: "Meio para fundo: preparar terreno para projeto na API.",
    keywords: [
      "whatsapp business api",
      "diferença whatsapp business e api",
      "quando migrar whatsapp api",
      "custo whatsapp api",
    ],
    internalLinks: [
      { href: "automacao-whatsapp-o-que-pode", label: "O que pode no WhatsApp" },
      { href: "fluxo-atendimento-whatsapp", label: "Montar o fluxo" },
    ],
    faq: [
      {
        question: "A API oficial é cara para uma empresa pequena?",
        answer:
          "O custo é por conversa e costuma ser baixo em relação ao ganho de escala e segurança. O erro é migrar cedo demais, antes de o volume justificar.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "n8n-vs-zapier",
    title: "n8n x Zapier x Make: qual ferramenta de automação não vai te cobrar caro depois",
    excerpt:
      "Comparativo direto, sem torcida, para escolher a base de automação certa antes de ficar preso a uma cobrança que só cresce.",
    category: "n8n",
    tags: ["n8n", "comparativo", "ferramentas"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-11-05",
    readingTimeMinutes: 13,
    persona: "Gestor ou dono decidindo em qual ferramenta apostar",
    searchIntent: "Comparar n8n, Zapier e Make para automação",
    mainProblem:
      "A escolha errada de ferramenta gera custo recorrente crescente e migração dolorida depois.",
    commercialGoal: "Meio de funil: justificar a stack recomendada pela CRIV.",
    keywords: [
      "n8n vs zapier",
      "n8n ou make",
      "melhor ferramenta de automação",
      "custo zapier x n8n",
    ],
    internalLinks: [
      { href: "o-que-e-n8n", label: "O que é n8n" },
      { href: "automacao-por-onde-comecar", label: "Por onde começar" },
    ],
    faq: [
      {
        question: "Por que a CRIV costuma indicar n8n?",
        answer:
          "Porque escala sem cobrança por tarefa, pode rodar em servidor próprio e não prende a empresa a uma plataforma. Mas há casos em que Zapier ou Make resolvem melhor — depende do cenário.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "medir-roi-automacao",
    title: "Como provar, em número, que uma automação se pagou (e em quanto tempo)",
    excerpt:
      "As métricas certas para transformar 'economizou tempo' em um retorno que o financeiro aceita.",
    category: "produtividade",
    tags: ["produtividade", "ROI", "gestão"],
    authorSlug: "equipe-criv",
    publishedAt: "2025-11-26",
    readingTimeMinutes: 13,
    persona: "Dono, diretor ou controller que precisa justificar o investimento",
    searchIntent: "Medir o ROI de uma automação",
    mainProblem:
      "A empresa sente que ganhou tempo mas não consegue provar o retorno em número.",
    commercialGoal: "Fundo de funil: sustentar decisão de compra com ROI.",
    keywords: [
      "roi de automação",
      "como medir roi automação",
      "retorno investimento automação",
      "payback automação",
    ],
    internalLinks: [
      { href: "automacao-por-onde-comecar", label: "Por onde começar" },
      { href: "tarefas-que-nao-deviam-ser-manuais", label: "Tarefas para automatizar" },
    ],
    faq: [
      {
        question: "Como calcular o ROI de forma simples?",
        answer:
          "Some as horas economizadas por mês, multiplique pelo custo-hora da equipe, subtraia o custo da automação e compare com o investimento. Se o payback fica abaixo de 6 meses, é forte.",
      },
    ],
    hasBody: false,
  },
  // ============================ 2026 (5) ============================
  {
    slug: "identificar-gargalos-operacionais",
    title: "Onde o tempo da sua equipe realmente vai: o método para achar o gargalo escondido",
    excerpt:
      "Um método simples para mapear onde as horas somem — e descobrir o gargalo que está freando o resto da empresa.",
    category: "processos",
    tags: ["processos", "diagnóstico", "gestão"],
    authorSlug: "ana-ferreira",
    publishedAt: "2026-01-14",
    readingTimeMinutes: 13,
    persona: "Dono ou gestor que sente a operação lenta sem saber a causa",
    searchIntent: "Identificar gargalos operacionais na empresa",
    mainProblem:
      "Todos vivem ocupados, mas as entregas atrasam e ninguém consegue apontar onde trava.",
    commercialGoal: "Topo para meio: levar ao diagnóstico da CRIV.",
    keywords: [
      "identificar gargalos operacionais",
      "gargalo de processo",
      "onde a equipe perde tempo",
      "diagnóstico operacional",
    ],
    internalLinks: [
      { href: "mapeamento-de-processos-antes-de-automatizar", label: "Mapear o processo" },
      { href: "sinais-empresa-precisa-automatizar", label: "Sinais de gargalo manual" },
      { href: "/diagnostico", label: "Diagnóstico gratuito" },
    ],
    faq: [
      {
        question: "Dá para achar o gargalo sem parar a operação?",
        answer:
          "Sim. O método observa o fluxo real por alguns dias, mede onde o trabalho espera e onde volta, e revela o ponto de acúmulo — sem interromper ninguém.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "prazos-fiscais-alertas-automaticos",
    title: "Perder um prazo fiscal custa o cliente inteiro: o sistema de alertas que blinda o escritório",
    excerpt:
      "Como montar um controle automático de obrigações por cliente para que nenhum prazo dependa da memória de alguém.",
    category: "contabilidade",
    tags: ["contabilidade", "prazos", "processos"],
    authorSlug: "equipe-criv",
    publishedAt: "2026-02-11",
    readingTimeMinutes: 13,
    segment: "contabilidade",
    persona: "Sócio ou responsável técnico de escritório contábil",
    searchIntent: "Controlar prazos fiscais e obrigações sem perder nenhum",
    mainProblem:
      "O controle de prazos vive em planilhas e na cabeça das pessoas — e um esquecimento custa multa e cliente.",
    commercialGoal: "Fundo de funil por segmento: converter contabilidade.",
    keywords: [
      "controle de prazos fiscais",
      "alertas de obrigações contábeis",
      "não perder prazo fiscal",
      "gestão de prazos contabilidade",
    ],
    internalLinks: [
      { href: "automatizar-coleta-documentos-contabilidade", label: "Parar de cobrar documento" },
      { href: "/solucoes/contabilidade", label: "Soluções para contabilidade" },
    ],
    faq: [
      {
        question: "E quando muda a legislação e surge obrigação nova?",
        answer:
          "O sistema é alimentado por um calendário de obrigações que a equipe mantém; a automação cuida do disparo e do acompanhamento. A regra fica num lugar só, não espalhada em planilhas.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "atendimento-automatico-ecommerce",
    title: "Atendimento no e-commerce: automatize as 10 perguntas que consomem 80% do seu suporte",
    excerpt:
      "Antes de automatizar tudo, ataque as dúvidas repetidas que sufocam o suporte — 'cadê meu pedido?' à frente.",
    category: "ecommerce",
    tags: ["e-commerce", "atendimento", "suporte"],
    authorSlug: "fabio-criv",
    publishedAt: "2026-04-08",
    readingTimeMinutes: 12,
    segment: "ecommerce",
    persona: "Dono ou gestor de loja online afogado em tickets repetidos",
    searchIntent: "Automatizar o atendimento e o suporte de um e-commerce",
    mainProblem:
      "A equipe responde 'onde está meu pedido?' o dia inteiro e não sobra tempo para o que importa.",
    commercialGoal: "Fundo de funil por segmento: converter e-commerces.",
    keywords: [
      "atendimento automático e-commerce",
      "suporte automatizado loja online",
      "rastreio de pedido automático",
      "reduzir tickets suporte",
    ],
    internalLinks: [
      { href: "recuperacao-carrinho-abandonado", label: "Recuperar carrinho abandonado" },
      { href: "pos-venda-automatizado-ecommerce", label: "Pós-venda automatizado" },
      { href: "fluxo-atendimento-whatsapp", label: "Fluxo no WhatsApp" },
      { href: "/solucoes/ecommerce", label: "Soluções para e-commerce" },
    ],
    faq: [
      {
        question: "Qual pergunta automatizar primeiro na loja?",
        answer:
          "Status e rastreio de pedido — é quase sempre a campeã de volume e a mais fácil de resolver com integração ao sistema de envio.",
      },
      {
        question: "Automatizar o atendimento vai deixar minha loja robótica no Instagram Direct?",
        answer:
          "Não, se o desenho respeitar o tom da marca e escalar para humano no primeiro sinal de complexidade. A automação cobre o repetitivo; a pessoa entra onde há reclamação, negociação ou exceção.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "pos-venda-automatizado-ecommerce",
    title: "O pós-venda que a maioria das lojas ignora — e que traz o cliente de volta sozinho",
    excerpt:
      "Confirmação de entrega, avaliação, troca sem dor e recompra: como transformar o depois da venda no seu canal mais barato de faturamento.",
    category: "ecommerce",
    tags: ["e-commerce", "pós-venda", "recompra"],
    authorSlug: "ana-ferreira",
    publishedAt: "2026-06-24",
    readingTimeMinutes: 13,
    segment: "ecommerce",
    persona: "Dono ou gestor de loja online que só olha para a primeira venda",
    searchIntent: "Automatizar o pós-venda de um e-commerce para gerar recompra e avaliações",
    mainProblem:
      "A loja comemora a venda e some: sem pós-venda, o cliente não avalia, não troca sem atrito e não volta.",
    commercialGoal: "Fundo de funil por segmento: converter e-commerces.",
    keywords: [
      "pós-venda e-commerce",
      "automação de pós-venda",
      "recompra loja online",
      "avaliação pós-venda automática",
    ],
    internalLinks: [
      { href: "atendimento-automatico-ecommerce", label: "Atendimento que não escala" },
      { href: "recuperacao-carrinho-abandonado", label: "Recuperar carrinho abandonado" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
      { href: "/solucoes/ecommerce", label: "Soluções para e-commerce" },
    ],
    faq: [
      {
        question: "Pós-venda automatizado não parece frio para o cliente?",
        answer:
          "O frio é o silêncio depois que o dinheiro entrou. Uma mensagem no tom certo, confirmando a entrega e perguntando se está tudo bem, é percebida como cuidado — e abre a porta para avaliação e recompra.",
      },
      {
        question: "Quanto tempo depois da entrega devo pedir a avaliação?",
        answer:
          "Depois de o cliente ter usado o produto, não no dia da entrega. Para a maioria das categorias, de 3 a 7 dias após a entrega confirmada é a janela que gera avaliação honesta e positiva.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "agendamento-automatico-visitas",
    title: "Deixe o cliente escolher o horário da visita — e veja quantas visitas a mais acontecem",
    excerpt:
      "O impacto real de tirar o corretor do meio da marcação de horário: menos atrito, mais visitas, mais propostas.",
    category: "imobiliarias",
    tags: ["imobiliárias", "agendamento", "conversão"],
    authorSlug: "ana-ferreira",
    publishedAt: "2026-05-13",
    readingTimeMinutes: 12,
    segment: "imobiliarias",
    persona: "Diretor comercial ou dono de imobiliária",
    searchIntent: "Agendar visitas de imóveis automaticamente",
    mainProblem:
      "Marcar visita vira uma novela de idas e vindas e muitos leads desistem no meio.",
    commercialGoal: "Fundo de funil por segmento: converter imobiliárias.",
    keywords: [
      "agendamento automático de visitas",
      "agendar visita imóvel online",
      "automatizar visita corretor",
      "conversão de visitas imobiliária",
    ],
    internalLinks: [
      { href: "responder-leads-imobiliarios-rapido", label: "Responder leads em segundos" },
      { href: "/solucoes/imobiliarias", label: "Soluções para imobiliárias" },
    ],
    faq: [
      {
        question: "O corretor perde o controle da agenda?",
        answer:
          "Não. Ele define disponibilidade e regras; o cliente só enxerga os horários liberados. O corretor ganha tempo e para de ser gargalo da marcação.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "triagem-automatica-clinicas",
    title: "Triagem por chat em consultório pequeno: quando ajuda e quando vira barreira pro paciente",
    excerpt:
      "Um olhar honesto sobre onde a triagem automática compensa em clínicas menores — e onde ela afasta o paciente.",
    category: "clinicas",
    tags: ["clínicas", "triagem", "atendimento"],
    authorSlug: "ana-ferreira",
    publishedAt: "2026-06-10",
    readingTimeMinutes: 12,
    segment: "clinicas",
    persona: "Dono ou gestor de clínica ou consultório pequeno",
    searchIntent: "Avaliar se vale a pena usar triagem automática em clínica pequena",
    mainProblem:
      "A recepção não dá conta de qualificar cada contato, mas triagem malfeita vira obstáculo para o paciente.",
    commercialGoal: "Meio para fundo por segmento: qualificar clínicas.",
    keywords: [
      "triagem automática clínica",
      "triagem por chat consultório",
      "qualificação de paciente automática",
      "recepção automatizada clínica",
    ],
    internalLinks: [
      { href: "reduzir-faltas-consultas-clinica", label: "Reduzir faltas na agenda" },
      { href: "/solucoes/clinicas", label: "Soluções para clínicas" },
    ],
    faq: [
      {
        question: "Triagem automática é adequada para qualquer especialidade?",
        answer:
          "Não. Onde a decisão clínica precisa entrar cedo, a triagem deve só organizar o contato, nunca decidir. Ela brilha na parte administrativa: convênio, tipo de atendimento e encaixe.",
      },
    ],
    hasBody: false,
  },
  // ---------------------- Prestadores de Serviço ----------------------
  {
    slug: "agendamento-orcamento-whatsapp-prestadores",
    title: "Você virou refém do seu WhatsApp: o ping-pong de orçamento que engole o dia do prestador",
    excerpt:
      "Orçamento e agenda tocados na mão, mensagem por mensagem, roubam as horas que deveriam virar serviço executado.",
    category: "prestadores",
    tags: ["prestadores", "orçamento", "agenda"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-12-10",
    readingTimeMinutes: 13,
    segment: "prestadores",
    persona: "Dono de prestador de serviço (assistência técnica, reformas, instalações) que atende pelo próprio WhatsApp",
    searchIntent: "Automatizar orçamento e agendamento de serviços pelo WhatsApp",
    mainProblem:
      "O dono passa o dia respondendo pedido de orçamento e marcando horário no WhatsApp, e sobra pouco tempo para executar o serviço.",
    commercialGoal: "Fundo de funil por segmento: converter prestadores de serviço.",
    keywords: [
      "agendamento de serviços whatsapp",
      "orçamento automático whatsapp",
      "automatizar agenda prestador de serviço",
      "responder orçamento rápido",
    ],
    internalLinks: [
      { href: "cobranca-lembretes-automaticos-prestadores", label: "Cobrança e lembretes automáticos" },
      { href: "fluxo-atendimento-whatsapp", label: "Fluxo de atendimento no WhatsApp" },
      { href: "/solucoes/prestadores-de-servico", label: "Soluções para prestadores" },
    ],
    faq: [
      {
        question: "Dá para automatizar orçamento se cada serviço é diferente?",
        answer:
          "Dá para automatizar a coleta: o que precisa ser feito, onde, fotos, urgência. A automação organiza tudo e já agenda a visita técnica ou entrega o valor quando o serviço é padronizável. O cálculo complexo continua com você, mas sem o ping-pong.",
      },
      {
        question: "O cliente não prefere falar com uma pessoa?",
        answer:
          "O cliente quer resposta rápida e um horário marcado. Se a automação resolve isso em minutos, à noite ou no fim de semana, ele prefere isso a esperar você sair de baixo de uma pia para responder.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "cobranca-lembretes-automaticos-prestadores",
    title: "O serviço foi entregue, o pagamento não: como parar de correr atrás de quem te deve",
    excerpt:
      "Cobrança manual, lembrete que você esquece de mandar e recibo no fim do mês: o dinheiro do prestador que fica preso na inadimplência silenciosa.",
    category: "prestadores",
    tags: ["prestadores", "cobrança", "financeiro"],
    authorSlug: "equipe-criv",
    publishedAt: "2026-03-11",
    readingTimeMinutes: 12,
    segment: "prestadores",
    persona: "Dono de prestador de serviço que entrega o trabalho mas trava na hora de receber",
    searchIntent: "Automatizar cobrança e lembretes de pagamento de serviços",
    mainProblem:
      "O prestador entrega o serviço e depois precisa cobrar na unha, mandando PIX e lembrete manual — quando lembra —, e a inadimplência cresce.",
    commercialGoal: "Fundo de funil por segmento: converter prestadores de serviço.",
    keywords: [
      "cobrança automática de clientes",
      "lembrete de pagamento automático",
      "reduzir inadimplência prestador",
      "cobrar cliente sem constrangimento",
    ],
    internalLinks: [
      { href: "agendamento-orcamento-whatsapp-prestadores", label: "Orçamento e agenda no WhatsApp" },
      { href: "medir-roi-automacao", label: "Como medir o ROI" },
      { href: "/solucoes/prestadores-de-servico", label: "Soluções para prestadores" },
    ],
    faq: [
      {
        question: "Cobrança automática não fica agressiva com o cliente?",
        answer:
          "Ao contrário. A régua automática é educada, previsível e no tom certo — lembrete antes do vencimento, aviso no dia, follow-up gentil depois. O que constrange é a cobrança emocional feita na correria, ou a ausência dela até virar dívida velha.",
      },
      {
        question: "Preciso trocar minha maquininha ou meu banco?",
        answer:
          "Não. A automação cuida do lembrete, do envio do PIX ou link de pagamento e do acompanhamento. Ela se encaixa no meio de pagamento que você já usa.",
      },
    ],
    hasBody: true,
  },
  // -------------------------- Restaurantes --------------------------
  {
    slug: "pedidos-whatsapp-delivery-restaurantes",
    title: "Pedido errado, atendente sobrecarregado e a taxa do app comendo sua margem",
    excerpt:
      "Anotar pedido de delivery na mão pelo WhatsApp em plena sexta à noite é onde o restaurante perde dinheiro, cliente e paciência.",
    category: "restaurantes",
    tags: ["restaurantes", "delivery", "pedidos"],
    authorSlug: "ana-ferreira",
    publishedAt: "2026-07-08",
    readingTimeMinutes: 13,
    segment: "restaurantes",
    persona: "Dono ou gerente de restaurante que recebe pedidos de delivery pelo WhatsApp",
    searchIntent: "Automatizar pedidos de delivery pelo WhatsApp em restaurante",
    mainProblem:
      "No pico da noite, o restaurante anota pedido de delivery no WhatsApp na correria, erra, atrasa e ainda paga taxa alta para os apps.",
    commercialGoal: "Fundo de funil por segmento: converter restaurantes.",
    keywords: [
      "pedidos delivery whatsapp",
      "automatizar pedido restaurante",
      "cardápio digital whatsapp",
      "fugir da taxa dos apps de delivery",
    ],
    internalLinks: [
      { href: "reservas-fila-confirmacao-restaurantes", label: "Reservas, fila e confirmação" },
      { href: "automacao-whatsapp-o-que-pode", label: "O que pode na automação de WhatsApp" },
      { href: "/solucoes/restaurantes", label: "Soluções para restaurantes" },
    ],
    faq: [
      {
        question: "Isso substitui o iFood?",
        answer:
          "Não precisa substituir — pode reduzir a dependência. Ter um canal próprio de pedidos no WhatsApp, com cardápio e checkout automáticos, faz o cliente recorrente pedir direto com você, sem a taxa do app corroendo a margem.",
      },
      {
        question: "Como fica no pico da sexta à noite?",
        answer:
          "É justamente quando mais ajuda. A automação recebe o pedido, confirma os itens, calcula o total com a taxa de entrega e organiza tudo para a cozinha — sem depender de um atendente digitando no meio do caos.",
      },
    ],
    hasBody: true,
  },
  {
    slug: "reservas-fila-confirmacao-restaurantes",
    title: "Mesa vazia na reserva e fila sem controle: o salão que perde giro por falta de processo",
    excerpt:
      "Reserva anotada no caderno, no-show que ninguém confirmou e fila de espera gerida no grito: quanto o seu salão perde por mesa mal girada.",
    category: "restaurantes",
    tags: ["restaurantes", "reservas", "salão"],
    authorSlug: "fabio-criv",
    publishedAt: "2026-07-22",
    readingTimeMinutes: 12,
    segment: "restaurantes",
    persona: "Dono ou gerente de restaurante com salão, reservas e fila em horário de pico",
    searchIntent: "Automatizar reservas, confirmação e fila de espera de restaurante",
    mainProblem:
      "Reservas viram no-show porque ninguém confirma, e a fila de espera é gerida no improviso, fazendo o salão girar menos mesas do que poderia.",
    commercialGoal: "Fundo de funil por segmento: converter restaurantes.",
    keywords: [
      "reserva de mesa automática",
      "confirmação de reserva restaurante",
      "fila de espera restaurante",
      "reduzir no-show restaurante",
    ],
    internalLinks: [
      { href: "pedidos-whatsapp-delivery-restaurantes", label: "Pedidos por WhatsApp e delivery" },
      { href: "reduzir-faltas-consultas-clinica", label: "Como reduzir faltas (no-show)" },
      { href: "/solucoes/restaurantes", label: "Soluções para restaurantes" },
    ],
    faq: [
      {
        question: "Confirmação automática de reserva reduz mesmo o no-show?",
        answer:
          "Sim. Uma confirmação no dia, com opção de cancelar em um toque, libera a mesa a tempo de entrar quem está na fila. O no-show cai e o salão gira mais no horário nobre.",
      },
      {
        question: "Restaurante pequeno precisa de gestão de fila?",
        answer:
          "Se há espera no fim de semana, precisa. Avisar o cliente por WhatsApp quando a mesa está pronta — em vez de mantê-lo aglomerado na porta — melhora a experiência e acelera o giro.",
      },
    ],
    hasBody: false,
  },
  {
    slug: "inteligencia-operacional-pmes",
    title: "Inteligência Operacional: o que separa a PME que escala da que só corre mais rápido",
    excerpt:
      "Automação isolada resolve uma tarefa. Inteligência Operacional resolve a empresa — o método por trás de todo trabalho da CRIV, explicado do zero.",
    category: "processos",
    tags: ["inteligência operacional", "método", "pilar"],
    authorSlug: "fabio-criv",
    publishedAt: "2025-06-10",
    readingTimeMinutes: 16,
    persona: "Dono ou sócio de PME decidindo como estruturar a operação para crescer",
    searchIntent: "Entender o que é Inteligência Operacional e por que é diferente de automatizar tarefas soltas",
    mainProblem:
      "Empresas empilham ferramentas e automações pontuais sem method — e continuam operando no apagar incêndio, só que mais rápido.",
    commercialGoal:
      "Artigo pilar: ancorar o posicionamento da CRIV e linkar para todos os artigos de segmento.",
    keywords: [
      "inteligência operacional",
      "o que é inteligência operacional",
      "automação para pequenas e médias empresas",
      "método de automação PME",
    ],
    internalLinks: [
      { href: "reduzir-faltas-consultas-clinica", label: "Clínicas: reduzir faltas em consultas" },
      { href: "automatizar-coleta-documentos-contabilidade", label: "Contabilidade: coleta de documentos" },
      { href: "responder-leads-imobiliarios-rapido", label: "Imobiliárias: resposta rápida a leads" },
      { href: "recuperacao-carrinho-abandonado", label: "E-commerce: carrinho abandonado" },
      { href: "atendimento-automatico-ecommerce", label: "E-commerce: atendimento que não escala" },
      { href: "agendamento-orcamento-whatsapp-prestadores", label: "Prestadores: agenda e orçamento por WhatsApp" },
      { href: "pedidos-whatsapp-delivery-restaurantes", label: "Restaurantes: pedidos por WhatsApp e delivery" },
      { href: "/diagnostico", label: "Diagnóstico gratuito de operação" },
    ],
    faq: [
      {
        question: "Inteligência Operacional é o mesmo que automação?",
        answer:
          "Automação é uma ferramenta dentro da Inteligência Operacional. O método vem antes: mapear o processo real, medir onde o tempo se perde e só então decidir o que automatizar — e em que ordem.",
      },
      {
        question: "Minha empresa precisa de tecnologia nova para começar?",
        answer:
          "Na maioria dos casos não. O primeiro ganho vem de reorganizar e conectar o que você já paga — CRM, agenda, WhatsApp, planilhas — antes de comprar qualquer coisa nova.",
      },
    ],
    hasBody: true,
  },
];

export const posts: BlogPost[] = POST_SEEDS.map((seed) => ({
  slug: seed.slug,
  title: seed.title,
  excerpt: seed.excerpt,
  category: seed.category,
  tags: seed.tags,
  authorSlug: seed.authorSlug,
  publishedAt: seed.publishedAt,
  readingTimeMinutes: seed.readingTimeMinutes,
  seoDescription: seed.excerpt,
  segment: seed.segment,
  persona: seed.persona,
  searchIntent: seed.searchIntent,
  mainProblem: seed.mainProblem,
  commercialGoal: seed.commercialGoal,
  keywords: seed.keywords,
  internalLinks: seed.internalLinks,
  faq: seed.faq,
  hasBody: seed.hasBody,
  isPillar: seed.slug === "inteligencia-operacional-pmes",
  archived: !CURATED_SLUGS.includes(seed.slug),
}));
