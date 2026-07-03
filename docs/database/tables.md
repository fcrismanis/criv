# Tables — Campos por Entidade

Entidades já detalhadas em [../crm/](../crm/) são **resumidas aqui** com link pro doc completo; entidades novas ganham spec completa.

## Leads

Já detalhado em [../crm/lead.md](../crm/lead.md). Mudança neste schema: `resumoHermes` sai daqui, vira leitura via `diagnosticoId` → Diagnóstico.

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| nome, empresa, email, telefone | string | ver doc original |
| origem | enum | `site`\|`diagnostico`\|`indicacao`\|`outbound`\|`hermes` |
| estagio | enum | pipeline, ver [../crm/pipeline.md](../crm/pipeline.md) |
| diagnosticoId | string \| null | ref Diagnóstico (novo) |
| score | number \| null | cache de `diagnostico.scoreFinal` |
| responsavel | string | e-mail comercial |
| criadoEm, atualizadoEm | datetime | |

## Clientes

Ver [../crm/cliente.md](../crm/cliente.md) — sem mudança neste schema.

## Diagnósticos

Novo. Formulário conversacional (`src/config/diagnostico.ts`) persistido + resultado calculado.

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| leadId | string \| null | ref Lead; null se respondido anônimo antes de virar lead |
| respostas | jsonb | mapa `stepId → resposta`, espelha steps de `diagnosticoSteps` |
| segmento | enum | `varejo`\|`servicos`\|`saude`\|`industria`\|`financeiro`\|`outro` |
| tamanhoEquipe | enum | `1-5`\|`6-20`\|`21-50`\|`50+` |
| ferramentasAtuais | string[] | ex: `whatsapp`, `planilhas`, `crm`, `erp` |
| scoreFinal | number | 0-100, calculado no fim do fluxo |
| maturidade | enum | classificação, ver [../hermes/07_classificacao.md](../hermes/07_classificacao.md) |
| resumoHermes | string \| null | texto gerado pela IA a partir das respostas |
| automacoesRecomendadas | string[] | ids de [Automação](#automações) |
| status | enum | `em-andamento`\|`completo`\|`abandonado` |
| iniciadoEm, completadoEm | datetime \| null | |

## Projetos

Ver [../crm/projeto.md](../crm/projeto.md) — sem mudança.

## Reuniões

Novo. Antes só existia como Tarefa genérica (`/agendar`) ou estágio do pipeline.

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| entidadeTipo | enum | `lead`\|`oportunidade`\|`cliente` (quem a reunião é sobre) |
| entidadeId | string | ref |
| tipo | enum | `descoberta`\|`apresentacao`\|`follow-up`\|`kickoff-projeto`\|`sucesso` |
| dataHora | datetime | |
| duracaoMin | number | |
| participantes | string[] | e-mails |
| pauta | string \| null | roteiro previsto, pode linkar [../comercial-janaina/02_roteiro-primeira-reuniao.md](../comercial-janaina/02_roteiro-primeira-reuniao.md) |
| ata | string \| null | resumo pós-reunião |
| gravacaoUrl | string \| null | |
| status | enum | `agendada`\|`confirmada`\|`realizada`\|`cancelada`\|`no-show` |
| criadoEm | datetime | |

## Propostas

Novo. Antes era campo `propostaUrl` em Oportunidade; agora versão própria com ciclo de vida.

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| oportunidadeId | string | ref [Oportunidade](../crm/oportunidade.md) |
| versao | number | 1, 2, 3... incrementa a cada revisão |
| escopo | string | texto ou ref [../toolkits/modelo-proposta.md](../toolkits/modelo-proposta.md) |
| valor | number | BRL |
| prazoEntrega | string | ex: "45 dias" |
| condicoesPagamento | string | |
| documentoUrl | string \| null | link doc gerado |
| status | enum | `rascunho`\|`enviada`\|`em-negociacao`\|`aceita`\|`recusada`\|`expirada` |
| enviadaEm, respondidaEm | datetime \| null | |

## Agentes

Novo. Registro de agente IA (hoje só Hermes; schema já cabe multi-agente futuro).

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| nome | string | ex: "Hermes" |
| papel | string | ex: "Consultor de Inteligência Operacional", ver [../hermes/01_personalidade.md](../hermes/01_personalidade.md) |
| objetivo | string | ver [../hermes/02_objetivo.md](../hermes/02_objetivo.md) |
| regras | string[] | limites rígidos, ver [../hermes/06_regras.md](../hermes/06_regras.md) |
| promptMasterId | string | ref [Prompt](#prompts) raiz |
| status | enum | `ativo`\|`inativo`\|`em-desenvolvimento` |
| criadoEm | datetime | |

## Histórico

Ver [../crm/historico.md](../crm/historico.md). Neste schema `entidadeTipo` estende pra incluir `reuniao`, `proposta`, `diagnostico`.

| Campo | Tipo | Notas |
|---|---|---|
| entidadeTipo | enum | `lead`\|`oportunidade`\|`cliente`\|`projeto`\|`reuniao`\|`proposta`\|`diagnostico` |
| (demais campos) | — | inalterados, ver doc original |

## Knowledge

Novo. Base de conhecimento que Agente consulta (memória de longo prazo, fora da janela de contexto).

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| tipo | enum | `politica`\|`faq`\|`caso-cliente`\|`objecao-resposta`\|`glossario` |
| titulo | string | |
| conteudo | string | texto ou markdown |
| tags | string[] | pra busca/filtro |
| origemDoc | string \| null | link `.md` fonte, ex: [../hermes/05_memoria.md](../hermes/05_memoria.md) |
| ativo | boolean | desativar sem apagar |
| atualizadoEm | datetime | |

## Prompts

Novo. Prompts modulares do(s) Agente(s) — hoje arquivos em [../hermes/PROMPTS/](../hermes/PROMPTS/).

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| agenteId | string | ref [Agente](#agentes) |
| nome | string | ex: "diagnostico", "qualificacao", "roi" |
| etapa | enum | corresponde a etapa do fluxo, ver [../hermes/03_fluxo.md](../hermes/03_fluxo.md) |
| conteudo | string | texto do prompt |
| versao | number | |
| fonteMd | string \| null | ex: `docs/hermes/PROMPTS/diagnostico.md` |
| ativo | boolean | |
| atualizadoEm | datetime | |

## Toolkits

Novo. Catálogo dos toolkits hoje estáticos em [../toolkits/](../toolkits/).

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| nome | string | ex: "Matriz de Priorização" |
| categoria | enum | `diagnostico`\|`comercial`\|`operacao`\|`automacao` |
| descricao | string | |
| fonteMd | string | ex: `docs/toolkits/matriz-priorizacao.md` |
| automacoesRelacionadas | string[] | ids de [Automação](#automações) |
| publicado | boolean | aparece em `/toolkits` |
| atualizadoEm | datetime | |

## Automações

Novo. Catálogo das automações hoje estáticas por categoria em [../automacoes/](../automacoes/).

| Campo | Tipo | Notas |
|---|---|---|
| id | string | uuid |
| nome | string | |
| categoria | enum | `crm`\|`whatsapp`\|`email`\|`financeiro`\|`rh`\|`comercial`\|`suporte`\|`documentos`\|`contratos`\|`erp`\|`marketing` |
| problema, objetivo, fluxo | string | espelha seções do [automacao-template.md](../automacoes/automacao-template.md) |
| ferramentas | string[] | |
| roiEstimado | string | |
| tempoImplantacao | string | |
| complexidade | enum | `baixa`\|`media`\|`alta` |
| fonteMd | string | ex: `docs/automacoes/whatsapp/xxx.md` |
| publicado | boolean | aparece em `/automacoes` |
| atualizadoEm | datetime | |
