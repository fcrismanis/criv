# Estratégia de conteúdo — Blog CRIV

> Posicionamento: a CRIV não vende IA. Vende **Inteligência Operacional** — automação de
> processos, agentes de IA, eficiência, redução de custo, escala e ganho de tempo. Todo artigo
> reforça isso.

## Para quem escrevemos

Donos, sócios, CEOs, diretores, gestores e administradores de PMEs brasileiras.
**Não** escrevemos para desenvolvedores, especialistas em IA nem estudantes.

Sensação-alvo ao terminar de ler: _"Esses caras entendem exatamente como minha operação funciona."_

## Tom

Consultoria que decidiu publicar parte do que aprendeu implementando automações — não blog, não
marketing, não SEO genérico, não "texto de IA".

**Proibido** abrir artigo com: "O mundo está mudando", "A IA veio para ficar", "A automação é
importante", "O mercado está competitivo", "Neste artigo você vai aprender".

## Estrutura padrão de cada artigo

1. **Cena real** (`<Cena>`) — situação concreta em que o leitor se enxerga.
2. **Por que isso acontece** — a raiz operacional, explicação e não opinião.
3. **Quanto isso custa** (`<Custo>`) — tempo → mês → ano, sempre com número estimado.
4. **Como resolver** — princípios e boas práticas, sem vender ainda.
5. **Como a CRIV resolveria** (`<ComoCriv>`) — fluxo, automações, agentes, integrações, ROI.
6. **Antes x Depois** (`<AntesDepois>`) + **Erros que vemos todos os dias** + **Quando NÃO
   automatizar** (`<Callout>`).
7. **Checklist** (`<Checklist>`) — "o que verificar amanhã na sua empresa".
8. **Conclusão** com reflexão + **Próximo passo** (`<ProximoPasso>`) — CTA discreto.
9. **FAQ** — renderizado na página e em JSON-LD (`FAQPage`).

Tamanho-alvo: 2.500–4.000 palavras. Prioridade: 1) experiência humana, 2) autoridade, 3) SEO.

## Arquitetura técnica

- **Metadados ricos por artigo** → `src/config/blog.ts` (tipados em `src/types/blog.ts`):
  título, descrição, intenção de busca, persona, problema principal, objetivo comercial,
  palavras-chave, links internos, links entre artigos, FAQ, estimativa de leitura, segmento.
- **Corpo do artigo** → `src/content/blog/{slug}.mdx` (marcado por `hasBody: true`).
- **Blocos de conteúdo** (Cena, Custo, ComoCriv, AntesDepois, Checklist, Callout, ProximoPasso)
  → `src/components/blog/mdx-elements.tsx`, registrados globalmente em `src/mdx-components.tsx`.
- **SEO** → `generateMetadata` (keywords, canonical, OpenGraph `article`, Twitter) + JSON-LD
  `Article` + `FAQPage` na página do slug.

## Segmentação

Cada segmento parece escrito por quem viveu o mercado. **Exemplos nunca se repetem entre
segmentos.** Artigos-modelo (gold) já escritos, um por segmento distinto:

| Segmento      | Slug (gold)                                    | Ângulo |
|---------------|------------------------------------------------|--------|
| Clínicas      | `reduzir-faltas-consultas-clinica`             | Custo do no-show na agenda |
| Contabilidade | `automatizar-coleta-documentos-contabilidade`  | Cobrança de documento no fim do mês |
| Imobiliárias  | `responder-leads-imobiliarios-rapido`          | Velocidade da 1ª resposta ao lead |
| E-commerce    | `recuperacao-carrinho-abandonado`              | Recuperar venda no checkout (frete/PIX) |
| E-commerce    | `atendimento-automatico-ecommerce`             | "Cadê meu pedido?" + Instagram Direct |
| E-commerce    | `pos-venda-automatizado-ecommerce`             | Recompra, avaliação e troca sem atrito |

## Plano editorial — 23 artigos (18 em 2025, 5 em 2026)

Todos com metadados completos em `src/config/blog.ts`. Corpo MDX pendente para os 20 restantes
(fallback editorial já ativo na página). Categorias: temas (Processos, Automação, Agentes de IA,
Atendimento/WhatsApp, Integrações, Eficiência) + segmentos (Clínicas, Contabilidade, E-commerce,
Imobiliárias).

Próximos corpos sugeridos, na ordem de prioridade comercial: fundo de funil por segmento
(e-commerce, prestadores/restaurantes quando entrarem no plano), depois meio de funil
(por-onde-começar, medir-ROI, agentes-de-ia).
