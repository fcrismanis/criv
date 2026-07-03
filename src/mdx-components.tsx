import type { MDXComponents } from "mdx/types";

import {
  AntesDepois,
  Callout,
  Cena,
  Checklist,
  ComoCriv,
  Custo,
  Fluxo,
  Leitura,
  ProximoPasso,
} from "@/components/blog/mdx-elements";

/**
 * Componentes globais para todo MDX do projeto.
 *
 * - Overrides de elementos nativos (h2, p, ul...) = tipografia da marca CRIV,
 *   sem depender do plugin @tailwindcss/typography.
 * - Componentes de conteúdo (Cena, Custo, ComoCriv...) ficam disponíveis
 *   em qualquer artigo sem import explícito.
 */
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-14 scroll-mt-24 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 text-xl font-semibold tracking-tight text-foreground">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="mt-8 text-base font-semibold text-foreground">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">{children}</p>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className="font-medium text-electric underline-offset-4 hover:underline"
    >
      {children}
    </a>
  ),
  ul: ({ children }) => (
    <ul className="mt-5 space-y-2 pl-5 text-[17px] leading-relaxed text-muted-foreground marker:text-electric [&>li]:list-disc">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 space-y-2 pl-5 text-[17px] leading-relaxed text-muted-foreground marker:text-muted-foreground [&>li]:list-decimal">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 border-l-2 border-electric/50 pl-5 text-lg italic leading-relaxed text-foreground/80">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-12 border-border" />,
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-border bg-card px-4 py-3 font-semibold text-foreground">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border px-4 py-3 text-muted-foreground">{children}</td>
  ),
  // Blocos de conteúdo CRIV.
  Cena,
  Custo,
  Fluxo,
  AntesDepois,
  Checklist,
  ComoCriv,
  Callout,
  ProximoPasso,
  Leitura,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
