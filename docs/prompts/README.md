# docs/prompts/ — registro central de prompts

Fonte única pra todo prompt de agente CRIV (system prompts, prompts modulares por etapa, few-shots). Separado por agente, cada um com versionamento próprio.

## Estrutura

```
docs/prompts/
  README.md              este arquivo — índice + convenções
  TEMPLATE.md             template pra novo prompt
  BOAS_PRATICAS.md         guidelines de escrita/manutenção
  <agente>/
    system.md              prompt raiz do agente (identidade + regras)
    CHANGELOG.md            histórico de versões desse agente
    etapas/                 (opcional) prompts modulares por etapa/fluxo
      <etapa>.md
```

## Agentes registrados

| Agente | Pasta | Status |
|---|---|---|
| Hermes (assistente CRIV / pré-venda) | [hermes/](hermes/) | ativo — v1 design, não conectado a modelo real |

Novo agente → copiar [_template/](_template/) pra `docs/prompts/<agente>/`, preencher `system.md` a partir de [TEMPLATE.md](TEMPLATE.md), abrir `CHANGELOG.md` com entrada v0.1.0.

## Versionamento

SemVer simples por agente (não por arquivo individual):

- **MAJOR** — muda objetivo/personalidade/fluxo de forma incompatível com sessões/testes anteriores.
- **MINOR** — nova etapa, nova regra, nova seção de prompt.
- **PATCH** — ajuste de texto, correção de exemplo, clareza, sem mudar comportamento esperado.

Cada mudança relevante em qualquer prompt do agente → entrada nova no `CHANGELOG.md` daquele agente (ver [TEMPLATE.md](TEMPLATE.md) seção changelog). Versão atual do agente vive no topo do `system.md` (front-matter `version:`).

## Boas práticas

Ver [BOAS_PRATICAS.md](BOAS_PRATICAS.md).
