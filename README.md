# CRIV

**CRIV Tecnologia** — Automação inteligente para empresas brasileiras.

Site institucional da **CRIV** — empresa brasileira de tecnologia especializada em Agentes de IA, Automação Inteligente e Inteligência Operacional para pequenas e médias empresas.

CRIV constrói colaboradores digitais: workflows, integrações e agentes que assumem tarefas repetitivas. Não é agência, software house tradicional nem consultoria tradicional.

- **Domínio:** [criv.dev](https://criv.dev)
- **Contato:** contato@criv.dev
- **Identidade visual:** ver [BRAND.md](BRAND.md) (conceito **Flow Graph**)

## E-mails oficiais

Fonte centralizada em [`src/config/site.ts`](src/config/site.ts) (`siteConfig.emails`).

| E-mail | Display name | Quando usar |
| --- | --- | --- |
| `contato@criv.dev` | CRIV Tecnologia | Contato institucional geral — footer, páginas legais, metadados |
| `comercial@criv.dev` | Equipe Comercial CRIV | Vendas, propostas, diagnóstico, agendar conversa, CTAs comerciais |
| `suporte@criv.dev` | Suporte CRIV | Suporte, dúvidas técnicas, atendimento ao cliente, futuro Hermes |
| `financeiro@criv.dev` | Financeiro CRIV | Cobrança, pagamentos, notas fiscais, contratos |
| `no-reply@criv.dev` | CRIV Tecnologia | E-mails automáticos (diagnóstico, confirmações, templates Resend) |

> Envio real de e-mail (Resend) ainda não implementado — automações sairão de `no-reply@criv.dev`.

## Stack

- [Next.js](https://nextjs.org) (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- [Geist](https://vercel.com/font) (sans + mono)

## Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Outros scripts:

```bash
npm run build   # build de produção
npm run start   # servir build
npm run lint    # eslint
```

## Estrutura

```
src/
  app/         # rotas (App Router) e metadata
  components/  # brand, layout, sections, blog, diagnostico
  config/      # site, blog, diagnostico
branding/      # logos e favicons oficiais (SVG)
public/        # assets estáticos (og-image, ícones)
```

## Deploy

Deploy na [Vercel](https://vercel.com). O metadata (Open Graph, Twitter Cards, canonical) é derivado de [`src/config/site.ts`](src/config/site.ts).
