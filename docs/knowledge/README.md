# docs/knowledge/ — base de conhecimento CRIV

Referência técnica/domínio por tópico. Diferente de [docs/prompts/](../prompts/README.md)
(prompts de agente) e [docs/backend/](../backend/README.md) (config de integração
deste projeto) — aqui vive conhecimento geral que time e agentes puxam pra
decisão técnica ou de conteúdo, não amarrado a 1 projeto só.

## Tópicos

| Pasta | Cobre |
|---|---|
| [nextjs/](nextjs/README.md) | Next.js — versão usada no projeto, breaking changes, padrões |
| [react/](react/README.md) | React — padrões de componente, hooks, performance |
| [openai/](openai/README.md) | OpenAI API — modelos, custo, uso no CRIV (Hermes etc) |
| [supabase/](supabase/README.md) | Supabase — DB, auth, storage, edge functions |
| [prompt-engineering/](prompt-engineering/README.md) | Técnicas de prompt — ligado a [docs/prompts/](../prompts/README.md) |
| [seo/](seo/README.md) | SEO técnico + conteúdo (blog CRIV, metadados) |
| [ux/](ux/README.md) | UX/UI — heurísticas, padrões de conversão |
| [automacao/](automacao/README.md) | Automação de processo — ligado a [docs/automacoes/](../automacoes/) |
| [consultoria/](consultoria/README.md) | Metodologia de consultoria/diagnóstico CRIV |
| [templates/](templates/README.md) | Templates reutilizáveis (doc, e-mail, proposta, checklist) |

## Regra de uso

- Arquivo por tópico específico dentro de cada pasta (ex: `nextjs/app-router.md`, não tudo em 1 README gigante).
- `README.md` de cada pasta = índice + links, nunca conteúdo extenso direto.
- Se conteúdo já existe em pasta específica do projeto (ex: `docs/backend/openai.md` pra config real do CRIV), aqui fica só conhecimento geral + link cruzado — não duplicar.
- Fonte de verdade sobre versão real usada no projeto: `package.json` + [AGENTS.md](../../AGENTS.md), nunca assumir da memória do modelo (ver aviso "NOT the Next.js you know" em AGENTS.md).
