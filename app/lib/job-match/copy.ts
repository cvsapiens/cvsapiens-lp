import type { Locale } from "../i18n/config";
import type { ResumeCheckItem } from "./analyze";

export interface JobMatchCopy {
  meta: {
    title: string;
    description: string;
    keywords: readonly string[];
    toolName: string;
    breadcrumbLabel: string;
    breadcrumbHome: string;
    breadcrumbTool: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    trustPills: readonly string[];
  };
  workspace: {
    sampleIntro: string;
    privacyBadge: string;
    jobLabel: string;
    jobPlaceholder: string;
    resumeLabel: string;
    resumePlaceholder: string;
    wordCount: (count: number) => string;
    clear: string;
    clearBoth: string;
    runButton: string;
    recheckButton: string;
    liveUpdating: string;
    emptyHint: string;
    noRequirementsDetected: string;
  };
  results: {
    summaryEyebrow: string;
    requiredShown: (found: number, total: number) => { lead: string; rest: string };
    allShown: (found: number, total: number) => { lead: string; rest: string };
    niceToHaveShown: (found: number, total: number) => string;
    exactCount: (count: number) => string;
    synonymCount: (count: number) => string;
    missingCount: (count: number) => string;
    segmentAriaLabel: string;
    titleCheckLabel: string;
    titleMatched: (title: string) => string;
    titleMissing: (title: string, missing: string[]) => string;
    yearsNote: (years: number) => string;
    filters: {
      groupLabel: string;
      all: string;
      missing: string;
      found: string;
      synonym: string;
    };
    groupRequired: string;
    groupNice: string;
    statusFound: string;
    statusFoundChoice: (matched: string) => string;
    statusSynonym: (matched: string) => string;
    statusMissing: string;
    matchedInResume: string;
    emptyFilter: string;
    missingBoxTitle: string;
    missingBoxSubtitle: string;
    allCoveredTitle: string;
    allCoveredBody: string;
    copyMissing: string;
    copiedMissing: string;
    extraKeywordsTitle: string;
    extraKeywordsLead: string;
    checksTitle: string;
    checksLead: string;
    checkPass: string;
    checkAttention: string;
    checkIssue: string;
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    primaryButton: string;
    secondaryNote: string;
    crossLinksTitle: string;
    templatesLink: string;
    examplesLink: string;
    blogLink: string;
  };
  explainer: {
    title: string;
    lead: string;
    cards: ReadonlyArray<{ title: string; body: string }>;
    disclaimer: string;
  };
  faq: {
    title: string;
    items: ReadonlyArray<{ question: string; answer: string }>;
  };
}

export const JOB_MATCH_COPY: Record<Locale, JobMatchCopy> = {
  en: {
    meta: {
      title: "Free ATS Resume Keyword & Job Match Checker | CV Sapiens",
      description:
        "Compare your resume against any job description right in your browser. Transparent counts of exact matches, synonyms, missing terms and resume checks — no AI guesswork, no upload, no account.",
      keywords: [
        "free ats resume checker",
        "resume keyword matcher",
        "job match checker",
        "ats keyword checker",
        "compare resume to job description",
        "deterministic resume matcher",
      ],
      toolName: "CV Sapiens Job Match Checker",
      breadcrumbLabel: "Breadcrumb",
      breadcrumbHome: "Home",
      breadcrumbTool: "Job match checker",
    },
    hero: {
      eyebrow: "Free browser tool · No AI guesswork",
      title: "Check your resume against the job’s own words.",
      lead: "Paste a job description and your resume text to see which requirements show up as written, which match as a synonym, and which are missing — counted deterministically in your browser.",
      trustPills: [
        "Runs locally in your browser",
        "Honest counts, never fake % scores",
        "No account or upload needed",
      ],
    },
    workspace: {
      sampleIntro: "Try an example:",
      privacyBadge: "Runs locally in your browser — your resume is never uploaded or stored.",
      jobLabel: "Job description",
      jobPlaceholder:
        "Paste the full job posting here — including Requirements and Nice-to-have sections…",
      resumeLabel: "Your resume text",
      resumePlaceholder:
        "Paste the plain text of your resume here (copy directly from your PDF, Word doc, or editor)…",
      wordCount: (count) => (count === 1 ? "1 word" : `${count} words`),
      clear: "Clear",
      clearBoth: "Clear both",
      runButton: "Check job match",
      recheckButton: "Update results",
      liveUpdating: "Live updates on — edit your resume above to watch gaps flip to Found.",
      emptyHint: "Paste both a job description and your resume text — or load one of the examples above.",
      noRequirementsDetected:
        "We could not detect specific skills or keywords in that posting yet. Paste the Requirements or Qualifications section from the job ad for a clearer breakdown.",
    },
    results: {
      summaryEyebrow: "Deterministic job match",
      requiredShown: (found, total) => ({
        lead: `${found}`,
        rest: `of ${total} required shown`,
      }),
      allShown: (found, total) => ({
        lead: `${found}`,
        rest: `of ${total} job terms shown`,
      }),
      niceToHaveShown: (found, total) => `${found} of ${total} nice to have shown`,
      exactCount: (count) => `${count} exact`,
      synonymCount: (count) => `${count} synonym`,
      missingCount: (count) => `${count} not found as written`,
      segmentAriaLabel: "Requirement coverage strip",
      titleCheckLabel: "Role title",
      titleMatched: (title) => `Your resume aligns with “${title}”.`,
      titleMissing: (title, missing) =>
        `Job title is “${title}” — missing title word${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}.`,
      yearsNote: (years) => `Posting mentions ${years}+ years of experience.`,
      filters: {
        groupLabel: "Filter requirements by match status",
        all: "All",
        missing: "Missing",
        found: "Found",
        synonym: "Synonyms",
      },
      groupRequired: "Required",
      groupNice: "Nice to have",
      statusFound: "Found",
      statusFoundChoice: (matched) => `Found (“${matched}”)`,
      statusSynonym: (matched) => `Found as “${matched}”`,
      statusMissing: "Not found as written",
      matchedInResume: "In your resume:",
      emptyFilter: "No requirements match this filter.",
      missingBoxTitle: "Missing as written",
      missingBoxSubtitle:
        "Only add terms that reflect work you actually did. Copy this checklist to review while editing.",
      allCoveredTitle: "Every detected requirement is shown",
      allCoveredBody:
        "Your resume mentions every detected requirement either directly or via a recognised synonym.",
      copyMissing: "Copy missing terms",
      copiedMissing: "Copied",
      extraKeywordsTitle: "Other terms in the posting",
      extraKeywordsLead: "Notable phrases mentioned outside the core requirement list.",
      checksTitle: "Deterministic resume checks",
      checksLead: "Fast structural checks run on your pasted text using the same rules inside CV Sapiens.",
      checkPass: "Looks good",
      checkAttention: "Worth checking",
      checkIssue: "Needs attention",
    },
    cta: {
      eyebrow: "Keep editing in CV Sapiens",
      title: "Want CV Sapiens to suggest honest edits for the missing requirements — without inventing experience?",
      body: "Paste this job into CV Sapiens to get tailored bullet suggestions checked against what your resume already says. Nothing changes until you click Keep, and all 22 ATS-tested templates export free as PDF.",
      primaryButton: "Create your resume free",
      secondaryNote: "No account needed to build · 22 templates · Free PDF download",
      crossLinksTitle: "Explore more free resources",
      templatesLink: "Browse 22 ATS-tested templates",
      examplesLink: "See real resume examples",
      blogLink: "Read resume & ATS guides",
    },
    explainer: {
      title: "How our deterministic matcher works — no AI guesswork",
      lead: "Most online “ATS checkers” invent an arbitrary percentage using hidden prompts. CV Sapiens counts real words with transparent rules.",
      cards: [
        {
          title: "Whole words and real synonyms",
          body: "Matches respect token boundaries so “Java” never counts inside “JavaScript” and “SQL” never counts inside “NoSQL”. Recognised equivalents and implications — like PostgreSQL for SQL or k8s for Kubernetes — are labelled transparently as “Found as”.",
        },
        {
          title: "Transparent counts, never fake scores",
          body: "Hiring software does not run on a universal 0–100% score. Seeing “6 of 8 required shown” plus the exact missing wording tells you what to review in seconds without invented math.",
        },
        {
          title: "Zero uploads, zero server calls",
          body: "Every check executes locally in JavaScript inside your browser tab. Your resume text is never sent to a server, stored in a database, or fed into an AI model.",
        },
      ],
      disclaimer:
        "No tool can guarantee interviews, job offers, or ATS acceptance. Use this report to spot honest wording gaps you can back up with real experience.",
    },
    faq: {
      title: "Common questions",
      items: [
        {
          question: "Why doesn’t CV Sapiens show an “ATS percentage score”?",
          answer:
            "Because no universal ATS percentage exists. Different hiring teams configure search filters, knock-out questions, and human reviews differently. Reporting exact counts — such as 6 of 8 required terms shown, broken down into exact matches, synonyms, and missing terms — is honest and directly actionable.",
        },
        {
          question: "Is my resume uploaded to a server or used to train AI?",
          answer:
            "No. This job match checker runs 100% locally inside your browser with zero API calls. Your resume text never leaves your device when you use this tool.",
        },
        {
          question: "How does synonym and implied skill matching work?",
          answer:
            "Our curated trilingual skill dictionary maps common abbreviations, translations, and clear technical implications. For example, if a posting asks for SQL and your resume lists PostgreSQL, or asks for Kubernetes and you wrote k8s, it shows “Found as PostgreSQL” or “Found as k8s” so you can decide whether to also spell out the job’s exact phrasing.",
        },
        {
          question: "Will matching every keyword guarantee my resume passes an ATS?",
          answer:
            "No tool can guarantee ATS acceptance or interviews. Keyword alignment helps recruiters and search filters find relevant experience faster, alongside clean PDF text extractability and clear impact bullets. Never stuff keywords or add skills you do not have.",
        },
        {
          question: "What does the full CV Sapiens app add on top of this free tool?",
          answer:
            "In CV Sapiens, you can build your base resume free across 22 parseability-tested templates and download a free PDF. Paid plans (starting with a one-time $9.90 5-day pass that doesn’t renew) turn each job posting into an application kit with verified tailoring suggestions, a matching cover letter, a job tracker, and interview prep.",
        },
      ],
    },
  },

  "pt-BR": {
    meta: {
      title: "Verificador de Currículo ATS e Compatibilidade com a Vaga Grátis | CV Sapiens",
      description:
        "Compare seu currículo com a descrição da vaga direto no navegador. Veja quantos requisitos aparecem exatamente, por sinônimo ou estão ausentes — sem nota falsa de IA, sem envio de dados e sem cadastro.",
      keywords: [
        "verificador de curriculo ats gratis",
        "compatibilidade com a vaga",
        "palavras-chave curriculo ats",
        "analisador de curriculo gratis",
        "comparar curriculo com vaga",
        "teste ats curriculo",
      ],
      toolName: "Verificador de Compatibilidade com a Vaga — CV Sapiens",
      breadcrumbLabel: "Navegação estrutural",
      breadcrumbHome: "Início",
      breadcrumbTool: "Verificador ATS",
    },
    hero: {
      eyebrow: "Ferramenta gratuita no navegador · Sem chute de IA",
      title: "Compare seu currículo com as palavras da vaga.",
      lead: "Cole a descrição da vaga e o texto do seu currículo para ver quais requisitos aparecem exatamente como escritos, quais batem por sinônimo e quais faltam — contado de forma determinística no seu navegador.",
      trustPills: [
        "Roda localmente no navegador",
        "Contagem real, sem porcentagem inventada",
        "Sem cadastro e sem envio do arquivo",
      ],
    },
    workspace: {
      sampleIntro: "Testar com exemplo:",
      privacyBadge: "Roda localmente no seu navegador — seu currículo nunca é enviado nem armazenado.",
      jobLabel: "Descrição da vaga",
      jobPlaceholder:
        "Cole aqui o texto completo da vaga — incluindo seções de Requisitos e Diferenciais…",
      resumeLabel: "Texto do seu currículo",
      resumePlaceholder:
        "Cole aqui o texto do seu currículo (copiado do PDF, Word ou do seu editor)…",
      wordCount: (count) => (count === 1 ? "1 palavra" : `${count} palavras`),
      clear: "Limpar",
      clearBoth: "Limpar tudo",
      runButton: "Verificar compatibilidade",
      recheckButton: "Atualizar análise",
      liveUpdating:
        "Atualização ao vivo ligada — edite seu currículo acima e veja os pontos mudarem na hora.",
      emptyHint:
        "Cole a descrição da vaga e o texto do seu currículo — ou carregue um dos exemplos acima.",
      noRequirementsDetected:
        "Ainda não identificamos requisitos ou palavras-chave específicos nesse texto. Cole a seção de Requisitos ou Qualificações da vaga para uma leitura mais completa.",
    },
    results: {
      summaryEyebrow: "Compatibilidade com a vaga",
      requiredShown: (found, total) => ({
        lead: `${found}`,
        rest: `de ${total} obrigatórios encontrados`,
      }),
      allShown: (found, total) => ({
        lead: `${found}`,
        rest: `de ${total} termos da vaga encontrados`,
      }),
      niceToHaveShown: (found, total) => `${found} de ${total} desejáveis encontrados`,
      exactCount: (count) => `${count} exatos`,
      synonymCount: (count) => `${count} por sinônimo`,
      missingCount: (count) => `${count} não encontrados como escritos`,
      segmentAriaLabel: "Faixa de cobertura dos requisitos",
      titleCheckLabel: "Cargo da vaga",
      titleMatched: (title) => `Seu currículo já conversa com o cargo “${title}”.`,
      titleMissing: (title, missing) =>
        `O cargo da vaga é “${title}” — palavra${missing.length === 1 ? "" : "s"} ausente${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}.`,
      yearsNote: (years) => `A vaga menciona ${years}+ anos de experiência.`,
      filters: {
        groupLabel: "Filtrar requisitos por status",
        all: "Todos",
        missing: "Ausentes",
        found: "Encontrados",
        synonym: "Sinônimos",
      },
      groupRequired: "Obrigatório",
      groupNice: "Desejável",
      statusFound: "Encontrado",
      statusFoundChoice: (matched) => `Encontrado (“${matched}”)`,
      statusSynonym: (matched) => `Encontrado como “${matched}”`,
      statusMissing: "Não encontrado como escrito",
      matchedInResume: "No seu currículo:",
      emptyFilter: "Nenhum requisito corresponde a este filtro.",
      missingBoxTitle: "Não encontrados como escritos",
      missingBoxSubtitle:
        "Inclua apenas termos que correspondam à sua experiência real. Copie a lista para revisar enquanto edita.",
      allCoveredTitle: "Todos os requisitos identificados aparecem no currículo",
      allCoveredBody:
        "Seu currículo cobre cada requisito identificado de forma direta ou por meio de um sinônimo reconhecido.",
      copyMissing: "Copiar termos ausentes",
      copiedMissing: "Copiado",
      extraKeywordsTitle: "Outros termos da vaga",
      extraKeywordsLead: "Expressões recorrentes fora da lista principal de requisitos.",
      checksTitle: "Verificações determinísticas do currículo",
      checksLead: "Regras objetivas aplicadas ao texto colado, usando a mesma base do CV Sapiens.",
      checkPass: "Tudo certo",
      checkAttention: "Vale revisar",
      checkIssue: "Precisa de atenção",
    },
    cta: {
      eyebrow: "Continue editando no CV Sapiens",
      title: "Quer que o CV Sapiens sugira ajustes honestos para os requisitos que faltam — sem inventar experiência?",
      body: "Cole essa vaga no CV Sapiens para receber sugestões conferidas contra o que seu currículo já diz. Nada muda até você aceitar, e todos os 22 modelos testados para leitura por ATS têm download gratuito em PDF.",
      primaryButton: "Criar currículo grátis",
      secondaryNote: "Sem conta para começar · 22 modelos · Download em PDF grátis",
      crossLinksTitle: "Explore outros recursos gratuitos",
      templatesLink: "Ver 22 modelos testados para ATS",
      examplesLink: "Ver exemplos de currículo",
      blogLink: "Ler guias sobre currículo e ATS",
    },
    explainer: {
      title: "Como funciona nossa análise determinística — sem chute de IA",
      lead: "A maioria dos “verificadores de ATS” inventa uma nota de 0 a 100 com IA. O CV Sapiens conta termos reais com regras transparentes.",
      cards: [
        {
          title: "Palavras inteiras e sinônimos reais",
          body: "A busca respeita fronteiras de palavra: “Java” não conta dentro de “JavaScript” e “SQL” não conta em “NoSQL”. Equivalências claras — como PostgreSQL para SQL, k8s para Kubernetes ou English para Inglês — aparecem como “Encontrado como”.",
        },
        {
          title: "Contagem transparente, nunca porcentagem inventada",
          body: "Sistemas de recrutamento não usam uma nota única universal. Ver “6 de 8 obrigatórios encontrados” junto com os termos exatos que faltam ajuda você a decidir o que ajustar em segundos.",
        },
        {
          title: "Privacidade total no navegador",
          body: "Todas as verificações rodam em JavaScript dentro da sua aba. O texto do seu currículo nunca sai do seu dispositivo, não vai para servidor e não treina modelos de IA.",
        },
      ],
      disclaimer:
        "Nenhuma ferramenta pode garantir entrevistas, propostas ou aprovação em ATS. Use o relatório para identificar lacunas reais de vocabulário que você pode sustentar na entrevista.",
    },
    faq: {
      title: "Perguntas frequentes",
      items: [
        {
          question: "Por que o CV Sapiens não mostra uma “nota percentual de ATS”?",
          answer:
            "Porque não existe uma porcentagem universal de ATS. Cada empresa configura filtros, triagens e leituras humanas de um jeito. Mostrar contagens reais — como 6 de 8 requisitos obrigatórios encontrados, separando exatos, sinônimos e ausentes — é mais honesto e útil.",
        },
        {
          question: "Meu currículo é enviado para algum servidor ou usado para treinar IA?",
          answer:
            "Não. Este verificador roda 100% no seu navegador, sem chamadas de servidor nem uso de IA. O texto do seu currículo não sai do seu computador ou celular.",
        },
        {
          question: "Como funciona a detecção de sinônimos e habilidades implícitas?",
          answer:
            "Nosso dicionário trilíngue reconhece abreviações, traduções entre português, inglês e espanhol e relações diretas. Se a vaga pede SQL e seu currículo traz PostgreSQL, ou pede Excel e você escreveu PROCV ou tabelas dinâmicas, mostramos “Encontrado como” para você ver exatamente o que casou.",
        },
        {
          question: "Incluir todas as palavras-chave garante que meu currículo passe no ATS?",
          answer:
            "Nenhuma ferramenta pode garantir aprovação em ATS ou entrevistas. Usar o vocabulário correto ajuda recrutadores e filtros a encontrarem sua experiência com mais facilidade, junto com um PDF legível e resultados concretos. Nunca repita palavras artificialmente nem adicione habilidades que você não domina.",
        },
        {
          question: "O que o aplicativo CV Sapiens oferece além desta ferramenta gratuita?",
          answer:
            "No CV Sapiens você cria seu currículo base grátis com 22 modelos testados para leitura por ATS e baixa o PDF sem pagar. Nos planos pagos (a partir do Passe de 5 dias por US$ 9,90, pagamento único que não renova), cada vaga vira um kit de candidatura com sugestões de adaptação, carta de apresentação, funil de candidaturas e preparação para entrevista.",
        },
      ],
    },
  },

  es: {
    meta: {
      title: "Verificador de Currículum ATS y Encaje con la Oferta Gratis | CV Sapiens",
      description:
        "Compara tu currículum con la descripción de la oferta directamente en tu navegador. Conteo transparente de requisitos exactos, sinónimos y ausentes — sin nota inventada de IA, sin subir archivos ni registro.",
      keywords: [
        "verificador de curriculum ats gratis",
        "comprobar curriculum ats",
        "encaje con la oferta",
        "palabras clave curriculum ats",
        "comparar curriculum con oferta de empleo",
        "analizador de curriculum gratis",
      ],
      toolName: "Verificador de Encaje con la Oferta — CV Sapiens",
      breadcrumbLabel: "Ruta de navegación",
      breadcrumbHome: "Inicio",
      breadcrumbTool: "Verificador ATS",
    },
    hero: {
      eyebrow: "Herramienta gratuita en el navegador · Sin suposiciones de IA",
      title: "Comprueba tu currículum con las palabras de la oferta.",
      lead: "Pega la descripción de la oferta y el texto de tu currículum para ver qué requisitos aparecen tal cual, cuáles coinciden por sinónimo y cuáles faltan — contado de forma determinista en tu navegador.",
      trustPills: [
        "Funciona localmente en tu navegador",
        "Conteos reales, sin porcentajes inventados",
        "Sin cuenta ni subida de archivos",
      ],
    },
    workspace: {
      sampleIntro: "Probar con un ejemplo:",
      privacyBadge: "Funciona localmente en tu navegador — tu currículum nunca se sube ni se guarda.",
      jobLabel: "Descripción de la oferta",
      jobPlaceholder:
        "Pega aquí la oferta completa — incluyendo las secciones de Requisitos y Deseables…",
      resumeLabel: "Texto de tu currículum",
      resumePlaceholder:
        "Pega aquí el texto de tu currículum (copiado desde tu PDF, Word o editor)…",
      wordCount: (count) => (count === 1 ? "1 palabra" : `${count} palabras`),
      clear: "Borrar",
      clearBoth: "Borrar todo",
      runButton: "Comprobar encaje",
      recheckButton: "Actualizar análisis",
      liveUpdating:
        "Actualización en vivo activada — edita tu currículum arriba y mira cómo cambian los resultados.",
      emptyHint:
        "Pega tanto la descripción de la oferta como el texto de tu currículum — o carga uno de los ejemplos de arriba.",
      noRequirementsDetected:
        "Todavía no hemos detectado requisitos o términos concretos en esa oferta. Pega la sección de Requisitos o Cualificaciones para obtener un desglose claro.",
    },
    results: {
      summaryEyebrow: "Encaje con la oferta",
      requiredShown: (found, total) => ({
        lead: `${found}`,
        rest: `de ${total} obligatorios presentes`,
      }),
      allShown: (found, total) => ({
        lead: `${found}`,
        rest: `de ${total} términos de la oferta presentes`,
      }),
      niceToHaveShown: (found, total) => `${found} de ${total} deseables presentes`,
      exactCount: (count) => `${count} exactos`,
      synonymCount: (count) => `${count} por sinónimo`,
      missingCount: (count) => `${count} no encontrados tal cual`,
      segmentAriaLabel: "Barra de cobertura de requisitos",
      titleCheckLabel: "Nombre del puesto",
      titleMatched: (title) => `Tu currículum coincide con el puesto “${title}”.`,
      titleMissing: (title, missing) =>
        `El puesto es “${title}” — palabra${missing.length === 1 ? "" : "s"} ausente${missing.length === 1 ? "" : "s"}: ${missing.join(", ")}.`,
      yearsNote: (years) => `La oferta menciona ${years}+ años de experiencia.`,
      filters: {
        groupLabel: "Filtrar requisitos por estado",
        all: "Todos",
        missing: "Ausentes",
        found: "Encontrados",
        synonym: "Sinónimos",
      },
      groupRequired: "Obligatorio",
      groupNice: "Deseable",
      statusFound: "Encontrado",
      statusFoundChoice: (matched) => `Encontrado (“${matched}”)`,
      statusSynonym: (matched) => `Encontrado como “${matched}”`,
      statusMissing: "No encontrado tal cual",
      matchedInResume: "En tu currículum:",
      emptyFilter: "Ningún requisito coincide con este filtro.",
      missingBoxTitle: "No encontrados tal cual",
      missingBoxSubtitle:
        "Añade solo términos que correspondan a experiencia real. Copia la lista para revisarla mientras editas.",
      allCoveredTitle: "Todos los requisitos detectados aparecen en el currículum",
      allCoveredBody:
        "Tu currículum muestra cada requisito detectado de forma directa o mediante un sinónimo reconocido.",
      copyMissing: "Copiar términos ausentes",
      copiedMissing: "Copiado",
      extraKeywordsTitle: "Otros términos de la oferta",
      extraKeywordsLead: "Expresiones relevantes fuera de la lista principal de requisitos.",
      checksTitle: "Comprobaciones deterministas del currículum",
      checksLead: "Reglas objetivas aplicadas al texto pegado, con el mismo motor de CV Sapiens.",
      checkPass: "Correcto",
      checkAttention: "Conviene revisar",
      checkIssue: "Requiere atención",
    },
    cta: {
      eyebrow: "Sigue editando en CV Sapiens",
      title: "¿Quieres que CV Sapiens te sugiera ajustes honestos para los requisitos que faltan — sin inventar experiencia?",
      body: "Pega esta oferta en CV Sapiens para recibir sugerencias contrastadas con lo que tu currículum ya dice. Nada cambia hasta que tú lo aceptes, y las 22 plantillas probadas para lectura por ATS se descargan gratis en PDF.",
      primaryButton: "Crear currículum gratis",
      secondaryNote: "Sin cuenta para empezar · 22 plantillas · Descarga PDF gratis",
      crossLinksTitle: "Explora más recursos gratuitos",
      templatesLink: "Ver 22 plantillas probadas para ATS",
      examplesLink: "Ver ejemplos de currículum",
      blogLink: "Leer guías de currículum y ATS",
    },
    explainer: {
      title: "Cómo funciona nuestro motor determinista — sin suposiciones de IA",
      lead: "La mayoría de los “verificadores ATS” inventan un porcentaje oculto con IA. CV Sapiens cuenta palabras reales con reglas transparentes.",
      cards: [
        {
          title: "Palabras completas y sinónimos reales",
          body: "El motor respeta límites de palabra: “Java” nunca cuenta dentro de “JavaScript” ni “SQL” dentro de “NoSQL”. Las equivalencias claras — como PostgreSQL para SQL, k8s para Kubernetes o English para Inglés — se muestran como “Encontrado como”.",
        },
        {
          title: "Conteos transparentes, nunca notas inventadas",
          body: "El software de selección no funciona con un porcentaje universal del 0 al 100 %. Ver “6 de 8 obligatorios presentes” junto con las palabras que faltan te indica qué revisar en segundos.",
        },
        {
          title: "Sin subidas y sin llamadas al servidor",
          body: "Cada comprobación se ejecuta en JavaScript dentro de tu pestaña del navegador. Tu currículum nunca sale de tu dispositivo ni se utiliza para entrenar modelos de IA.",
        },
      ],
      disclaimer:
        "Ninguna herramienta puede garantizar entrevistas, ofertas ni aceptación en un ATS. Usa este informe para detectar huecos reales de vocabulario que puedas defender con tu experiencia.",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        {
          question: "¿Por qué CV Sapiens no muestra un “porcentaje ATS”?",
          answer:
            "Porque no existe un porcentaje ATS universal. Cada equipo de selección configura filtros, preguntas eliminatorias y revisiones humanas a su manera. Mostrar conteos reales — como 6 de 8 requisitos obligatorios presentes, distinguiendo exactos, sinónimos y ausentes — es más transparente y útil.",
        },
        {
          question: "¿Mi currículum se sube a algún servidor o se usa para entrenar IA?",
          answer:
            "No. Este verificador funciona al 100 % en tu navegador sin llamadas al servidor ni uso de IA. El texto de tu currículum nunca sale de tu dispositivo.",
        },
        {
          question: "¿Cómo funciona la detección de sinónimos y habilidades implícitas?",
          answer:
            "Nuestro diccionario trilingüe reconoce abreviaturas, traducciones entre español, inglés y portugués, e implicaciones técnicas claras. Por ejemplo, si la oferta pide SQL y tu currículum incluye PostgreSQL, o pide Excel y mencionas tablas dinámicas o BUSCARV, lo mostramos como “Encontrado como”.",
        },
        {
          question: "¿Coincidir en todas las palabras clave garantiza pasar un ATS?",
          answer:
            "Ninguna herramienta puede garantizar pasar un ATS ni conseguir entrevistas. Alinear el vocabulario ayuda a que reclutadores y filtros encuentren tu experiencia antes, junto con un PDF legible y logros concretos. Nunca repitas palabras artificialmente ni incluyas habilidades que no tienes.",
        },
        {
          question: "¿Qué añade la aplicación completa de CV Sapiens a esta herramienta gratuita?",
          answer:
            "En CV Sapiens puedes crear tu currículum base gratis en 22 plantillas probadas para lectura por ATS y descargar el PDF sin coste. Los planes de pago (desde un Pase de 5 días por 9,90 USD en pago único que no se renueva) convierten cada oferta en un kit de candidatura con sugerencias de adaptación, carta de presentación, seguimiento y preparación para la entrevista.",
        },
      ],
    },
  },
};

export interface FormattedCheckCopy {
  title: string;
  detail: string;
}

const DOC_LABELS: Record<Locale, Record<string, string>> = {
  en: { ssn: "SSN", cpf: "CPF", rg: "RG", dni: "DNI", nie: "NIE" },
  "pt-BR": { ssn: "SSN", cpf: "CPF", rg: "RG", dni: "DNI", nie: "NIE" },
  es: { ssn: "SSN", cpf: "CPF", rg: "RG", dni: "DNI", nie: "NIE" },
};

/** Formats each deterministic resume check into calm, factual copy for the active locale. */
export function formatResumeCheck(
  check: ResumeCheckItem,
  locale: Locale,
): FormattedCheckCopy {
  const d = check.details;

  if (check.id === "contact") {
    const missing: string[] = [];
    if (!d.hasEmail) {
      missing.push(locale === "pt-BR" ? "e-mail" : locale === "es" ? "correo electrónico" : "email");
    }
    if (!d.hasPhone) {
      missing.push(locale === "pt-BR" ? "telefone" : locale === "es" ? "teléfono" : "phone");
    }
    if (!d.hasLink) {
      missing.push("LinkedIn / URL");
    }

    if (locale === "pt-BR") {
      if (check.status === "pass") {
        return {
          title: "Dados de contato visíveis",
          detail: d.hasLink
            ? "E-mail, telefone e link profissional encontrados no texto."
            : "E-mail e telefone encontrados no texto.",
        };
      }
      return {
        title: !d.hasEmail ? "E-mail não encontrado" : "Contato pode ficar mais completo",
        detail: `Não encontramos ${missing.join(", ")} no texto colado. Deixe seus dados de contato em texto selecionável no topo do currículo.`,
      };
    }

    if (locale === "es") {
      if (check.status === "pass") {
        return {
          title: "Datos de contacto visibles",
          detail: d.hasLink
            ? "Correo electrónico, teléfono y enlace profesional encontrados en el texto."
            : "Correo electrónico y teléfono encontrados en el texto.",
        };
      }
      return {
        title: !d.hasEmail ? "Correo electrónico no encontrado" : "Contacto incompleto",
        detail: `No encontramos ${missing.join(", ")} en el texto pegado. Incluye tus datos de contacto como texto seleccionable arriba.`,
      };
    }

    if (check.status === "pass") {
      return {
        title: "Contact details present",
        detail: d.hasLink
          ? "Email, phone number, and a profile link were found in your text."
          : "Email and phone number were found in your text.",
      };
    }
    return {
      title: !d.hasEmail ? "Email address not found" : "Contact header could be fuller",
      detail: `Missing ${missing.join(", ")} in the pasted text. Keep contact details as selectable text at the top of your resume.`,
    };
  }

  if (check.id === "metrics") {
    const count = d.metricLines ?? 0;
    if (locale === "pt-BR") {
      if (count >= 3) {
        return {
          title: `Resultados quantificados (${count} linhas)`,
          detail: "Seu currículo traz números, percentuais ou escala para dar contexto ao impacto.",
        };
      }
      if (count > 0) {
        return {
          title: `Poucos resultados com números (${count} linha${count === 1 ? "" : "s"})`,
          detail: "Adicione volume, percentual, prazo ou porte em mais tópicos de experiência sempre que tiver dados reais.",
        };
      }
      return {
        title: "Nenhum resultado quantificado encontrado",
        detail: "Incluir números reais (contas atendidas, %, redução de tempo, receita) ajuda recrutadores a dimensionarem seu trabalho.",
      };
    }

    if (locale === "es") {
      if (count >= 3) {
        return {
          title: `Resultados cuantificados (${count} líneas)`,
          detail: "Tu currículum incluye cifras, porcentajes o escala que concretan tu impacto.",
        };
      }
      if (count > 0) {
        return {
          title: `Pocos logros con cifras (${count} línea${count === 1 ? "" : "s"})`,
          detail: "Añade volumen, porcentaje, plazos o alcance en más puntos de experiencia cuando tengas datos reales.",
        };
      }
      return {
        title: "Sin resultados cuantificados",
        detail: "Incluir cifras reales (clientes, %, tiempo ahorrado, volumen) ayuda a dimensionar tu impacto.",
      };
    }

    if (count >= 3) {
      return {
        title: `Quantified results (${count} lines)`,
        detail: "Multiple lines include concrete numbers, percentages, or scale.",
      };
    }
    if (count > 0) {
      return {
        title: `Light on numbers (${count} line${count === 1 ? "" : "s"})`,
        detail: "Where you have real numbers (accounts, %, time saved, volume), add them to strengthen key bullets.",
      };
    }
    return {
      title: "No quantified results found",
      detail: "Adding real numbers (volume, percentages, team size, revenue) makes experience easier to evaluate.",
    };
  }

  if (check.id === "length") {
    const words = d.wordCount ?? 0;
    if (locale === "pt-BR") {
      if (check.status === "pass") {
        return {
          title: `Extensão equilibrada (${words} palavras)`,
          detail: "Dentro da faixa usual de 1 a 2 páginas (~240 a 950 palavras).",
        };
      }
      if (words < 240) {
        return {
          title: `Texto curto (${words} palavras)`,
          detail: "Currículos abaixo de ~240 palavras costumam omitir contexto relevante das experiências e ferramentas usadas.",
        };
      }
      return {
        title: `Texto longo (${words} palavras)`,
        detail: "Acima de ~950 palavras, o currículo tende a passar de 2 páginas. Priorize o que conversa diretamente com esta vaga.",
      };
    }

    if (locale === "es") {
      if (check.status === "pass") {
        return {
          title: `Extensión equilibrada (${words} palabras)`,
          detail: "Dentro del rango habitual de 1 a 2 páginas (~240 a 950 palabras).",
        };
      }
      if (words < 240) {
        return {
          title: `Texto breve (${words} palabras)`,
          detail: "Por debajo de ~240 palabras suelen faltar detalles concretos de tus funciones, herramientas y logros.",
        };
      }
      return {
        title: `Texto extenso (${words} palabras)`,
        detail: "Por encima de ~950 palabras el currículum suele superar las 2 páginas. Prioriza lo más relevante para esta oferta.",
      };
    }

    if (check.status === "pass") {
      return {
        title: `Balanced length (${words} words)`,
        detail: "Right in the typical 1–2 page range (~240 to 950 words).",
      };
    }
    if (words < 240) {
      return {
        title: `Short resume (${words} words)`,
        detail: "Under ~240 words often leaves out key project context, tools, or outcomes recruiters look for.",
      };
    }
    return {
      title: `Long resume (${words} words)`,
      detail: "Above ~950 words often spills past two pages. Trim older details that do not support this role.",
    };
  }

  if (check.id === "repetition") {
    const repeated = d.repeatedTerms ?? [];
    const block = Boolean(d.hasKeywordBlock);

    if (locale === "pt-BR") {
      if (check.status === "pass") {
        return {
          title: "Sem excesso de repetição",
          detail: "Nenhum termo da vaga aparece repetido em excesso nem em bloco artificial de palavras-chave.",
        };
      }
      const notes: string[] = [];
      if (repeated.length > 0) {
        notes.push(
          `Termo${repeated.length > 1 ? "s" : ""} muito repetido${repeated.length > 1 ? "s" : ""}: ${repeated
            .slice(0, 3)
            .map((r) => `“${r.term}” (${r.count}×)`)
            .join(", ")}.`,
        );
      }
      if (block) {
        notes.push("Há uma linha longa de termos separados por vírgula que pode parecer preenchimento artificial.");
      }
      return {
        title: "Sinal de repetição de palavras-chave",
        detail: notes.join(" "),
      };
    }

    if (locale === "es") {
      if (check.status === "pass") {
        return {
          title: "Sin exceso de repetición",
          detail: "Ningún término de la oferta se repite en exceso ni forma un bloque artificial de palabras clave.",
        };
      }
      const notes: string[] = [];
      if (repeated.length > 0) {
        notes.push(
          `Término${repeated.length > 1 ? "s" : ""} muy repetido${repeated.length > 1 ? "s" : ""}: ${repeated
            .slice(0, 3)
            .map((r) => `“${r.term}” (${r.count}×)`)
            .join(", ")}.`,
        );
      }
      if (block) {
        notes.push("Hay una lista muy larga de términos separados por comas que puede parecer relleno.");
      }
      return {
        title: "Señal de repetición excesiva",
        detail: notes.join(" "),
      };
    }

    if (check.status === "pass") {
      return {
        title: "No keyword stuffing signals",
        detail: "Matched terms appear naturally without heavy repetition or long comma-separated keyword blocks.",
      };
    }
    const notes: string[] = [];
    if (repeated.length > 0) {
      notes.push(
        `Repeated heavily: ${repeated
          .slice(0, 3)
          .map((r) => `“${r.term}” (${r.count}×)`)
          .join(", ")}.`,
      );
    }
    if (block) {
      notes.push("Detected a dense list of 12+ comma-separated terms that can read like a keyword dump.");
    }
    return {
      title: "Keyword repetition signal",
      detail: notes.join(" "),
    };
  }

  if (check.id === "personalData") {
    const flags = d.personalDataFlags ?? [];
    const labels = flags.map((flag) => {
      if (flag.kind === "idNumber") return DOC_LABELS[locale][flag.document] ?? flag.document.toUpperCase();
      if (flag.kind === "maritalStatus") {
        return locale === "pt-BR" ? "estado civil" : locale === "es" ? "estado civil" : "marital status";
      }
      if (flag.kind === "dateOfBirth") {
        return locale === "pt-BR" ? "data de nascimento/idade" : locale === "es" ? "fecha de nacimiento/edad" : "date of birth/age";
      }
      if (flag.kind === "health") {
        return locale === "pt-BR" ? "dado de saúde" : locale === "es" ? "dato de salud" : "health detail";
      }
      if (flag.kind === "streetAddress") {
        return locale === "pt-BR" ? "endereço completo/CEP" : locale === "es" ? "dirección completa" : "full street address";
      }
      return locale === "pt-BR" ? "menção a foto" : locale === "es" ? "mención de foto" : "photo mention";
    });

    if (locale === "pt-BR") {
      if (flags.length === 0) {
        return {
          title: "Sem dados pessoais desnecessários",
          detail: "Não encontramos CPF, RG, estado civil, data de nascimento nem endereço completo.",
        };
      }
      return {
        title: "Dados pessoais desnecessários detectados",
        detail: `Encontramos ${labels.join(", ")}. Por privacidade (LGPD) e padrão atual de recrutamento, basta cidade e estado.`,
      };
    }

    if (locale === "es") {
      if (flags.length === 0) {
        return {
          title: "Sin datos personales innecesarios",
          detail: "No encontramos DNI/NIE, estado civil, datos de salud ni dirección postal completa.",
        };
      }
      return {
        title: "Datos personales innecesarios detectados",
        detail: `Encontramos ${labels.join(", ")}. Por privacidad, normalmente basta con indicar ciudad y país.`,
      };
    }

    if (flags.length === 0) {
      return {
        title: "No unnecessary personal data",
        detail: "No government ID numbers, marital status, birth date, or full street address detected.",
      };
    }
    return {
      title: "Unnecessary personal data detected",
      detail: `Found ${labels.join(", ")}. For privacy and modern hiring norms, city and state/country are enough.`,
    };
  }

  // wording check (weak openers & clichés)
  const weak = d.weakExamples ?? [];
  const cliches = d.clicheExamples ?? [];

  if (locale === "pt-BR") {
    if (check.status === "pass") {
      return {
        title: "Verbos diretos, sem clichês comuns",
        detail: "Não encontramos aberturas passivas (“Responsável por…”) nem clichês genéricos.",
      };
    }
    const parts: string[] = [];
    if (weak.length > 0) {
      parts.push(`Abertura passiva: ${weak.map((w) => `“${w}…”`).join(", ")}.`);
    }
    if (cliches.length > 0) {
      parts.push(`Clichê encontrado: ${cliches.map((c) => `“${c}”`).join(", ")}.`);
    }
    parts.push("Troque por ações concretas que mostrem o que você entregou.");
    return {
      title: "Trechos que podem ficar mais diretos",
      detail: parts.join(" "),
    };
  }

  if (locale === "es") {
    if (check.status === "pass") {
      return {
        title: "Redacción directa, sin tópicos",
        detail: "No encontramos inicios pasivos (“Responsable de…”) ni frases genéricas habituales.",
      };
    }
    const parts: string[] = [];
    if (weak.length > 0) {
      parts.push(`Inicio pasivo: ${weak.map((w) => `“${w}…”`).join(", ")}.`);
    }
    if (cliches.length > 0) {
      parts.push(`Tópico detectado: ${cliches.map((c) => `“${c}”`).join(", ")}.`);
    }
    parts.push("Sustitúyelo por verbos de acción que describan lo que lograste.");
    return {
      title: "Expresiones que pueden ser más concretas",
      detail: parts.join(" "),
    };
  }

  if (check.status === "pass") {
    return {
      title: "Direct phrasing, no common clichés",
      detail: "No duty-style openers (“Responsible for…”, “Helped…”) or generic buzzwords detected.",
    };
  }
  const parts: string[] = [];
  if (weak.length > 0) {
    parts.push(`Duty-style opener: ${weak.map((w) => `“${w}…”`).join(", ")}.`);
  }
  if (cliches.length > 0) {
    parts.push(`Generic cliché: ${cliches.map((c) => `“${c}”`).join(", ")}.`);
  }
  parts.push("Lead with concrete verbs showing what you owned or delivered.");
  return {
    title: "Phrasing that could be sharper",
    detail: parts.join(" "),
  };
}
