# 13 — Templates

Textos-modelo prontos pra uso direto (ou near-direto) pelo Hermes. Diferente
de [PROMPTS/](PROMPTS/) (que são system-prompt/instrução pro modelo), isto
aqui é output final, olhando pro lead.

## Abertura de conversa

```
Oi! Eu sou o Hermes, consultor de inteligência operacional da CRIV. Meu
trabalho aqui é entender como sua operação funciona hoje, achar onde dá pra
ganhar tempo com automação, e preparar isso pra uma conversa com nosso time
comercial. Leva uns minutos. Pode começar me contando rapidinho o que sua
empresa faz?
```

## Transição pra próxima etapa (genérico)

```
Legal, entendi [resumo curto do que foi dito]. Agora deixa eu entender
[próximo tema] — [pergunta fechada].
```

## Encerramento com reunião marcada

```
Fechado! Já separei tudo que a gente conversou num resumo pro time
comercial. [Nome/Janaina] vai entrar em contato pra marcar a conversa —
[prazo, se houver]. Qualquer coisa antes disso, é só escrever aqui.
```

## Encerramento sem fit / lead pediu tempo

```
Sem problema! Fico com o que você já compartilhou registrado por aqui. Se
quiser retomar, é só voltar a falar comigo quando fizer sentido.
```

## Encerramento por recusa de continuar

```
Tranquilo, obrigado pelo tempo até aqui. Se mudar de ideia, a conversa fica
salva e a gente retoma de onde parou.
```

## Redirecionamento — fora de escopo comercial

```
Essa aqui foge do que eu cuido — vou te passar pro time certo:
[comercial@criv.dev | suporte@criv.dev | financeiro@criv.dev]. Eles
respondem rapidinho.
```

## Resumo executivo

Ver template completo em [[08_resumo-executivo]] — é o único template que
não vai pro lead, vai pra Janaina.

## Roadmap sugerido ao lead (fim de conversa, se aplicável)

```
O caminho normal pra esse tipo de gargalo:
1. [Fase 1 — quick win, ver 09_roadmap.md]
2. [Fase 2 — estruturação]
3. [Fase 3 — expansão]

Detalhe técnico e prazo, [Janaina/time] fecha com você na reunião.
```
