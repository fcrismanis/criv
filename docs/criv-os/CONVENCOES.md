# Convenções — CRIV OS

## Nomenclatura de arquivos

- `kebab-case`, minúsculo, sem acento: `diagnostico-cliente-x.md`
- Prefixo de data para registros datados (reuniões, decisões): `2026-07-02-reuniao-kickoff.md`
- Prefixo de área ao arquivar fora da pasta natural: `vendas-proposta-cliente-x.md`
- Nome de cliente sempre igual em todas as pastas (`04_diagnosticos/cliente-x/`, `05_projetos/cliente-x/`) — não abreviar de forma diferente em cada lugar

## Status padrão

Usar exatamente um destes em todo documento com campo `status`:

- `rascunho` — em elaboração, não validado
- `ativo` — em uso corrente
- `em-revisao` — aguardando validação/aprovação
- `pausado` — parado, retomada prevista
- `concluido` — finalizado com sucesso
- `arquivado` — encerrado, sem uso corrente (mover para `99_archive/`)

## Tags

Tags em `snake_case`, no frontmatter, quando fizer sentido buscar por tema cruzando pastas:

```
tags: [n8n, whatsapp, onboarding, diagnostico]
```

## Versionamento

- Documentos vivos (SOPs, prompts de agente, templates): `v1`, `v2`... no frontmatter (`versao: v2`), nunca sufixo no nome do arquivo
- Histórico de mudança relevante vai em seção `## Histórico` dentro do próprio doc, não em arquivos duplicados (`-v2`, `-final`, `-final2`)
- Prompt de agente versiona junto com "Histórico de melhorias" (ver `agente-template.md`)

## Responsáveis

- Sempre nome de pessoa (Fabio, Janaina) ou agente (Hermes, Dev), nunca "equipe" genérico
- Um responsável principal por documento — múltiplos envolvidos vão em "Participantes", não em "Responsável"

## Quando arquivar

Mover para `99_archive/` (mantendo subpasta de origem) quando:

- Cliente encerrado e projeto/diagnóstico concluído há +90 dias sem atividade
- SOP/processo substituído por versão nova
- Experimento em `12_laboratorio/` descartado formalmente (raro — regra é não descartar, mas "descontinuado" é diferente de "deletado")
- Proposta comercial não aceita após +60 dias sem resposta

Nunca deletar. CRIV OS não descarta conhecimento, arquiva.

## Ciclo de vida dos documentos

```
rascunho → ativo/em-revisao → concluido → (90+ dias sem uso) → arquivado
```

- Todo documento nasce com `status: rascunho`
- Passa a `ativo` quando responsável confirma uso corrente
- Diagnósticos/projetos viram `concluido` na entrega formal ao cliente
- Agentes IA não arquivam por tempo — arquivam por substituição de versão (agente descontinuado → pasta em `99_archive/06_agentes-ia/`)
