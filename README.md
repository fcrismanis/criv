# CRIV

Site institucional da **CRIV** — empresa brasileira de tecnologia especializada em Agentes de IA, Automação Inteligente e Inteligência Operacional para pequenas e médias empresas.

CRIV constrói colaboradores digitais: workflows, integrações e agentes que assumem tarefas repetitivas. Não é agência, software house tradicional nem consultoria tradicional.

- **Domínio:** [criv.tech](https://criv.tech)
- **Contato:** contato@criv.tech
- **Identidade visual:** ver [BRAND.md](BRAND.md) (conceito **Flow Graph**)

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
