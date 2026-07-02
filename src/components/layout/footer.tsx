import Link from "next/link";

import { siteConfig } from "@/config/site";

const solutionLinks = [
  { label: "Todas as Soluções", href: "/solucoes" },
  { label: "Clínicas", href: "/solucoes/clinicas" },
  { label: "E-commerce", href: "/solucoes/ecommerce" },
  { label: "Diagnóstico Gratuito", href: "/diagnostico" },
];

const companyLinks = [
  { label: "Sobre", href: "/sobre" },
  { label: "Como Funciona", href: "/como-funciona" },
  { label: "Blog", href: "/blog" },
];

const legalLinks = [
  { label: "Termos de Uso", href: "/termos" },
  { label: "Política de Privacidade", href: "/privacidade" },
];

const YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Soluções</h3>
            <ul className="mt-4 space-y-3">
              {solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Empresa</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Legal</h3>
            <ul className="mt-4 space-y-3">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {siteConfig.name}. CNPJ 00.000.000/0001-00
          </p>
          <p>São Paulo, Brasil</p>
          <a
            href="mailto:contato@volfe.com.br"
            className="transition-colors hover:text-foreground"
          >
            contato@volfe.com.br
          </a>
        </div>
      </div>
    </footer>
  );
}
