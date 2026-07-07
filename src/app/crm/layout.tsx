"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const tabs = [
  { label: "Dashboard", href: "/crm" },
  { label: "Projetos", href: "/crm/projetos" },
  { label: "Roadmap", href: "/crm/roadmap" },
  { label: "Relatórios", href: "/crm/relatorios" },
  { label: "Documentos", href: "/crm/documentos" },
  { label: "Treinamentos", href: "/crm/treinamentos" },
  { label: "Chamados", href: "/crm/chamados" },
  { label: "Diagnóstico", href: "/crm/diagnostico" },
];

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="bg-background">
      <div className="border-b border-border bg-secondary/20">
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
          {tabs.map((tab) => {
            const active = tab.href === "/crm" ? pathname === "/crm" : pathname.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "whitespace-nowrap border-b-2 px-3 py-3 text-sm font-medium transition-colors",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
          <a
            href="https://mail.hostinger.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto whitespace-nowrap border-b-2 border-transparent px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Webmail
          </a>
        </nav>
      </div>
      {children}
    </div>
  );
}
