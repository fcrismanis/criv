# Boas práticas — prompts CRIV

## Escrita

- 1 prompt = 1 responsabilidade clara (etapa, persona, ou tarefa). Prompt gigante que tenta cobrir fluxo inteiro degrada foco do modelo — preferir split modular (ver [[docs/hermes/04_prompts.md]] como exemplo já aplicado).
- Regras não-negociáveis (ex: nunca fechar venda, sempre usar e-mail certo por contexto — ver `siteConfig.emails` em [src/config/site.ts](../../src/config/site.ts)) ficam destacadas em seção própria, não misturadas no meio do texto solto.
- Placeholders/variáveis (`{{variavel}}`) documentados explicitamente — de onde vêm, formato esperado.
- Exemplo concreto > instrução abstrata. Preferir 1 exemplo bom a 3 frases de regra vaga.
- Texto em português (conteúdo institucional CRIV), assinatura de conteúdo institucional é **Equipe CRIV**.

## Revisão

- Todo prompt novo ou alterado passa por review humano antes de ir pra produção — nenhum destes prompts está conectado a modelo real até status virar `ativo` no front-matter.
- Mudança de comportamento esperado (não só clareza de texto) → bump de versão MINOR ou MAJOR + entrada no CHANGELOG do agente, nunca só PATCH silencioso.
- Ao deprecar prompt/etapa, marcar `status: deprecated` no front-matter e manter arquivo (não deletar) — histórico de decisão importa mais que limpeza.

## Estrutura

- Prompt modular por etapa > prompt único monolítico, quando fluxo tem estágios distintos (reduz tokens carregados por turno, facilita revisão isolada).
- Cross-reference com `[[wikilink]]` pra outros docs do mesmo agente (personalidade, fluxo, regras) em vez de duplicar conteúdo entre arquivos.
- Front-matter (`version`, `status`, `owner`, `ultima_revisao`) obrigatório em todo prompt — permite auditoria rápida sem abrir CHANGELOG inteiro.

## Versionamento

Ver regras completas em [README.md](README.md#versionamento). Resumo: SemVer por agente, não por arquivo; front-matter `version:` no `system.md` é a versão canônica do agente.
