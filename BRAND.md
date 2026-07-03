# BRAND.md — CRIV

Identidade visual oficial da CRIV Tecnologia (criv.dev). Conceito aprovado: **Flow Graph**.

## 0. Identidade oficial

- **Marca:** CRIV
- **Empresa:** CRIV Tecnologia
- **Domínio:** criv.dev
- **Tagline:** Automação inteligente para empresas brasileiras.

### E-mails oficiais

Fonte centralizada no código: `siteConfig.emails` em `src/config/site.ts`.

| E-mail | Display name | Contexto de uso |
| --- | --- | --- |
| `contato@criv.dev` | CRIV Tecnologia | Contato institucional geral — footer, páginas legais, metadados |
| `comercial@criv.dev` | Equipe Comercial CRIV | Vendas, propostas, diagnóstico, agendar conversa, CTAs comerciais, páginas de segmento |
| `suporte@criv.dev` | Suporte CRIV | Suporte, dúvidas técnicas, atendimento ao cliente, futuro Hermes / Assistente CRIV |
| `financeiro@criv.dev` | Financeiro CRIV | Cobrança, pagamentos, notas fiscais, contratos, termos comerciais |
| `no-reply@criv.dev` | CRIV Tecnologia | E-mails automáticos — diagnóstico, confirmações, notificações, templates Resend |

Assinatura institucional em conteúdo (blog, newsletter): **Equipe CRIV**. Envio real (Resend) ainda não implementado; automações futuras sairão de `no-reply@criv.dev`.

---

## 1. Missão

Automatizar o que consome o tempo da pequena e média empresa brasileira, para que ela foque no que faz o negócio crescer.

## 2. Visão

Ser a referência em agentes de IA operacionais para PMEs no Brasil — não uma agência, não uma software house, não uma consultoria: uma empresa que cria colaboradores digitais.

## 3. Valores

- **Precisão** — cada automação é calculada, não improvisada.
- **Velocidade** — resultado rápido, sem processo burocrático.
- **Confiança** — o cliente entende o que o agente está fazendo, sempre.
- **Engenharia** — soluções construídas com rigor técnico, não gambiarra.

## 4. Posicionamento

CRIV é uma empresa brasileira especializada em Agentes de IA, Automação Inteligente e Inteligência Operacional para pequenas e médias empresas. Constrói workflows, integrações e agentes que assumem tarefas repetitivas.

## 5. Personalidade

Minimalista · Premium · Tecnológica · Precisa · Confiável · Rápida. Sem exageros, sem clichê de IA (nada de cérebro, robô, engrenagem, lâmpada, raio, hexágono).

## 6. Tom de voz

Direto, técnico sem ser hermético, confiante sem ser arrogante. Fala com dono de PME, não com engenheiro de dados — explica automação em termos de resultado (tempo, dinheiro, processo), não em jargão de IA.

---

## 7. O símbolo — Flow Graph

**Conceito**: 3 nós conectados em diagonal ascendente, ligados por segmentos retos. N1 (entrada) → N2 (processamento, nó dominante) → N3 (resultado). Representa literalmente um pipeline de automação: um processo manual entra, é processado pelo agente, sai transformado.

- **Automação**: pipeline de etapas discretas e conectadas.
- **IA**: grafo direcionado — linguagem técnica real de sistemas de agentes e workflows.
- **Engenharia**: construção 100% baseada em grid (nenhum ponto fora de múltiplos de 4), ângulo de subida calculado por proporção 3:4 (37°, não 45° — evita parecer ícone genérico de "crescimento").

### Construção geométrica

Grid fixo **24×24**, subgrid de 4px.

| Nó | Posição | Raio | Papel |
|---|---|---|---|
| N1 | (4, 16) | 1.6 | Entrada |
| N2 | (12, 10) | **2.6** | Processamento — nó dominante, sempre o maior |
| N3 | (20, 4) | 1.9 | Resultado |

- Conector: `M4 16 L12 10 L20 4`, stroke 1.8px, `stroke-linecap: round`, `stroke-linejoin: round`.
- Ângulo de subida: arctan(6/8) ≈ 36.87° — proporção 3:4, referência ao triângulo pitagórico (construção "correta", não arbitrária).
- Gradiente do traço: `Electric → Pulse → Highlight` (mesma direção do fluxo, sempre de N1 para N3).
- Nenhum ponto do desenho toca a borda do viewBox sem margem — respiro mínimo de 4px em qualquer aplicação.

---

## 8. Paleta

Usa exclusivamente os tokens já definidos em `src/app/globals.css` — nenhuma cor nova foi criada.

| Token | Hex | Uso no símbolo |
|---|---|---|
| `--electric` | `#2563eb` | N1 (entrada) + início do gradiente |
| `--pulse` | `#6366f1` | N2 (processamento, nó dominante) + meio do gradiente |
| `--highlight` | `#0ea5e9` | N3 (resultado) + fim do gradiente |
| `--foreground` | `#f3f4f6` | wordmark, versão monocromática (fundo escuro) |
| `--background` | `#07080a` | fundo padrão, versão monocromática (fundo claro) |

## 9. Tipografia

**Geist** (já carregada via `next/font/google` em `layout.tsx`), variável `--font-geist-sans`. Nenhuma tipografia desenhada — o wordmark "CRIV" usa Geist Semibold, tracking levemente negativo (-0.02em), caixa alta fixa (não existe versão minúscula do nome).

---

## 10. Uso da marca

### Espaçamento / área de proteção

Área de respiro mínima ao redor do símbolo = **1× a altura do símbolo** em todos os lados. Em lockups horizontais, o gap entre símbolo e wordmark é proporcional ao `size` (ver `Logo.tsx`, gap = `gap-2`/`gap-1.5` no Tailwind, escala com o componente).

### Tamanho mínimo

- Símbolo isolado: **16px** (nó N2 sempre legível; N1/N3 podem fundir visualmente na curva sem quebrar leitura).
- Lockup horizontal (símbolo + texto): **20px** de altura de símbolo, abaixo disso usar só o símbolo.

### Uso correto

- Símbolo sempre com N2 (nó central) maior que N1 e N3 — é a assinatura geométrica do conceito.
- Gradiente sempre na direção N1→N3 (nunca invertido).
- Sobre fundo escuro (padrão do produto): cores cheias ou monocromático `--foreground`.
- Sobre fundo claro (materiais impressos, parceiros): monocromático `--background`.

### Uso incorreto

- Não inverter a diagonal (N3 nunca fica embaixo de N1).
- Não adicionar sombra, glow pesado ou bisel ao símbolo.
- Não usar o gradiente em versão monocromática.
- Não redesenhar os ângulos — a geometria é fixa (grid 24×24, proporção 3:4).
- Não colocar o símbolo sobre fundos com textura/imagem sem um card de contraste (`--card`/`--background`) atrás.

---

## 11. Componentes

### `Logo.tsx`

Componente React em `src/components/brand/logo.tsx`.

```tsx
import { Logo } from "@/components/brand/logo";

<Logo />                                            // horizontal, 24px, colorido
<Logo variant="mark" size={32} />                   // só o símbolo
<Logo variant="stacked" size={40} />                // símbolo em cima, texto embaixo
<Logo monochrome />                                 // 1 cor (currentColor)
<Logo animated />                                   // traço se desenha + nós acendem, 1x, no mount
<Logo variant="horizontal" showText={false} />       // força esconder o texto
```

| Prop | Tipo | Default | Efeito |
|---|---|---|---|
| `size` | `number` | `24` | altura do símbolo em px; texto e gap escalam junto |
| `variant` | `"mark" \| "horizontal" \| "stacked"` | `"horizontal"` | layout do lockup |
| `monochrome` | `boolean` | `false` | remove gradiente, usa `currentColor` |
| `animated` | `boolean` | `false` | anima entrada (stroke draw + nós), uma vez, no mount |
| `showText` | `boolean` | depende do `variant` | força mostrar/esconder o wordmark |
| `className` | `string` | — | passthrough |

Cada instância usa `React.useId()` para o id do gradiente — seguro renderizar múltiplas vezes na mesma página (ex: Header + Footer simultâneos).

### Assets estáticos (`/branding`)

| Arquivo | Uso |
|---|---|
| `logo.svg` / `logo-horizontal.svg` | lockup padrão (símbolo + "CRIV"), 128×24 |
| `logo-mark.svg` | símbolo isolado, 24×24 |
| `logo-stacked.svg` | símbolo em cima, texto embaixo, 72×56 |
| `favicon.svg` | símbolo com traço mais grosso (2.2px), otimizado para 16-32px |
| `favicon-dark.svg` | símbolo mono `--foreground`, para navegador em tema escuro |
| `favicon-light.svg` | símbolo mono `--background`, para navegador em tema claro |
| `icon.svg` | ícone de app com fundo `--background` e cantos arredondados, 256×256 |
| `apple-touch-icon.svg` | fonte para o `apple-icon.png` (180×180, fundo opaco obrigatório) |
| `social-card.svg` | OG/Twitter card, 1200×630 |
| `brand-preview.svg` | folha de referência (escalas, versões, paleta, lockups) |

---

## 12. Aplicações

- **Header**: `<Logo size={24} />` dentro do `<Link href="/">`, lockup horizontal padrão.
- **Footer**: `<Logo size={22} />`, mesmo padrão, ligeiramente menor.
- **Favicon**: `src/app/icon.svg` (Next.js detecta automaticamente e gera a tag `<link rel="icon">`); `favicon.ico` legado mantido como fallback.
- **Apple touch icon**: `src/app/apple-icon.png` (180×180, gerado a partir de `apple-touch-icon.svg` via `sharp` — Next.js só aceita `.png`/`.jpg` para `apple-icon`, SVG não é suportado por essa convenção).
- **OpenGraph / Twitter Card**: `public/og-image.png` (1200×630, gerado a partir de `social-card.svg`), referenciado em `metadata.openGraph.images` e `metadata.twitter.images` no `layout.tsx`.
- **Loading**: `<Logo animated />` — traço se desenha em 600ms, nós acendem em sequência (0ms, 180ms, 320ms de delay). Não usar em loop — é uma animação de entrada, não um spinner.
- **Assinatura de e-mail**: `<Logo variant="stacked" size={32} />` + "Agentes de IA para empresas." em `--muted-foreground` abaixo.
- **Camiseta / merch**: `logo-mark.svg` isolado, 1 cor (monocromático), impresso grande — a forma fechada funciona sozinha sem o texto.
- **Cartão de visita**: símbolo pequeno no canto, lockup horizontal completo próximo ao nome/cargo, fundo `--background` full-bleed.
- **Apresentações (slides)**: `logo-mark.svg` como marca d'água no canto inferior direito, opacidade baixa (~6%).
- **Dashboard / produto**: `<Logo variant="mark" size={18} />` na topbar/sidebar, monocromático.

---

## 13. Limitações conhecidas

- O texto dentro dos arquivos `.svg` estáticos usa `<text>` com `font-family="Geist, ui-sans-serif, system-ui, sans-serif"` — funciona como referência visual, mas **não garante Geist embutida** (depende da fonte estar instalada no sistema que renderiza o SVG fora do navegador, ex: abrir direto no Finder/Preview). Para produção na web, sempre usar `Logo.tsx` (texto real em HTML, herda `--font-geist-sans` do projeto).
- `apple-icon` no Next.js desta versão só aceita `.png`/`.jpg`/`.jpeg` (não `.svg`) — por isso existe conversão via `sharp` para `src/app/apple-icon.png`. Se o símbolo mudar, regenerar esse PNG a partir de `branding/apple-touch-icon.svg`.
- `favicon.ico` legado (`src/app/favicon.ico`) não foi regenerado (exigiria empacotar múltiplas resoluções em formato `.ico`, fora do escopo desta entrega) — `src/app/icon.svg` tem prioridade em navegadores modernos e cobre a experiência real.
