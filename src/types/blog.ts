export type BlogAuthor = {
  slug: string;
  name: string;
  role: string;
};

export type BlogCategory = {
  slug: string;
  label: string;
  /** Tipo de categoria: tema transversal ou segmento de mercado. */
  kind: "tema" | "segmento";
  /** Descrição usada no topo da página de categoria e nos metadados. */
  description: string;
};

export type BlogFaqItem = {
  question: string;
  answer: string;
};

export type BlogInternalLink = {
  /** Slug de outro artigo (link entre artigos) ou rota interna do site. */
  href: string;
  label: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  authorSlug: string;
  publishedAt: string;
  readingTimeMinutes: number;
  seoDescription: string;

  // --- Camada editorial / comercial ---
  /** Segmento de mercado que o artigo atende (para "escrito por quem viveu o mercado"). */
  segment?: string;
  /** Persona-alvo: quem lê e decide. */
  persona: string;
  /** Intenção de busca principal. */
  searchIntent: string;
  /** Dor operacional central que o artigo destrava. */
  mainProblem: string;
  /** Objetivo comercial do artigo dentro do funil. */
  commercialGoal: string;
  /** Palavras-chave para SEO e metadados. */
  keywords: string[];
  /** Links internos sugeridos (site + entre artigos). */
  internalLinks: BlogInternalLink[];
  /** Perguntas frequentes — renderizadas na página e no JSON-LD (FAQPage). */
  faq: BlogFaqItem[];
  /** true quando existe corpo em src/content/blog/{slug}.mdx. */
  hasBody: boolean;
  /** Artigo pilar — destaque principal da biblioteca de Insights. */
  isPillar?: boolean;
  /**
   * Arquivado: sai da biblioteca curada (listagem, preview, categoria),
   * mas a URL continua acessível e indexada — não é exclusão.
   */
  archived?: boolean;
};
