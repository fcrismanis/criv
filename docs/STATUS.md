# STATUS.md — Auditoria CRIV (2026-07-03)

Snapshot pré-integrações reais. Sem mudança funcional feita aqui, só mapeamento.

## 1. Arquitetura atual

- Next.js 16.2.9 (App Router, Turbopack, Cache Components ativo), React 19.2.4, TS 5, Tailwind 4.
- Zero backend real: sem `src/app/api/*`, sem `process.env` usado no código, sem client de DB/CMS/email nas deps (`package.json` só tem UI libs: radix-slot, cva, clsx, tailwind-merge, lucide, mdx).
- Todo dado dinâmico é mock local: arrays hardcoded em page.tsx (CRM), `src/config/*.ts` (diagnóstico, segments, institucional, blog, nav, site, how-it-works), MDX em `src/content/` (blog + toolkits).
- Estado client: `src/lib/diagnostico-store.ts` (store custom via `useSyncExternalStore`, só memória, sem persistência).
- Build gera 87 rotas estáticas/PPR, nenhuma dinâmica real (sitemap é `ƒ` só por gerar XML on-demand).

## 2. Páginas existentes (`src/app`)

| Rota | Propósito | Dado |
|---|---|---|
| `/` | Home institucional | estático |
| `/solucoes` + 6 segmentos (clinicas, ecommerce, contabilidade, imobiliarias, prestadores-de-servico, restaurantes) | landing por segmento | `config/segments.ts` |
| `/como-funciona` | explica metodologia de venda/onboarding | `config/how-it-works.ts` |
| `/metodologia` | metodologia CRIV (institucional) | estático + link p/ CRM/Hermes |
| `/diagnostico`, `/diagnostico/chat`, `/diagnostico/resultado` | fluxo diagnóstico simulado (chat fake) | `config/diagnostico.ts`, `lib/diagnostico-store.ts`, `lib/diagnostico-result.ts` |
| `/agendar` | CTA agendar conversa comercial | `PlaceholderPage` — under construction |
| `/contato` | formulário contato (sem submit real) | `PlaceholderPage` — under construction |
| `/blog`, `/blog/[slug]`, `/blog/categoria/[category]` | blog institucional | MDX em `src/content/blog` |
| `/toolkits`, `/toolkits/[slug]` | biblioteca de toolkits (MDX) | MDX em `src/content/toolkits` |
| `/portfolio` | cases/portfólio | estático |
| `/apresentacao` | apresentação institucional (deck web) | `config/institucional.ts` |
| `/crm` | **demo visual** de CRM operacional (pipeline Lead→Sucesso) | arrays mock direto no page.tsx |
| `/hermes` | página institucional apresentando agente Hermes | estático — **não é interface funcional**, é vitrine |
| `/automacoes` | catálogo de automações oferecidas | estático |
| `/sobre` | sobre a CRIV | estático, conteúdo real |
| `/cookies`, `/privacidade`, `/termos` | legal | `PlaceholderPage` — under construction |
| `/sitemap.ts`, `/robots.ts` | SEO | gerado |

Nenhuma dessas usa API route, fetch externo, ou env var.

**Placeholders:** `src/components/placeholder-page.tsx` é usado por `/agendar`, `/contato`, `/cookies`, `/privacidade`, `/termos` e `not-found.tsx` — 6 rotas ainda "em construção" via componente genérico, não conteúdo real. `/sobre` e `/como-funciona` **não** são placeholder, têm conteúdo próprio.

## 3. Navegação — achado importante

`config/nav.ts` (nav principal) só lista: Soluções, Como Funciona, Insights, Sobre + CTA Diagnóstico.
Footer (`components/layout/footer.tsx`) cobre: soluções, sobre, portfólio, como-funciona, blog, toolkits, apresentação, metodologia, diagnóstico, termos, privacidade.

**Órfãs de navegação primária:** `/crm`, `/hermes`, `/automacoes`, `/agendar` não aparecem em nav nem footer. Só alcançáveis via link direto dentro de `/apresentacao`, `/metodologia`, CTA em `diagnostico-resultado.tsx`, ou sitemap. Provável intencional (páginas semi-internas/demo), mas confirmar com stakeholder antes de linkar ou remover.

## 4. Documentação existente (`docs/`)

Já existia antes desta auditoria, bastante completa:

- `docs/hermes/` — 15 arquivos numerados (persona, objetivo, fluxo, prompts, memória, regras, classificação, resumo executivo, roadmap, futuro, score operacional, playbooks, templates, checklists, diagramas) + `PROMPT_MASTER.md` + `PROMPTS/` (5 prompts modulares). **Status explícito no README: v1 = só documentação/arquitetura, sem LLM real, sem persistência real.**
- `docs/crm/` — modelo de dados conceitual, 16 arquivos: lead, oportunidade, cliente, projeto, tarefas, status, pipeline, histórico, dashboard, agenda, kpis, métricas, reuniões, implantação, sucesso, customer-success.
- `docs/criv-os/` — "sistema operacional" da empresa: convenções + 13 pastas de categoria (`01_empresa` … `99_archive`), maioria só `.gitkeep` (esqueleto, sem conteúdo ainda) + `_templates/` com templates prontos (SOP, decisão, proposta, cliente, projeto, diagnóstico, experimento, reunião, checklist entrega, agente).
- `docs/toolkits/` — conteúdo fonte dos toolkits (10 arquivos .md, espelham/alimentam o MDX em `src/content/toolkits`).
- `docs/automacoes/` — README + template de automação.
- `docs/comercial-janaina/` — playbook comercial completo (fluxo atendimento, roteiro reunião, checklist descoberta, mapa processos, matriz impacto/esforço, análise ROI, critérios priorização, modelo proposta, roadmap 30-60-90, follow-up).
- `docs/blog-estrategia.md`, `docs/apresentacao-institucional.md` — estratégia de conteúdo/apresentação.

Boa cobertura estratégica/conceitual; falta doc técnica de arquitetura de código (este STATUS.md cobre a lacuna agora).

## 5. Toolkits

Duplo: MDX renderizado (`src/content/toolkits/*.mdx`, 10 arquivos) + fonte/rascunho em `docs/toolkits/*.md` (10 arquivos, nomes batem 1:1). Página `/toolkits` lista via `src/lib` + config, `/toolkits/[slug]` renderiza MDX com `mdx-components.tsx`.

## 6. CRM

`/crm` = página única, dado 100% hardcoded no próprio `page.tsx` (stages, leads, opportunities, timeline, activity — tudo array literal, sem import de arquivo de dados separado). Componentes de apresentação em `src/components/crm/` (lead-card, stage-card, opportunity-card, score-card, timeline, activity) — puros, recebem mock via props, sem lógica de fetch. `docs/crm/*.md` define modelo de dados conceitual (schema em prosa) que ainda não bate 1:1 com os types usados no componente (`LeadMock`, `StageMock`, etc. são ad-hoc, não derivados dos docs).

## 7. Hermes

Confirmado pelo próprio `docs/hermes/README.md`: v1 é só doc + persona + prompts. `/hermes` é vitrine institucional (`src/app/hermes/page.tsx`), **não** interface de agente. Sem integração com `src/components/diagnostico/` (chat fake do diagnóstico é fluxo separado, não usa prompts do Hermes ainda). Nenhuma chamada LLM real em nenhum lugar do código.

## 8. Metodologia

`/metodologia` — página institucional apresentando processo CRIV, linka para `/crm` e `/hermes` como prova de conceito. Conteúdo estático, sem dado dinâmico.

## 9. CRIV OS

Esqueleto de "sistema operacional" da empresa em `docs/criv-os/`: 13 categorias numeradas, quase todas vazias (só `.gitkeep`), + templates prontos. Não tem contraparte em código/app — é puramente doc/processo interno, não uma feature do site.

## 10. Insights (Blog)

`/blog` + `/blog/[slug]` + `/blog/categoria/[category]`. Fonte: `src/content/blog/*.mdx` (10 posts), config em `src/config/blog.ts` (1255 linhas — categorias, metadata, listagem), lógica em `src/lib/blog.ts`. Renderiza via `mdx-components.tsx` + `components/blog/mdx-elements.tsx`. Sem CMS, tudo MDX versionado no repo.

## 11. Componentes (`src/components`)

- `brand/` — logo e identidade visual.
- `layout/` — header/site-chrome, footer, nav.
- `sections/` — blocos de home (hero, social-proof, blog-preview, system-pulse, etc).
- `blog/` — blog-hero, category-nav, post-card, post-cover, mdx-elements, newsletter.
- `crm/` — cards de pipeline (mock-driven, ver §6).
- `diagnostico/` — agent-chat, diagnostic-input, diagnostico-resultado (chat fake, delay artificial `PROCESSING_DELAY_MS = 3200` simula "processando").
- `institucional/`, `apresentacao/` — 1 arquivo cada, suportam páginas `/metodologia`-adjacent e `/apresentacao`.
- `segments/` — `segment-landing.tsx`, template genérico usado pelos 6 `/solucoes/*`.
- `ui/` — primitives (input, etc).

Nenhuma duplicação real encontrada entre componentes (hero de home vs blog-hero servem páginas diferentes, não são cópias).

## 12. Backend / mocks

Resumo: **não existe backend**. Tudo abaixo é mock/estático:
- Diagnóstico: `lib/diagnostico-store.ts` (state client-only) + `lib/diagnostico-result.ts` (cálculo de resultado local) + delay artificial simulando processamento.
- CRM: arrays literais no page.tsx.
- Blog/Toolkits: MDX no repo.
- Contato/Agendar: sem submit real (nenhum POST, sem API route, sem serviço de email configurado apesar de `siteConfig.emails` já definir endereços por contexto).

## 13. Integrações pendentes

- Envio de e-mail real (Resend citado em `AGENTS.md` como planejado, **não implementado**) — `contato@`, `comercial@`, `suporte@`, `financeiro@`, `no-reply@criv.dev` já mapeados em `src/config/site.ts` mas nenhum código dispara envio.
- LLM real pro Hermes (prompts prontos em `docs/hermes/`, zero chamada de API).
- Persistência real do diagnóstico (hoje só state em memória do browser, perde ao fechar aba).
- CRM real (hoje só demo visual, sem DB, sem CRUD).
- Agendamento real em `/agendar` (hoje só CTA, sem calendário/booking integrado).
- Analytics (nenhuma lib configurada).

## 14. Riscos

- **Rotas órfãs de nav** (§3): risco de usuário/cliente achar que `/crm` e `/hermes` são produtos funcionais — são vitrine. Considerar disclaimer visual ou copy mais clara antes de divulgar link direto.
- **Diagnóstico sem persistência**: lead perde progresso se fechar aba — se isso já é usado comercialmente, perda de dado de lead é risco real de negócio.
- **`docs/crm/` vs componentes CRM dessincronizados**: schema conceitual nos docs não é fonte única de verdade do type usado no componente — ao implementar CRM real, decidir qual vira contrato.
- **`docs/criv-os/` maioria vazio**: risco de dar falsa sensação de "sistema operacional" pronto quando é só esqueleto de pastas.
- Nenhum risco de segurança novo identificado (não há input indo pra backend real ainda).

## 15. Duplicações

- Toolkits: conteúdo espelhado em `docs/toolkits/*.md` (fonte/rascunho) e `src/content/toolkits/*.mdx` (publicado) — mesmo nome de arquivo, arquivos diferentes. Não é bug, mas manter sincronizado é responsabilidade manual.
- Nenhuma duplicação de componente de código encontrada.

## 16. Arquivos órfãos

Nenhum arquivo de código morto identificado nesta auditoria (checagem por amostragem de imports não achou candidato). `docs/criv-os/*/.gitkeep` são placeholders intencionais de estrutura, não órfãos.

## 17. TODOs encontrados

**Nenhum comentário `TODO`/`FIXME` literal no código-fonte** (`grep -rn "TODO\|FIXME" src` retornou vazio). Ocorrências de "mock"/"placeholder" nos arquivos são majoritariamente atributos `placeholder=` de inputs de formulário, não markers de trabalho pendente.

## 18. Checks rodados

- `npm run lint` → limpo, sem warning/erro.
- `npm run build` → sucesso, 87 rotas geradas (estático + PPR), TypeScript ok, sem erro.

Nenhuma funcionalidade alterada nesta auditoria.
