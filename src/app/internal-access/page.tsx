import type { Metadata } from "next";

import { InternalAccessGate } from "@/components/internal/internal-access-gate";

export const metadata: Metadata = {
  title: "Acesso interno",
  robots: { index: false, follow: false },
};

/**
 * Renderizada via rewrite do Proxy (`src/proxy.ts`) — a URL na barra do
 * navegador continua sendo a rota interna original (/crm, /janaina,
 * /control), não `/internal-access`.
 */
export default function InternalAccessPage() {
  return <InternalAccessGate />;
}
