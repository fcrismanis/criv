import type { Metadata } from "next";
import { FileText, FileSpreadsheet, FileImage } from "lucide-react";

export const metadata: Metadata = {
  title: "Documentos | CRIV",
  description: "Documentos e contratos internos CRIV. Dados de demonstração.",
};

type DocumentoMock = {
  id: string;
  nome: string;
  tipo: "contrato" | "planilha" | "arte";
  cliente: string;
  data: string;
};

const icones: Record<DocumentoMock["tipo"], typeof FileText> = {
  contrato: FileText,
  planilha: FileSpreadsheet,
  arte: FileImage,
};

const documentos: DocumentoMock[] = [
  { id: "doc-1", nome: "Contrato de Prestação — Loja Boa Vista", tipo: "contrato", cliente: "Loja Boa Vista", data: "15/06/2026" },
  { id: "doc-2", nome: "Proposta Comercial — Clínica Vitalis", tipo: "planilha", cliente: "Clínica Vitalis", data: "20/06/2026" },
  { id: "doc-3", nome: "Identidade Visual — Studio Neon", tipo: "arte", cliente: "Studio Neon", data: "22/06/2026" },
  { id: "doc-4", nome: "Termo de Confidencialidade — Prado Contabilidade", tipo: "contrato", cliente: "Prado Contabilidade", data: "25/06/2026" },
];

export default function DocumentosPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="tracking-display text-3xl font-semibold sm:text-4xl">Documentos</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
        Contratos, propostas e artes de clientes. Dados de demonstração — sem persistência.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {documentos.map((doc) => {
          const Icone = icones[doc.tipo];
          return (
            <div
              key={doc.id}
              className="flex items-center gap-4 rounded-lg border border-border p-4"
            >
              <Icone className="size-8 shrink-0 text-muted-foreground" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{doc.nome}</p>
                <p className="text-xs text-muted-foreground">{doc.cliente} · {doc.data}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
