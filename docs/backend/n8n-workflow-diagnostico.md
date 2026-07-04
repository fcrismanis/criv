# Workflow n8n — "Diagnóstico Concluído" (v1)

Documentação do workflow n8n que recebe o evento `diagnostico.concluido`
disparado pelo site (ver `docs/backend/n8n-bridge.md` para o lado do site —
`src/lib/n8n.ts` + `src/app/api/diagnostico/gerar/route.ts`). Este documento
descreve os nós do workflow em si, a ser montado/importado no n8n. Nenhum
código do repositório muda por causa deste documento.

## Visão geral do fluxo

```
Webhook (POST) → Validar X-N8N-Secret → Parse payload → Calcular prioridade
  → Enviar e-mail interno → Criar tarefa de follow-up → (futuro) WhatsApp
```

Todos os nós depois da validação de secret podem rodar em paralelo (branch),
exceto onde há dependência explícita de dado calculado (prioridade).

## 1. Webhook trigger

- Nó: **Webhook**
- Método: `POST`
- Path sugerido: `/webhook/diagnostico-concluido` (produção) e
  `/webhook-test/diagnostico-concluido` (teste, gerado automaticamente pelo n8n)
- Response Mode: `Immediately` com `Response Code = 200` e body
  `{ "ok": true }` — o site não espera resposta rica, só que não dê erro.
- **Importante:** o site chama esse webhook de forma *fire-and-forget*
  (`sendN8nDiagnostico` em `src/lib/n8n.ts` não bloqueia a resposta ao
  usuário). Se o Webhook node demorar muito ou timeout, o diagnóstico do
  usuário não é afetado — mas o evento pode se perder (sem retry hoje).

## 2. Validar `X-N8N-Secret`

- Nó: **IF** (ou **Filter**), logo após o Webhook.
- Condição: `{{$json.headers['x-n8n-secret']}}` **igual** ao valor configurado
  em uma credencial/variável de ambiente do n8n (`N8N_WEBHOOK_SECRET`, mesmo
  valor setado no site).
- Branch `false` (secret inválido/ausente) → nó **Respond to Webhook** com
  `403` e encerra o workflow. Branch `true` segue o fluxo normal.
- **Nunca** hardcode o secret dentro do node — usar uma credencial n8n
  (`Generic Credential` ou variável de ambiente lida via `$env`).
- Headers em n8n chegam em lowercase (`x-n8n-secret`), mesmo que o site envie
  `X-N8N-Secret` — atenção ao case ao escrever a expressão.

## 3. Parsing do payload

- Nó: **Set** (ou **Code**, se preferir JS explícito) logo após a validação.
- Payload recebido (`$json.body`) já é o `N8nDiagnosticoPayload` definido em
  `src/lib/n8n.ts` — não precisa de transformação pesada, só extrair os
  campos usados nos nós seguintes:

```js
// Code node — "Parse diagnostico"
const body = $input.first().json.body;

return [{
  json: {
    event: body.event,
    timestamp: body.timestamp,
    nome: body.lead?.nome ?? "",
    empresa: body.lead?.empresa ?? "",
    email: body.lead?.email ?? "",
    whatsapp: body.lead?.whatsapp ?? "",
    segmento: body.lead?.segmento ?? "",
    score: body.score ?? 0,
    urgenciaDeclarada: body.prioridade ?? "", // vem de respostas.urgencia
    oportunidades: body.oportunidades ?? [],
    resultadoResumo: body.resultado?.resumoExecutivo ?? "",
    linkResultado: body.links?.resultado ?? "",
    linkAgendar: body.links?.agendar ?? "",
  },
}];
```

- Validar campos obrigatórios aqui (`event === "diagnostico.concluido"` e
  `email` presente); se faltar algo crítico, seguir para um branch de erro
  (log + Respond 200 mesmo assim, para o site não ver isso como falha).

## 4. Calcular prioridade

Mesma lógica usada no site (`calcularPrioridade` em
`src/lib/supabase/crm-repo.ts`), reimplementada em n8n porque o workflow não
tem acesso direto ao código do site:

```js
// Code node — "Calcular prioridade"
const { score, urgenciaDeclarada } = $input.first().json;

function calcularPrioridade(score, urgencia) {
  if (urgencia === "imediata" || score >= 80) return "alta";
  if (urgencia === "1-3-meses" || score >= 60) return "media";
  return "baixa";
}

return [{
  json: {
    ...$input.first().json,
    prioridade: calcularPrioridade(score, urgenciaDeclarada),
  },
}];
```

Motivo de recalcular em vez de confiar em um campo pronto: o payload manda
`prioridade` como sinônimo cru de `urgencia` (texto livre do formulário,
ex: `"imediata"`, `"3-6-meses"`); a prioridade "de verdade" (alta/media/baixa)
combina isso com o score, e isso é regra de negócio do workflow, não do site.

## 5. Enviar e-mail interno

- Nó: **Send Email** (SMTP) ou **Gmail** / **Microsoft Outlook**, conforme
  credencial disponível no ambiente n8n.
- Destinatário: `comercial@criv.dev` (ver `siteConfig.emails.comercial` no
  site — manter o mesmo endereço).
- Assunto sugerido:
  `Novo diagnóstico [{{ $json.prioridade }}] — {{ $json.empresa || $json.nome }}`
- Corpo (texto simples ou HTML básico):

```
Novo diagnóstico concluído.

Nome: {{ $json.nome }}
Empresa: {{ $json.empresa }}
Segmento: {{ $json.segmento }}
E-mail: {{ $json.email }}
WhatsApp: {{ $json.whatsapp }}
Score: {{ $json.score }}
Prioridade: {{ $json.prioridade }}
Urgência declarada: {{ $json.urgenciaDeclarada }}

Resumo:
{{ $json.resultadoResumo }}

Ver resultado completo: {{ $json.linkResultado }}
Agendar reunião: {{ $json.linkAgendar }}
```

- Se prioridade `alta`, considerar um segundo canal (Slack/Telegram) além do
  e-mail — fora do escopo v1, mas o branch já existe (`IF prioridade === "alta"`)
  se quiser expandir depois.

## 6. Criar tarefa de follow-up

Sem CRM externo definido ainda — usar o que já estiver disponível no
ambiente n8n (Trello, ClickUp, Asana, Notion, Google Tasks, ou uma linha numa
planilha/Airtable). Estrutura mínima da tarefa, independente da ferramenta:

| Campo | Valor |
|---|---|
| Título | `Follow-up: {{ $json.empresa || $json.nome }}` |
| Descrição | Resumo do diagnóstico + link de resultado |
| Prioridade | `{{ $json.prioridade }}` |
| Prazo sugerido | alta: hoje + 1 dia · media: hoje + 3 dias · baixa: hoje + 7 dias |
| Responsável | comercial (fixo, sem round-robin no v1) |

Prazo pode ser calculado num Code node antes do nó de criação de tarefa:

```js
const dias = { alta: 1, media: 3, baixa: 7 }[$json.prioridade] ?? 5;
const prazo = new Date(Date.now() + dias * 86400000).toISOString();
return [{ json: { ...$json, prazoFollowUp: prazo } }];
```

## 7. Estrutura futura para WhatsApp

**Não implementado neste v1** — apenas a estrutura de onde ele entraria:

- Branch adicional depois do cálculo de prioridade:
  `IF whatsapp presente AND prioridade === "alta"` → nó de envio (Twilio
  WhatsApp, WhatsApp Business Cloud API, ou provedor equivalente).
- Nó fica **desabilitado** (`disabled: true` no workflow exportado) até
  existir credencial/número aprovado — evita disparo acidental.
- Template de mensagem sugerido (a validar com o provedor/Meta antes de ativar):

```
Olá {{ $json.nome }}! Vimos seu diagnóstico de automação da {{ $json.empresa }}.
Um especialista CRIV vai te chamar em breve. Quer adiantar e já agendar um
horário? {{ $json.linkAgendar }}
```

- Consentimento: só disparar para quem tiver `whatsapp` preenchido E
  `consentimentoLgpd: true` no payload original (`body.respostas.consentimentoLgpd`)
  — checar isso explicitamente quando for implementar, não assumir.

## Payload de teste

Use isto no modo "Listen for test event" do Webhook node (ou via `curl`):

```bash
curl -X POST "$N8N_WEBHOOK_URL" \
  -H "Content-Type: application/json" \
  -H "X-N8N-Secret: $N8N_WEBHOOK_SECRET" \
  -d '{
    "event": "diagnostico.concluido",
    "timestamp": "2026-07-04T12:00:00.000Z",
    "lead": {
      "nome": "Marina Alves",
      "empresa": "Loja Boa Vista",
      "email": "marina@lojaboavista.com.br",
      "whatsapp": "+5511999990000",
      "segmento": "varejo"
    },
    "respostas": {
      "nome": "Marina Alves",
      "empresa": "Loja Boa Vista",
      "segmento": "varejo",
      "tamanhoEquipe": "6-20",
      "volumeOperacional": "501-2000",
      "problemasAtuais": ["retrabalho", "atraso-resposta"],
      "maiorGargalo": "atendimento",
      "objetivoPrincipal": "crescer",
      "urgencia": "imediata",
      "email": "marina@lojaboavista.com.br",
      "whatsapp": "+5511999990000",
      "consentimentoLgpd": true
    },
    "resultado": {
      "resumoExecutivo": "Loja Boa Vista tem alto volume de atendimento manual com forte potencial de automação no primeiro contato.",
      "score": 82,
      "metrics": [],
      "opportunities": [
        { "title": "Atendimento inicial automatizado", "description": "...", "impact": "Alto" }
      ],
      "automations": [],
      "roi": { "hoursPerMonth": 40, "savingsPerMonth": 1800, "paybackMonths": 2 },
      "beforeAfter": [],
      "roadmap": [],
      "proximosPassos": ["Agendar reunião de diagnóstico aprofundado"]
    },
    "score": 82,
    "oportunidades": [
      { "title": "Atendimento inicial automatizado", "description": "...", "impact": "Alto" }
    ],
    "prioridade": "imediata",
    "links": {
      "site": "https://criv.dev",
      "diagnostico": "https://criv.dev/diagnostico",
      "resultado": "https://criv.dev/diagnostico/resultado?id=00000000-0000-0000-0000-000000000000",
      "agendar": "https://criv.dev/agendar"
    }
  }'
```

Resultado esperado: `prioridade` calculada = `alta` (urgência `imediata`),
e-mail interno disparado para `comercial@criv.dev`, tarefa de follow-up criada
com prazo de 1 dia.

## Checklist de implantação

1. [ ] Criar/importar o workflow no n8n com os nós na ordem descrita acima.
2. [ ] Configurar credencial de e-mail (SMTP/Gmail/Outlook) no n8n.
3. [ ] Configurar credencial/integração da ferramenta de tarefas escolhida
       (Trello/ClickUp/Airtable/etc).
4. [ ] Definir `N8N_WEBHOOK_SECRET` como variável de ambiente do n8n **e**
       no `.env` do site (mesmo valor nos dois lados).
5. [ ] Ativar o workflow e copiar a URL de produção do Webhook node.
6. [ ] Setar `N8N_WEBHOOK_URL` (URL do passo 5) e `N8N_WEBHOOK_SECRET` no
       ambiente do site (Vercel/produção e `.env.local` se for testar local).
7. [ ] Rodar o payload de teste (`curl` acima) contra a URL de produção e
       confirmar: `200` do webhook, e-mail recebido, tarefa criada.
8. [ ] Completar um diagnóstico real no site (staging) e confirmar que o
       evento chega no n8n (`Executions` do workflow).
9. [ ] Documentar no n8n (nota no workflow) quem é o dono/mantenedor do
       fluxo e onde ficam as credenciais.

## Erros comuns

| Sintoma | Causa provável | Correção |
|---|---|---|
| Webhook nunca recebe nada | `N8N_WEBHOOK_URL` não configurada no site, ou apontando pra URL de teste em produção | Conferir env var no site; usar URL de produção (`/webhook/...`), não a de teste (`/webhook-test/...`) |
| IF de secret sempre cai no branch `false` | Header lido com case errado (`X-N8N-Secret` vs `x-n8n-secret`) ou secret divergente entre site/n8n | Usar `$json.headers['x-n8n-secret']` (lowercase); conferir valor igual nos dois `.env` |
| Site loga `[n8n] webhook respondeu 4xx/5xx` | Erro dentro do workflow (nó quebrado) devolvendo erro em vez de `Respond to Webhook 200` | Configurar Response Mode `Immediately` logo no Webhook node, ou tratar erro antes de responder |
| E-mail não chega mas execução do workflow mostra sucesso | Credencial de e-mail expirada/revogada, ou indo pra spam | Testar credencial isoladamente; checar spam; validar SPF/DKIM do domínio remetente |
| Tarefa de follow-up duplicada | Site reenviando o mesmo diagnóstico (usuário atualiza a página de resultado, ou retry manual) | Deduplicar no workflow por `respostas.email` + `timestamp` próximo, ou usar `diagnosticoId` do link de resultado como chave de idempotência |
| `prioridade` sempre `baixa` mesmo com urgência alta | Campo `prioridade` do payload (que é só o texto de `urgencia`) sendo usado direto, sem passar pelo Code node de `calcularPrioridade` | Garantir que o nó de cálculo roda antes do nó de e-mail/tarefa e que ambos leem `$json.prioridade` pós-cálculo, não o campo bruto do payload |
| Workflow trava esperando resposta que nunca chega | Nó de e-mail ou tarefa sem timeout, serviço externo fora do ar | Configurar timeout nos nós HTTP/integração; considerar branch de erro com retry manual |

## Fora de escopo (v1)

- Envio de WhatsApp (estrutura documentada acima, não implementada).
- Retry automático em caso de falha do e-mail/tarefa.
- Deduplicação automática de eventos repetidos.
- CRM externo real — este documento assume qualquer ferramenta de tarefas
  simples; integração com CRM completo é decisão separada.
