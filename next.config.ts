import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components (PPR): static shell by default.
  // Mark cached data/UI with 'use cache'; wrap runtime-dynamic
  // parts (cookies/headers/searchParams) in <Suspense>, or build fails.
  cacheComponents: true,
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
