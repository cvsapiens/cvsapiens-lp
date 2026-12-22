import { APP_URLS } from "./en";
import type { Content } from "./types";

export const content: Content = {
  meta: {
    title: "CV Sapiens | Crie seu currículo grátis e adapte para cada vaga",
    description:
      "Monte seu currículo grátis sem criar conta e cole a descrição da vaga para adaptá-lo com as palavras do anúncio. 22 modelos testados em ATS, PDF grátis e sem cartão.",
    ogImageAlt:
      "CV Sapiens — Cole a vaga e receba seu currículo adaptado a ela. 22 modelos testados em ATS e download em PDF grátis.",
  },

  nav: {
    skip: "Ir para o conteúdo",
    mainLabel: "Navegação principal",
    languageLabel: "Idioma",
    items: {
      templates: "Modelos",
      examples: "Exemplos",
      jobMatch: "Verificador ATS",
      blog: "Blog",
      pricing: "Preços",
    },
    links: [
      { label: "Como funciona", href: "#how-it-works" },
      { label: "Modelos", href: "#templates" },
      { label: "Preços", href: "#pricing" },
      { label: "Perguntas", href: "#faq" },
    ],
    logIn: "Entrar",
    createResume: "Criar currículo",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    home: "Início do CV Sapiens",
  },

  hero: {
    title: "Cole a vaga. Receba seu currículo adaptado a ela.",
    lead: "Crie seu currículo grátis sem precisar de conta e cole qualquer anúncio para adaptá-lo com as próprias palavras da vaga.",
    primary: "Criar seu currículo",
    secondary: "Ver como funciona",
    trustLabel: "Incluído no plano gratuito",
    trust: ["Sem precisar de conta", "22 modelos", "PDF grátis"],
  },

  example: {
    scene: {
      label: "O kit de candidatura sendo montado a partir do anúncio de exemplo",
      steps: [
        "Adaptando seu currículo à vaga",
        "Escrevendo a carta de apresentação",
        "Adicionando a candidatura ao seu quadro",
      ],
      done: "Kit pronto: currículo, carta de apresentação e um cartão no seu quadro",
      replay: "Ver de novo",
      applied: "Enviada",
      company: "Fieldnote",
    },
  },

  demo: {
    label:
      "Demonstração do produto, 40 segundos: uma vaga é colada no CV Sapiens e vira um currículo adaptado, uma carta de apresentação, um cartão no quadro e preparação para entrevista",
    watch: "Ver demonstração",
    length: "0:40",
    pause: "Pausar demonstração",
    play: "Reproduzir demonstração",
    mute: "Silenciar",
    unmute: "Ativar som",
    captions: "Inglês",
  },

  howItWorks: {
    title: "Uma vaga entra. Um currículo adaptado sai.",
    lead: "Comece pelo seu currículo base gratuito e adapte uma cópia em três passos.",
    steps: [
      {
        title: "Cole a descrição da vaga",
        body: "O CV Sapiens lê o que o cargo pede — títulos, ferramentas e requisitos.",
      },
      {
        title: "Mantenha só o que for verdade",
        body: "Cada sugestão usa as palavras da própria vaga. Nada muda até você confirmar.",
      },
      {
        title: "Baixe no modelo que preferir",
        body: "Exporte em PDF ou Word. Seu currículo base original continua intacto.",
      },
    ],
    paste: {
      label: "Descrição da vaga",
      text: "Customer Success Manager, Fieldnote (Remoto). O que você precisa: 3+ anos em sucesso do cliente, onboarding de novos clientes, HubSpot ou Salesforce, renovações e expansão…",
      counts: "161 palavras coladas",
    },
    suggestion: {
      where: "Experiência · Bookwell",
      before: "Ajudava novos clientes a começar a usar a plataforma.",
      after: "Conduzi o onboarding de mais de 40 novas contas por trimestre.",
      why: "Corresponde a “onboarding de novos clientes” usando fatos que já estão no seu resumo.",
      keep: "Manter",
      skip: "Pular",
      undo: "Desfazer",
      kept: "Mantida",
      skipped: "Pulada",
      matchLabel: "Compatibilidade",
      matchOf: "de 6 obrigatórios presentes",
      groupLabel: "Alteração sugerida",
    },
    download: {
      label: "Cópia adaptada",
      file: "Rachel-Morgan-Fieldnote.pdf",
      formats: ["PDF", "DOCX", "TXT"],
    },
  },

  showcase: {
    title: "Um currículo com boa apresentação.",
    lead: "22 modelos testados para que sistemas de recrutamento leiam cada palavra. Personalize cores, fontes e espaçamento.",
    points: [
      "22 modelos, do clássico ao marcante",
      "PDF e Word, abaixo de 2,5 MB",
      "Todos os 22 grátis — sem conta para começar",
    ],
    primary: "Criar seu currículo",
    browseAll: "Ver todos os 22 modelos",
    sample: "Baixar PDF de exemplo",
    switcherLabel: "Prévia dos modelos de currículo",
    showTemplatePrefix: "Ver modelo:",
    templates: [
      {
        id: "slant",
        name: "Slant",
        tag: "Azul-marinho profissional",
        src: "/showcase/rachel-morgan-slant-navy.png",
        width: 1800,
        height: 2546,
        alt: "Currículo de uma página de Rachel Morgan para Customer Success Manager no modelo Slant com cabeçalho azul-marinho",
      },
      {
        id: "poster",
        name: "Poster",
        tag: "Editorial marcante",
        src: "/showcase/rachel-morgan-poster.png",
        width: 1800,
        height: 2546,
        alt: "Currículo de uma página de Rachel Morgan para Customer Success Manager no modelo Poster",
      },
    ],
    pdf: "/showcase/rachel-morgan-slant-navy.pdf",
    thumbCaption: "Modelo Slant · 1 página",
  },

  kit: {
    title: "Tudo o mais que a vaga pede",
    lead: "Em qualquer plano pago, cada anúncio vira um kit de candidatura organizado.",
    tabsLabel: "Recursos do kit de candidatura",
    matchCta: "Testar verificador ATS grátis",
    items: [
      {
        id: "match",
        title: "Compatibilidade com a vaga",
        body: "Mostra quais requisitos aparecem no seu currículo — palavras exatas ou sinônimos, sem chutes de IA.",
      },
      {
        id: "letter",
        title: "Carta de apresentação",
        body: "Escrita para o cargo a partir do seu currículo, pronta para editar e exportar.",
      },
      {
        id: "board",
        title: "Controle de candidaturas",
        body: "Acompanhe cada vaga de Enviada até Etapa final junto aos arquivos exatos que você enviou.",
      },
      {
        id: "prep",
        title: "Preparação para entrevista",
        body: "Perguntas prováveis, histórias tiradas do seu currículo e prática de respostas com feedback.",
      },
    ],
    match: {
      title: "Compatibilidade com a vaga",
      found: "5",
      of: "de 6 obrigatórios presentes",
      rows: [
        { requirement: "Gestão de contas", label: "Encontrado como sinônimo", status: "found" },
        { requirement: "Onboarding de clientes", label: "Encontrado", status: "found" },
        { requirement: "HubSpot", label: "Encontrado", status: "found" },
        {
          requirement: "Renovações e expansão",
          label: "Não encontrado como está escrito",
          status: "missing",
        },
      ],
      footnote: "Comparação feita com as próprias palavras da vaga e sinônimos conhecidos, sem IA.",
    },
    letter: {
      title: "Carta de apresentação · Fieldnote",
      greeting: "Olá, equipe da Fieldnote,",
      body: "Nos últimos três anos cuidei de 120 contas de pequenas empresas em uma empresa de software de agendamento, conduzindo o onboarding de mais de 40 novas contas por trimestre.",
      signoff: "Atenciosamente, Rachel Morgan",
    },
    board: {
      title: "Funil de candidaturas",
      stagesLabel: "Etapas do funil",
      stages: ["Salva", "Enviada", "Triagem", "Etapa final"],
      activeStage: "Enviada",
      company: "Fieldnote",
      role: "Customer Success Manager",
      meta: "Currículo adaptado · Carta de apresentação · Notas de entrevista",
      exports: ["PDF", "DOCX", "Pacote"],
    },
    prep: {
      title: "Preparação para entrevista",
      question: "Conte sobre um cliente que estava prestes a cancelar. O que você fez?",
      tip: "História do seu currículo: relatórios mensais de churn e retenção que sinalizaram contas em risco com antecedência.",
    },
  },

  trust: [
    {
      title: "Você continua no controle",
      body: "Cada sugestão parte do seu próprio currículo, e nada muda sem a sua aprovação.",
    },
    {
      title: "Sem renovação surpresa",
      body: "O passe de 5 dias é um pagamento único e termina sozinho.",
    },
    {
      title: "Privado por padrão",
      body: "Seu currículo nunca é vendido nem usado para treinar modelos de IA.",
    },
  ],

  pricing: {
    title: "Crie seu currículo grátis. Pague só quando estiver se candidatando.",
    lead: "Monte e baixe seu PDF de graça. Libere os kits de candidatura quando tiver vagas para enviar.",
    trustLabel: "Nossos compromissos",
    perDay: "por dia",
    plans: [
      {
        id: "free",
        name: "Gratuito",
        price: "$0",
        cadence: "para sempre",
        summary: "Monte seu currículo base e sua carta de apresentação.",
        cta: "Criar seu currículo",
        terms: "Sem conta para começar · sem cartão",
      },
      {
        id: "pass",
        name: "Passe de 5 dias",
        price: "$9.90",
        cadence: "pagamento único",
        summary: "Acesso completo por cinco dias. Feito para uma semana de candidaturas.",
        cta: "Comprar passe de 5 dias",
        terms: "Pagamento único · não renova",
        perDay: "$1.98",
        badge: "Jeito mais simples de testar",
      },
      {
        id: "monthly",
        name: "Mensal",
        price: "$24.90",
        cadence: "por mês",
        summary: "Para uma busca que dura algumas semanas.",
        cta: "Escolher Mensal",
        terms: "Renova todo mês · cancele quando quiser",
        perDay: "$0.83",
      },
      {
        id: "quarterly",
        name: "3 meses",
        price: "$59.90",
        cadence: "/ 3 meses",
        summary: "$19.97/mês — 20% menos que o Mensal.",
        cta: "Escolher 3 meses",
        terms: "Renova a cada 3 meses · cancele quando quiser",
        perDay: "$0.67",
        badge: "Menor valor por mês",
      },
    ],
    freeIncludesTitle: "O plano Gratuito inclui",
    freeIncludes: [
      "1 currículo e 1 carta de apresentação",
      "Todos os 22 modelos e estilo personalizado",
      "Download em PDF e TXT",
      "Sem precisar de conta para montar",
    ],
    premiumTitle: "Em todo plano pago, incluindo o passe",
    premiumIncludes: [
      "Currículo adaptado e carta para cada vaga",
      "Compatibilidade com a vaga em cada anúncio",
      "Preparação para entrevista com prática e feedback",
      "Importação de currículo existente (PDF)",
      "Currículos e cartas ilimitados",
      "Word (DOCX), pacotes e 40 ações de IA/dia",
    ],
    note: "Crie uma conta gratuita apenas quando quiser baixar seu PDF ou fazer upgrade. Preços em dólares americanos (USD).",
  },

  faq: {
    title: "Perguntas frequentes",
    items: [
      {
        question: "O download em PDF é mesmo gratuito?",
        answer:
          "Sim. Monte seu currículo sem criar conta e crie uma conta gratuita — sem cartão — para salvar e baixar em PDF ou TXT. Kits de candidatura, arquivos Word e recursos de IA exigem um plano pago.",
      },
      {
        question: "O passe de 5 dias renova sozinho?",
        answer:
          "Não. É um pagamento único de $9.90 USD e termina depois de cinco dias. Os planos Mensal e de 3 meses podem ser cancelados quando você quiser pela sua conta.",
      },
      {
        question: "Posso escolher quais sugestões de adaptação manter?",
        answer:
          "Sim. Cada alteração sugerida parte do que já está no seu currículo, e nada muda a menos que você clique em Manter.",
      },
      {
        question: "Meu currículo vai passar no ATS?",
        answer:
          "Nenhuma ferramenta pode garantir entrevistas, mas todos os 22 modelos são testados em CI para que leitores de PDF extraiam cada palavra, e a compatibilidade com a vaga compara seu currículo aos termos exatos do anúncio.",
      },
      {
        question: "Como funcionam a privacidade e outros idiomas?",
        answer:
          "Nunca vendemos seus dados nem treinamos modelos de IA com seu currículo (os recursos de IA usam a API da OpenAI). Tanto os documentos quanto o aplicativo funcionam em português do Brasil, inglês e espanhol.",
      },
    ],
    privacyLink: "Ler a política de privacidade",
  },

  finalCta: {
    title: "Crie seu currículo grátis. Adapte para cada vaga.",
    body: "Comece no editor agora mesmo — sem precisar de conta até baixar seu PDF.",
    primary: "Criar seu currículo",
    reassurance: "PDF grátis · Sem precisar de cartão.",
  },

  stickyCta: {
    text: "PDF grátis · sem conta para começar",
    action: "Criar currículo",
  },

  footer: {
    tagline: "Crie seu currículo grátis. Adapte para cada vaga.",
    cast: "Os personagens do CV Sapiens",
    navLabel: "Rodapé",
    columns: {
      product: {
        title: "Produto",
        howItWorks: "Como funciona",
        pricing: "Preços",
        faq: "Perguntas frequentes",
        builder: "Editor de currículo",
        logIn: "Entrar",
      },
      templatesAndExamples: {
        title: "Modelos e exemplos",
        allTemplates: "Todos os 22 modelos",
        allExamples: "Exemplos de currículo",
        templateClassic: "Modelo Classic",
        templateModern: "Modelo Modern",
        templateSlant: "Modelo Slant",
        templatePoster: "Modelo Poster",
        exampleProjectManager: "Currículo de Gerente de Projetos",
        exampleDataAnalyst: "Currículo de Analista de Dados",
      },
      toolsAndBlog: {
        title: "Ferramentas grátis e guias",
        jobMatch: "Verificador ATS grátis",
        blog: "Guias de currículo e carreira",
      },
      languages: {
        title: "Idiomas",
      },
    },
    links: [
      { label: "Como funciona", href: "#how-it-works" },
      { label: "Modelos", href: "#templates" },
      { label: "Preços", href: "#pricing" },
      { label: "Perguntas", href: "#faq" },
      { label: "Entrar", href: APP_URLS.logIn },
    ],
    legal: [
      { label: "Termos", href: APP_URLS.terms },
      { label: "Privacidade", href: APP_URLS.privacy },
    ],
    copyright: "© 2026 CV Sapiens",
  },
};
