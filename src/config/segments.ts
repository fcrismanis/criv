import {
  Building2,
  Calculator,
  ChefHat,
  ShoppingCart,
  Stethoscope,
  Wrench,
} from "lucide-react";

import type { SegmentConfig } from "@/types/segment";

export const segments: Record<string, SegmentConfig> = {
  clinicas: {
    slug: "clinicas",
    icon: Stethoscope,
    badge: "Saúde",
    title: "Soluções para Clínicas e Consultórios",
    metaDescription:
      "Confirmação automática de consultas, lembretes e triagem via chat para clínicas e consultórios.",

    heroEyebrow: "Para clínicas e consultórios",
    heroHeadline: "Menos faltas na agenda, menos tempo ao telefone",
    heroSubheadline:
      "Automatize confirmação de consultas, lembretes e triagem inicial — sua recepção livre para atender quem está na sala de espera.",
    heroCtaLabel: "Diagnosticar minha clínica",

    problemsHeading: "O que trava a recepção de uma clínica todo dia",
    problems: [
      "Recepção passa horas por dia confirmando e remarcando consultas por telefone",
      "Pacientes esquecem horários e faltam sem avisar, deixando vagas ociosas",
      "Triagem inicial é feita manualmente, atrasando o atendimento",
    ],

    automationsHeading: "Automações pensadas para o fluxo de atendimento clínico",
    automations: [
      {
        title: "Confirmação automática por WhatsApp",
        description: "Lembretes enviados 48h e 2h antes da consulta, com opção de confirmar ou remarcar em um clique.",
      },
      {
        title: "Triagem inicial via chat",
        description: "Agente coleta sintomas, convênio e motivo da consulta antes do atendimento presencial.",
      },
      {
        title: "Lista de espera automática",
        description: "Vaga liberada por cancelamento é oferecida automaticamente a pacientes da fila de espera.",
      },
    ],

    flowsHeading: "Como o fluxo de agendamento muda na prática",
    beforeAfter: [
      {
        label: "Confirmação de consultas",
        before: "Recepcionista liga para cada paciente, um a um, todos os dias",
        after: "WhatsApp automático confirma e remarca sem intervenção humana",
      },
      {
        label: "Faltas na agenda",
        before: "Até 30% dos horários vagos por falta sem aviso",
        after: "Lembretes automáticos reduzem faltas em até 40%",
      },
      {
        label: "Triagem",
        before: "Feita na hora da consulta, atrasando toda a agenda do dia",
        after: "Feita antes, pelo chat — médico já chega com o contexto",
      },
    ],

    examplesHeading: "Na prática, dentro de um consultório",
    examples: [
      {
        title: "Paciente recebe lembrete às 8h da manhã",
        description: "Um dia antes da consulta, o paciente recebe mensagem com data, horário e opção de confirmar ou remarcar sem ligar para a clínica.",
      },
      {
        title: "Cancelamento vira vaga preenchida em minutos",
        description: "Assim que um horário é liberado, o próximo paciente da lista de espera é avisado automaticamente e pode confirmar na hora.",
      },
      {
        title: "Médico abre a agenda já com contexto",
        description: "Antes da consulta, o profissional vê sintomas, convênio e motivo relatados pelo paciente na triagem via chat.",
      },
    ],

    casesHeading: "Quem já automatizou a recepção",
    cases: [
      {
        name: "Consultório de cardiologia, São Paulo",
        detail: "2 recepcionistas, agenda de 30 consultas/dia",
        result: "-35% de faltas em 60 dias",
        quote: "A recepção parou de viver no telefone e passou a cuidar de quem já está na sala de espera.",
      },
      {
        name: "Clínica de fisioterapia, Curitiba",
        detail: "4 fisioterapeutas, agenda compartilhada",
        result: "48h/mês devolvidas à equipe",
        quote: "A lista de espera automática preenche vaga cancelada antes mesmo de percebermos que abriu.",
      },
      {
        name: "Consultório odontológico, Recife",
        detail: "Consultório único, alta rotatividade de pacientes",
        result: "Triagem pronta antes de cada consulta",
        quote: "Chego para atender já sabendo o motivo da consulta — antes isso só acontecia na própria cadeira.",
      },
    ],

    benefitsHeading: "O que muda para a clínica",
    benefits: [
      "Recepção livre para atendimento presencial de qualidade",
      "Menos vagas ociosas na agenda",
      "Pacientes mais satisfeitos com resposta rápida",
      "Dados de triagem organizados antes da consulta",
    ],

    toolsHeading: "Integra com o que a clínica já usa",
    tools: ["WhatsApp", "Google Agenda", "Sistemas de prontuário eletrônico", "Planilhas"],

    roiHeading: "Retorno estimado para uma clínica",
    roiDisclaimer:
      "Valores estimados com base em projetos similares em clínicas e consultórios. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "48h", hint: "Equipe de recepção com 2 a 3 pessoas" },
      { label: "Redução de faltas", value: "até 40%", hint: "Com lembretes automáticos" },
      { label: "Economia estimada / mês", value: "R$ 2.100", hint: "Custo de horas de recepção" },
    ],

    faqHeading: "Perguntas de quem administra clínica",
    faq: [
      {
        question: "Isso funciona com o sistema de agenda que já uso?",
        answer: "Sim. Integramos com os principais sistemas de agendamento e prontuário eletrônico do mercado, ou com planilhas caso ainda não use um sistema.",
      },
      {
        question: "Pacientes mais velhos conseguem usar?",
        answer: "Sim, tudo funciona pelo WhatsApp, que a maioria dos pacientes já usa no dia a dia. Não é necessário instalar nenhum aplicativo novo.",
      },
      {
        question: "A triagem substitui a avaliação médica?",
        answer: "Não. A triagem automática apenas organiza informações antes da consulta — a avaliação clínica continua sendo feita pelo profissional de saúde.",
      },
    ],

    ctaHeadline: "Descubra quanto tempo sua recepção pode recuperar",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação da sua clínica.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },

  contabilidade: {
    slug: "contabilidade",
    icon: Calculator,
    badge: "Contabilidade",
    title: "Soluções para Escritórios Contábeis",
    metaDescription:
      "Coleta automática de documentos, lembretes de prazos e conciliação para escritórios de contabilidade.",

    heroEyebrow: "Para escritórios contábeis",
    heroHeadline: "Documentos coletados sem cobrar cliente um por um",
    heroSubheadline:
      "Automatize solicitação de documentos, lembretes de prazos fiscais e conciliação — sua equipe focada em análise, não em cobrança.",
    heroCtaLabel: "Diagnosticar meu escritório",

    problemsHeading: "O que consome o tempo de um escritório contábil",
    problems: [
      "Equipe cobra manualmente cada cliente por documentos pendentes",
      "Prazos fiscais são acompanhados em planilhas soltas, com risco de atraso",
      "Conciliação de lançamentos consome horas repetitivas todo mês",
    ],

    automationsHeading: "Automações para o ciclo mensal de fechamento",
    automations: [
      {
        title: "Solicitação automática de documentos",
        description: "Lembretes recorrentes por WhatsApp e e-mail até o cliente enviar o que falta, sem intervenção manual.",
      },
      {
        title: "Alertas de prazos fiscais",
        description: "Painel e notificações automáticas para cada obrigação, por cliente e por competência.",
      },
      {
        title: "Conciliação assistida",
        description: "Cruzamento automático de lançamentos com validação de divergências antes do fechamento.",
      },
    ],

    flowsHeading: "O ciclo de cobrança e fechamento, antes e depois",
    beforeAfter: [
      {
        label: "Coleta de documentos",
        before: "Equipe manda mensagem individual pedindo nota fiscal, extrato, comprovante",
        after: "Sistema cobra automaticamente até o cliente enviar tudo",
      },
      {
        label: "Prazos fiscais",
        before: "Planilha manual, risco de perder prazo e gerar multa",
        after: "Alertas automáticos por cliente e obrigação, com antecedência",
      },
      {
        label: "Fechamento mensal",
        before: "Conciliação linha a linha, feita manualmente por analista",
        after: "Cruzamento automático, analista só revisa divergências",
      },
    ],

    examplesHeading: "Na prática, dentro do escritório",
    examples: [
      {
        title: "Cliente recebe cobrança automática dia 5",
        description: "Sistema identifica documento pendente da competência e dispara lembrete por WhatsApp, repetindo até o envio.",
      },
      {
        title: "Painel mostra prazo vencendo em 3 dias",
        description: "Responsável pela obrigação é notificado automaticamente antes do vencimento, sem depender de planilha manual.",
      },
      {
        title: "Analista revisa só o que não bateu",
        description: "No fechamento, o sistema já cruzou os lançamentos — o analista trata apenas as divergências sinalizadas.",
      },
    ],

    casesHeading: "Escritórios que já automatizaram a cobrança",
    cases: [
      {
        name: "Escritório contábil, Belo Horizonte",
        detail: "Carteira de 55 clientes PJ",
        result: "-70% de mensagens manuais de cobrança",
        quote: "A equipe parou de perder a manhã cobrando documento e passou a focar na análise fiscal.",
      },
      {
        name: "Contabilidade digital, Florianópolis",
        detail: "Atendimento 100% remoto",
        result: "Zero multas por atraso em 8 meses",
        quote: "Os alertas de prazo eliminaram o risco que vivíamos com planilha compartilhada.",
      },
      {
        name: "Escritório fiscal, Porto Alegre",
        detail: "Carteira de 80 clientes, fechamento mensal",
        result: "Fechamento 3 dias mais rápido",
        quote: "A conciliação automática tirou o trabalho repetitivo e deixou só as exceções para revisar.",
      },
    ],

    benefitsHeading: "O que muda para o escritório",
    benefits: [
      "Menos tempo cobrando, mais tempo analisando",
      "Redução de risco de multa por atraso",
      "Fechamento mensal mais rápido e previsível",
      "Clientes com visibilidade do que falta enviar",
    ],

    toolsHeading: "Integra com o que o escritório já usa",
    tools: ["WhatsApp", "E-mail", "Planilhas", "Sistemas contábeis (ERP fiscal)"],

    roiHeading: "Retorno estimado para um escritório contábil",
    roiDisclaimer:
      "Valores estimados com base em projetos similares em escritórios contábeis. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "60h", hint: "Escritório com carteira de 40 a 80 clientes" },
      { label: "Redução de atrasos fiscais", value: "até 90%", hint: "Com alertas automáticos" },
      { label: "Economia estimada / mês", value: "R$ 3.600", hint: "Custo de horas de cobrança e conciliação" },
    ],

    faqHeading: "Perguntas de quem gerencia um escritório contábil",
    faq: [
      {
        question: "Funciona com o sistema contábil que já uso?",
        answer: "Sim. Integramos com os principais ERPs fiscais e contábeis do mercado, além de planilhas para escritórios menores.",
      },
      {
        question: "A automação substitui o contador?",
        answer: "Não. Ela elimina o trabalho repetitivo de cobrança e conciliação — a análise fiscal e contábil continua sendo feita pela sua equipe.",
      },
      {
        question: "Clientes precisam aprender algo novo?",
        answer: "Não. Eles recebem e respondem pelo WhatsApp ou e-mail, canais que já usam no dia a dia.",
      },
    ],

    ctaHeadline: "Descubra quanto tempo seu escritório pode recuperar",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação do seu escritório.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },

  ecommerce: {
    slug: "ecommerce",
    icon: ShoppingCart,
    badge: "Varejo",
    title: "Soluções para E-commerce",
    metaDescription:
      "Atendimento automático de pedidos, trocas e recuperação de carrinho abandonado para lojas online.",

    heroEyebrow: "Para lojas online",
    heroHeadline: "Responda cada cliente em segundos, não em horas",
    heroSubheadline:
      "Automatize status de pedido, trocas e recuperação de carrinho abandonado — suporte humano só entra quando realmente precisa.",
    heroCtaLabel: "Diagnosticar minha loja",

    problemsHeading: "O que sobrecarrega o suporte de uma loja online",
    problems: [
      "Suporte sobrecarregado com perguntas repetidas sobre status de pedido",
      "Carrinho abandonado sem nenhum follow-up automático",
      "Trocas e devoluções tratadas manualmente, gerando atraso e reclamação",
    ],

    automationsHeading: "Automações para todo o pós-clique da loja",
    automations: [
      {
        title: "Status de pedido automático",
        description: "Cliente consulta rastreio e previsão de entrega pelo WhatsApp ou chat, sem falar com atendente.",
      },
      {
        title: "Recuperação de carrinho abandonado",
        description: "Sequência automática de mensagens reengaja o cliente antes que ele compre no concorrente.",
      },
      {
        title: "Central de trocas automatizada",
        description: "Fluxo guiado de troca e devolução, com geração automática de etiqueta e acompanhamento.",
      },
    ],

    flowsHeading: "A jornada de pós-venda, antes e depois",
    beforeAfter: [
      {
        label: "Status de pedido",
        before: "Cliente espera até 4 horas para saber se o pedido já foi enviado",
        after: "Resposta automática em segundos, 24 horas por dia",
      },
      {
        label: "Carrinho abandonado",
        before: "Nenhum contato — venda perdida sem tentativa de recuperação",
        after: "Sequência automática recupera parte das vendas perdidas",
      },
      {
        label: "Trocas",
        before: "Cliente manda e-mail e espera dias por resposta",
        after: "Fluxo automático gera etiqueta e atualiza status em tempo real",
      },
    ],

    examplesHeading: "Na prática, dentro da loja",
    examples: [
      {
        title: "Cliente pergunta \"cadê meu pedido\" às 23h",
        description: "O agente responde na hora com status e rastreio, sem esperar o suporte abrir no dia seguinte.",
      },
      {
        title: "Carrinho parado há 2 horas recebe mensagem",
        description: "Sequência automática lembra o cliente do produto no carrinho, com link direto para finalizar a compra.",
      },
      {
        title: "Troca solicitada gera etiqueta na hora",
        description: "Cliente escolhe o motivo da troca no chat e recebe a etiqueta de postagem automaticamente, sem abrir chamado.",
      },
    ],

    casesHeading: "Lojas que já automatizaram o pós-venda",
    cases: [
      {
        name: "Loja de moda feminina, online",
        detail: "1.200 pedidos/mês",
        result: "-60% de chamados sobre status de pedido",
        quote: "O suporte deixou de responder a mesma pergunta o dia inteiro e passou a tratar só casos reais.",
      },
      {
        name: "E-commerce de eletrônicos",
        detail: "800 pedidos/mês, ticket médio alto",
        result: "+9% de vendas recuperadas do carrinho",
        quote: "A sequência de recuperação trouxe de volta vendas que antes simplesmente desapareciam.",
      },
      {
        name: "Loja de cosméticos, multicanal",
        detail: "Vendas via site e Instagram",
        result: "Trocas resolvidas em minutos, não dias",
        quote: "O cliente gera a etiqueta sozinho no chat — a equipe só acompanha o processo.",
      },
    ],

    benefitsHeading: "O que muda para a loja",
    benefits: [
      "Resposta instantânea mesmo fora do horário comercial",
      "Recuperação de vendas que seriam perdidas",
      "Menos chamados repetitivos para o time de suporte",
      "Clientes mais satisfeitos com o pós-venda",
    ],

    toolsHeading: "Integra com o que a loja já usa",
    tools: ["WhatsApp", "Instagram Direct", "Plataformas de e-commerce (Shopify, Nuvemshop, VTEX)", "Transportadoras"],

    roiHeading: "Retorno estimado para um e-commerce",
    roiDisclaimer:
      "Valores estimados com base em projetos similares em lojas online. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "70h", hint: "Loja com volume de 500 a 2.000 pedidos/mês" },
      { label: "Recuperação de carrinho", value: "até 12%", hint: "Das vendas que seriam perdidas" },
      { label: "Economia estimada / mês", value: "R$ 4.200", hint: "Custo de horas de suporte" },
    ],

    faqHeading: "Perguntas de quem administra uma loja online",
    faq: [
      {
        question: "Integra com minha plataforma de loja?",
        answer: "Sim. Integramos com as principais plataformas de e-commerce do mercado para puxar status de pedido, rastreio e dados de carrinho em tempo real.",
      },
      {
        question: "E se o cliente quiser falar com uma pessoa?",
        answer: "A qualquer momento o atendimento é transferido para um humano da sua equipe, sem o cliente precisar repetir o que já disse.",
      },
      {
        question: "Funciona para lojas pequenas também?",
        answer: "Sim. O diagnóstico identifica o que faz sentido para o seu volume — não propomos automação maior do que sua operação precisa.",
      },
    ],

    ctaHeadline: "Descubra quanto sua loja pode recuperar em vendas e horas",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação da sua operação.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },

  imobiliarias: {
    slug: "imobiliarias",
    icon: Building2,
    badge: "Imóveis",
    title: "Soluções para Imobiliárias",
    metaDescription:
      "Qualificação automática de leads e agendamento de visitas para imobiliárias.",

    heroEyebrow: "Para imobiliárias",
    heroHeadline: "Leads respondidos na hora, visitas agendadas sozinhas",
    heroSubheadline:
      "Automatize a primeira resposta ao lead, qualificação e agendamento de visitas — corretor entra só quando o lead está pronto.",
    heroCtaLabel: "Diagnosticar minha imobiliária",

    problemsHeading: "O que esfria um lead antes do corretor agir",
    problems: [
      "Leads esfriam por falta de resposta rápida fora do horário comercial",
      "Corretores perdem tempo qualificando leads que não têm perfil de compra",
      "Agendamento de visitas é feito manualmente, indo e voltando mensagens",
    ],

    automationsHeading: "Automações para o funil de captação e visita",
    automations: [
      {
        title: "Resposta imediata ao lead",
        description: "Assim que o lead chega do portal ou anúncio, recebe resposta automática em segundos.",
      },
      {
        title: "Qualificação automática",
        description: "Agente pergunta orçamento, região e prazo antes de encaminhar ao corretor certo.",
      },
      {
        title: "Agendamento de visitas sem fricção",
        description: "Lead escolhe horário direto na conversa, sincronizado com a agenda do corretor.",
      },
    ],

    flowsHeading: "O funil do lead até a visita, antes e depois",
    beforeAfter: [
      {
        label: "Primeira resposta",
        before: "Lead espera horas ou até o próximo dia útil para ser contatado",
        after: "Resposta automática em segundos, qualquer horário",
      },
      {
        label: "Qualificação",
        before: "Corretor liga para todo lead, mesmo os sem perfil de compra",
        after: "Só leads qualificados chegam até o corretor",
      },
      {
        label: "Agendamento de visita",
        before: "Troca de mensagens manual até encontrar um horário",
        after: "Lead agenda sozinho, direto na conversa",
      },
    ],

    examplesHeading: "Na prática, dentro da imobiliária",
    examples: [
      {
        title: "Lead chega do portal às 22h de domingo",
        description: "Recebe resposta automática na hora, com perguntas de qualificação, antes mesmo do escritório abrir na segunda.",
      },
      {
        title: "Corretor recebe só quem tem perfil de compra",
        description: "Lead sem orçamento compatível é filtrado automaticamente, sem consumir tempo de qualificação manual.",
      },
      {
        title: "Visita agendada sem trocar mensagem",
        description: "Lead qualificado escolhe data e horário direto na conversa, já sincronizado com a agenda do corretor responsável.",
      },
    ],

    casesHeading: "Imobiliárias que já automatizaram a captação",
    cases: [
      {
        name: "Imobiliária residencial, São Paulo",
        detail: "Time de 6 corretores",
        result: "2x mais visitas agendadas por mês",
        quote: "O lead que chegava de madrugada só era respondido no dia seguinte — hoje é na hora.",
      },
      {
        name: "Imobiliária comercial, Belo Horizonte",
        detail: "Carteira de imóveis corporativos",
        result: "-50% de tempo em qualificação manual",
        quote: "Os corretores só recebem lead que já tem orçamento e região definidos.",
      },
      {
        name: "Rede de franquias imobiliárias",
        detail: "12 corretores em 3 unidades",
        result: "Agendamento de visita em minutos",
        quote: "O lead escolhe o horário sozinho — acabou a troca de mensagem para achar uma data.",
      },
    ],

    benefitsHeading: "O que muda para a imobiliária",
    benefits: [
      "Nenhum lead esfria por demora na resposta",
      "Corretores focados só em leads qualificados",
      "Mais visitas agendadas com menos esforço manual",
      "Histórico completo de cada lead centralizado",
    ],

    toolsHeading: "Integra com o que a imobiliária já usa",
    tools: ["WhatsApp", "Portais de imóveis (Zap, Viva Real, OLX)", "CRM imobiliário", "Google Agenda"],

    roiHeading: "Retorno estimado para uma imobiliária",
    roiDisclaimer:
      "Valores estimados com base em projetos similares em imobiliárias. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "55h", hint: "Time com 3 a 8 corretores" },
      { label: "Mais visitas agendadas", value: "2x", hint: "Comparado ao processo manual" },
      { label: "Economia estimada / mês", value: "R$ 2.800", hint: "Custo de horas de qualificação manual" },
    ],

    faqHeading: "Perguntas de quem administra uma imobiliária",
    faq: [
      {
        question: "Funciona com os portais que já anunciamos?",
        answer: "Sim. Capturamos leads dos principais portais imobiliários e respondemos automaticamente assim que chegam.",
      },
      {
        question: "O lead sabe que está falando com um agente automático?",
        answer: "Sim, de forma transparente. Isso não reduz a conversão — pelo contrário, a resposta rápida aumenta o engajamento do lead.",
      },
      {
        question: "Cada corretor recebe só os leads da sua carteira?",
        answer: "Sim. A distribuição segue as regras da sua imobiliária, por região, carteira ou disponibilidade.",
      },
    ],

    ctaHeadline: "Descubra quantas visitas a mais sua imobiliária pode agendar",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação da sua captação.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },

  "prestadores-de-servico": {
    slug: "prestadores-de-servico",
    icon: Wrench,
    badge: "Serviços",
    title: "Soluções para Prestadores de Serviço",
    metaDescription:
      "Orçamento automático, agendamento e confirmação de horários para prestadores de serviço.",

    heroEyebrow: "Para prestadores de serviço",
    heroHeadline: "Orçamento e agenda sem trocar 20 mensagens no WhatsApp",
    heroSubheadline:
      "Automatize orçamentos, agendamento e confirmação de horários — menos tempo negociando por mensagem, mais tempo executando.",
    heroCtaLabel: "Diagnosticar meu negócio",

    problemsHeading: "O que consome o dia de um prestador de serviço",
    problems: [
      "Cada orçamento exige uma longa troca de mensagens manual",
      "Agenda organizada informalmente, com risco de horários conflitantes",
      "Clientes esquecem o horário marcado e cancelam em cima da hora",
    ],

    automationsHeading: "Automações para orçar, agendar e confirmar",
    automations: [
      {
        title: "Orçamento automático",
        description: "Cliente descreve o serviço e recebe uma estimativa de preço e prazo sem esperar resposta manual.",
      },
      {
        title: "Agendamento integrado",
        description: "Cliente escolhe o horário disponível direto na conversa, sem risco de conflito de agenda.",
      },
      {
        title: "Confirmação e lembrete automático",
        description: "Mensagens automáticas antes do serviço reduzem cancelamentos de última hora.",
      },
    ],

    flowsHeading: "Do primeiro contato ao serviço executado, antes e depois",
    beforeAfter: [
      {
        label: "Orçamento",
        before: "Troca de 15 a 20 mensagens até fechar um orçamento",
        after: "Estimativa automática em minutos, direto na conversa",
      },
      {
        label: "Agenda",
        before: "Caderno ou WhatsApp pessoal, risco de agendar dois clientes no mesmo horário",
        after: "Agenda centralizada, atualizada automaticamente a cada novo agendamento",
      },
      {
        label: "Confirmação",
        before: "Cliente esquece e cancela na hora, gerando furo na agenda",
        after: "Lembrete automático reduz cancelamentos de última hora",
      },
    ],

    examplesHeading: "Na prática, no dia a dia do prestador",
    examples: [
      {
        title: "Cliente pede orçamento às 21h de sábado",
        description: "Descreve o serviço pelo chat e recebe estimativa de preço e prazo na hora, sem esperar o prestador responder na segunda.",
      },
      {
        title: "Agenda evita choque de horário sozinha",
        description: "Ao tentar marcar um serviço em horário já ocupado, o sistema oferece automaticamente os horários livres seguintes.",
      },
      {
        title: "Lembrete evita furo na agenda",
        description: "Um dia antes, cliente recebe confirmação do horário marcado e pode remarcar com antecedência em vez de simplesmente faltar.",
      },
    ],

    casesHeading: "Prestadores que já automatizaram orçamento e agenda",
    cases: [
      {
        name: "Eletricista autônomo, São Paulo",
        detail: "Atendimento residencial e comercial",
        result: "-70% de tempo negociando orçamento",
        quote: "Antes eu perdia a manhã inteira respondendo mensagem de orçamento. Hoje o cliente já recebe uma estimativa na hora.",
      },
      {
        name: "Equipe de manutenção predial",
        detail: "4 técnicos, agenda compartilhada",
        result: "Zero conflitos de horário em 90 dias",
        quote: "Nunca mais marcamos dois clientes no mesmo horário sem perceber.",
      },
      {
        name: "Profissional de estética, atendimento domiciliar",
        detail: "Agenda cheia, alta demanda",
        result: "-30% de cancelamentos de última hora",
        quote: "O lembrete automático fez os clientes avisarem antes, em vez de simplesmente não aparecerem.",
      },
    ],

    benefitsHeading: "O que muda para o prestador",
    benefits: [
      "Menos tempo negociando, mais tempo executando o serviço",
      "Agenda sem conflitos e sem furos",
      "Orçamentos padronizados e mais rápidos",
      "Clientes com experiência mais profissional",
    ],

    toolsHeading: "Integra com o que o prestador já usa",
    tools: ["WhatsApp", "Google Agenda", "Planilhas", "Meios de pagamento (Pix, cartão)"],

    roiHeading: "Retorno estimado para um prestador de serviço",
    roiDisclaimer:
      "Valores estimados com base em projetos similares com prestadores de serviço. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "35h", hint: "Prestador autônomo ou pequena equipe" },
      { label: "Menos cancelamentos", value: "até 30%", hint: "Com lembretes automáticos" },
      { label: "Economia estimada / mês", value: "R$ 1.800", hint: "Custo de horas negociando por mensagem" },
    ],

    faqHeading: "Perguntas de quem presta serviço",
    faq: [
      {
        question: "Funciona mesmo sendo autônomo, sem sistema nenhum?",
        answer: "Sim. Muitos prestadores começam só com WhatsApp e Google Agenda — a automação se encaixa no que você já usa.",
      },
      {
        question: "O orçamento automático é sempre exato?",
        answer: "Ele dá uma estimativa inicial baseada nas informações do cliente. Casos que precisam de visita técnica continuam sendo avaliados por você.",
      },
      {
        question: "Consigo bloquear horários manualmente também?",
        answer: "Sim. Você mantém controle total da agenda, a automação só evita que dois clientes marquem o mesmo horário.",
      },
    ],

    ctaHeadline: "Descubra quanto tempo você pode recuperar por mês",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação do seu negócio.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },

  restaurantes: {
    slug: "restaurantes",
    icon: ChefHat,
    badge: "Alimentação",
    title: "Soluções para Restaurantes e Delivery",
    metaDescription:
      "Pedidos automáticos por chat, confirmação e atualização de status para restaurantes e delivery.",

    heroEyebrow: "Para restaurantes e delivery",
    heroHeadline: "Pedidos certos, cozinha sem travar no telefone",
    heroSubheadline:
      "Automatize pedidos por chat, confirmação e atualização de status — menos erro de anotação, mais pedidos por hora nos horários de pico.",
    heroCtaLabel: "Diagnosticar meu restaurante",

    problemsHeading: "O que trava a cozinha no horário de pico",
    problems: [
      "Telefone toca sem parar no horário de pico, atrasando a cozinha",
      "Erros de anotação geram pedidos errados e clientes insatisfeitos",
      "Cliente não sabe o status do pedido depois de finalizar",
    ],

    automationsHeading: "Automações para o fluxo de pedido até a entrega",
    automations: [
      {
        title: "Pedidos automáticos por chat",
        description: "Cliente monta o pedido direto na conversa, sem depender de atendente disponível no telefone.",
      },
      {
        title: "Confirmação automática para a cozinha",
        description: "Pedido chega padronizado e sem erro de transcrição direto na tela da cozinha.",
      },
      {
        title: "Atualização de status em tempo real",
        description: "Cliente acompanha preparo, saída para entrega e chegada sem precisar perguntar.",
      },
    ],

    flowsHeading: "Do pedido à entrega, antes e depois",
    beforeAfter: [
      {
        label: "Recebimento de pedidos",
        before: "Telefone ocupado no horário de pico, pedidos perdidos",
        after: "Pedidos entram simultaneamente pelo chat, sem fila de espera",
      },
      {
        label: "Precisão do pedido",
        before: "Erros de anotação manual geram pedido errado e retrabalho",
        after: "Pedido estruturado chega certo direto na cozinha",
      },
      {
        label: "Status do pedido",
        before: "Cliente liga perguntando \"cadê meu pedido?\"",
        after: "Atualização automática em cada etapa, sem precisar perguntar",
      },
    ],

    examplesHeading: "Na prática, numa sexta-feira de pico",
    examples: [
      {
        title: "10 pedidos entram ao mesmo tempo, sem fila",
        description: "Cada cliente monta o próprio pedido pelo chat simultaneamente, sem esperar o telefone desocupar.",
      },
      {
        title: "Cozinha recebe comanda sem erro de anotação",
        description: "Pedido chega estruturado, com itens e observações exatas do cliente, sem depender de quem atendeu o telefone.",
      },
      {
        title: "Cliente acompanha cada etapa sem ligar",
        description: "Recebe mensagem automática quando o pedido entra em preparo, sai para entrega e chega ao destino.",
      },
    ],

    casesHeading: "Restaurantes que já automatizaram o atendimento",
    cases: [
      {
        name: "Hamburgueria de delivery, zona sul",
        detail: "Pico de 80 pedidos/noite",
        result: "-80% de erros de anotação",
        quote: "O telefone parou de ser gargalo — os pedidos chegam certos direto na cozinha.",
      },
      {
        name: "Restaurante japonês, atendimento misto",
        detail: "Salão e delivery simultâneos",
        result: "Zero fila de espera no telefone",
        quote: "Antes perdíamos pedido por linha ocupada. Hoje entram todos ao mesmo tempo pelo chat.",
      },
      {
        name: "Pizzaria de bairro",
        detail: "Delivery próprio, sem app de terceiros",
        result: "Clientes param de ligar perguntando status",
        quote: "A atualização automática acabou com as ligações de \"cadê meu pedido\".",
      },
    ],

    benefitsHeading: "O que muda para o restaurante",
    benefits: [
      "Mais pedidos atendidos no horário de pico",
      "Menos erro de anotação e retrabalho na cozinha",
      "Clientes com visibilidade do status do pedido",
      "Equipe de atendimento livre para o salão",
    ],

    toolsHeading: "Integra com o que o restaurante já usa",
    tools: ["WhatsApp", "iFood/apps de delivery", "Sistemas de PDV", "Impressoras de cozinha"],

    roiHeading: "Retorno estimado para um restaurante",
    roiDisclaimer:
      "Valores estimados com base em projetos similares em restaurantes e delivery. O diagnóstico gera uma análise específica para o seu negócio.",
    roi: [
      { label: "Horas recuperadas / mês", value: "40h", hint: "Restaurante com delivery ativo" },
      { label: "Redução de erros de pedido", value: "até 80%", hint: "Com pedido estruturado por chat" },
      { label: "Economia estimada / mês", value: "R$ 2.200", hint: "Custo de horas de atendimento por telefone" },
    ],

    faqHeading: "Perguntas de quem administra um restaurante",
    faq: [
      {
        question: "Funciona junto com o iFood e outros apps?",
        answer: "Sim. A automação cobre principalmente o canal direto (WhatsApp e site próprio), reduzindo dependência de comissão de apps de terceiros.",
      },
      {
        question: "A cozinha precisa aprender um sistema novo?",
        answer: "Não. O pedido chega padronizado no fluxo que sua cozinha já usa hoje, seja tela, comanda impressa ou PDV.",
      },
      {
        question: "Dá para personalizar o cardápio e opções?",
        answer: "Sim. O cardápio, combos e opções de personalização são configurados de acordo com o que você já oferece.",
      },
    ],

    ctaHeadline: "Descubra quantos pedidos a mais sua cozinha pode atender",
    ctaSubheadline:
      "O diagnóstico é gratuito, leva 5 minutos e mostra as oportunidades de automação do seu restaurante.",
    ctaButtonLabel: "Fazer diagnóstico gratuito",
  },
};

export function getSegment(slug: string): SegmentConfig | undefined {
  return segments[slug];
}
