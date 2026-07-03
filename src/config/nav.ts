export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "Soluções", href: "/solucoes" },
  { label: "Como Funciona", href: "/como-funciona" },
  { label: "Insights", href: "/blog" },
  { label: "Sobre", href: "/sobre" },
];

export const ctaItem: NavItem = { label: "Diagnóstico Gratuito", href: "/diagnostico" };
