import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Cache Components (PPR): static shell by default.
  // Mark cached data/UI with 'use cache'; wrap runtime-dynamic
  // parts (cookies/headers/searchParams) in <Suspense>, or build fails.
  cacheComponents: true,
  // Permite importar o corpo dos artigos como .mdx (src/content/blog/*.mdx).
  pageExtensions: ["ts", "tsx", "js", "jsx", "mdx"],
  turbopack: {
    root: __dirname,
  },
};

// Sem remark/rehype baseados em função (Turbopack não serializa funções JS).
// Toda estrutura rica (boxes, checklists, tabelas) vem de componentes React
// registrados em src/mdx-components.tsx.
const withMDX = createMDX({});

export default withMDX(nextConfig);
