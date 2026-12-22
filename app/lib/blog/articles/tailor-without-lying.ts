import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/job-requirements-match.jpg",
  width: 1280,
  height: 720,
};

export const tailorWithoutLyingArticle: BlogArticleRecord = {
  id: "tailor-resume-to-job-description",
  category: "tailoring",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: ["modern", "classic", "solo", "editorial"],
  relatedExampleIds: [
    "customerSuccess",
    "salesRepresentative",
    "administrativeAssistant",
  ],
  relatedArticleIds: [
    "ats-pdf-parseability-canva",
    "customer-service-customer-success-resume-guide",
  ],
  primaryExampleId: "customerSuccess",
  locales: {
    en: {
      slug: "how-to-tailor-resume-to-job-description-without-lying",
      title: "How to tailor your resume to a job description without inventing experience",
      description:
        "A step-by-step method to tailor a base resume to any job description using exact terms, synonyms and real evidence—without AI fabrication or keyword stuffing.",
      excerpt:
        "Generic resumes miss roles you are qualified for, while one-click AI rewrites invent numbers you cannot defend in an interview. Here is a calm, repeatable workflow built around real evidence.",
      readingTimeMinutes: 8,
      keywords: [
        "how to tailor resume to job description",
        "tailor resume without lying",
        "resume keyword matching",
        "ai resume tailoring hallucination",
        "resume keyword stuffing",
      ],
      keyTakeaways: [
        "Maintain one complete base resume and spin off a tailored copy per application so nothing gets lost.",
        "Separate required qualifications from nice-to-haves and check exact matches vs. synonyms instead of chasing a fake percentage.",
        "Rewrite only what is true in your history; treat missing skills as honest questions, never fabricated bullets.",
      ],
      sections: [
        {
          id: "generic-vs-ai-fabrication",
          heading: "Why one generic resume misses matches—and why one-click AI rewrites backfire",
          blocks: [
            {
              type: "paragraph",
              text: "Sending the exact same resume to twenty postings creates a quiet vocabulary gap. You may have guided new clients through setup, renewals and quarterly check-ins, while the posting searches for “customer onboarding”, “gross retention” and “HubSpot”. Even when you have done the work, using completely different phrasing makes your experience harder to spot in keyword searches and quick recruiter scans.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "A highlighted job requirement connects to a matching bullet on a resume.",
              caption:
                "If the posting asks for customer onboarding, point to a specific example. How many new clients did you guide through setup last quarter?",
            },
            {
              type: "paragraph",
              text: "On the other extreme, pasting your resume and a job description into a generic AI prompt and asking it to “rewrite this to match the job” introduces a worse problem: fabrication. Unconstrained models routinely invent metrics you never measured, insert tools you have never opened, or upgrade your job title to match the ad. Those invented claims do not disappear after upload—they follow you straight into screening calls and technical interviews.",
            },
            {
              type: "callout",
              tone: "info",
              title: "What honest tailoring actually is",
              text: "Tailoring is not inventing a new career history for every posting. It means surfacing the true parts of your background that matter most to this role, using the employer’s exact wording where it accurately describes work you really did.",
            },
          ],
        },
        {
          id: "base-resume-and-tailored-copy",
          heading: "Keep one base resume, then create a tailored copy per application",
          blocks: [
            {
              type: "paragraph",
              text: "Many job seekers overwrite a single file every time they apply. Within two weeks, older projects vanish, dates drift and nobody remembers which version went to which company.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  label: "Keep one comprehensive base resume.",
                  text: "Store all verified roles, metrics, tools, certifications and accurate dates in one clean master document.",
                },
                {
                  label: "Duplicate it for each serious application.",
                  text: "Attach the tailored copy to that specific role and company so you always know what the interviewer is reading.",
                },
                {
                  label: "Adjust order and wording, not facts.",
                  text: "Bring the most relevant bullets to the top of each role, align equivalent terminology and trim unrelated detail to keep the document focused.",
                },
              ],
            },
          ],
        },
        {
          id: "separate-required-from-nice-to-have",
          heading: "Step 1: separate required qualifications from nice-to-haves",
          blocks: [
            {
              type: "paragraph",
              text: "A typical job description mixes core requirements with company boilerplate, benefits text and wish-list extras. Before editing a single line of your resume, strip away the filler and split the posting’s requirements into two buckets: required and nice to have.",
            },
            {
              type: "table",
              caption: "How to triage terms from a real job description before editing",
              headers: ["Bucket", "Where it appears in the posting", "How to act on it"],
              rows: [
                [
                  "Required",
                  "“Must have”, “Requirements”, core responsibilities repeated across bullets",
                  "Verify whether each item appears clearly in your summary, experience bullets and skills.",
                ],
                [
                  "Nice to have",
                  "“Preferred”, “Bonus”, “Plus if you know…”",
                  "Include only when you have real experience with it; never distort your resume to cover every bonus item.",
                ],
                [
                  "Ignore for matching",
                  "Benefits, equal-opportunity statements, office perks, generic culture slogans",
                  "Skip completely—copying boilerplate words into a resume adds noise without evidence.",
                ],
              ],
            },
          ],
        },
        {
          id: "exact-matches-synonyms-stuffing",
          heading: "Step 2: check exact matches and synonyms without chasing a fake percentage",
          blocks: [
            {
              type: "paragraph",
              text: "Percentage match checkers often mislead candidates because they treat every word equally and reward mindless repetition. A clearer approach is a transparent count of required qualifications—for example, “5 of 6 required shown”—with three honest statuses:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Found",
                  text: "The posting’s exact term appears in your resume as a whole token (so “Java” never falsely matches inside “JavaScript”, “SQL” never matches “NoSQL”, and the verb “to excel” never matches Microsoft Excel).",
                },
                {
                  label: "Found as a synonym",
                  text: "You already showed equivalent experience using a different name—for instance, writing “PostgreSQL” when the job asks for “SQL”, “k8s” for “Kubernetes”, or “account renewals” for “retention”. Deciding whether to mirror the posting’s exact phrase is an easy, honest edit.",
                },
                {
                  label: "Not found as written",
                  text: "The term is absent from your current wording. That does not always mean you lack the skill—it prompts you to ask whether you did that work and simply omitted it, or whether it is a genuine gap.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Watch out for keyword stuffing",
              text: "Cramming a job description into your resume hurts readability and looks unnatural to recruiters. As a practical ceiling, avoid listing more than 30 skills, repeating the same keyword more than 6 times across the page, or pasting long comma-separated keyword blocks with no bullet evidence.",
            },
          ],
        },
        {
          id: "rewrite-only-what-is-true",
          heading: "Step 3: rewrite only what is true (three before-and-after examples)",
          blocks: [
            {
              type: "paragraph",
              text: "The examples below show how small, grounded edits close the vocabulary gap between your resume and a real posting without inventing a single figure or tool.",
            },
            {
              type: "beforeAfter",
              context: "Customer success — aligning terminology while keeping every fact identical",
              before:
                "Helped new clients get started with the software and checked in before contracts ended so they kept using the platform.",
              after:
                "Ran structured customer onboarding for 40+ new B2B accounts per quarter and managed renewals in HubSpot, maintaining 94% gross retention.",
              why: "Replaces vague prose with the posting’s exact terms (“customer onboarding”, “renewals”, “HubSpot”, “gross retention”) backed by real scope and metrics the candidate already knows.",
            },
            {
              type: "beforeAfter",
              context: "Sales representative — tying CRM tools to verified pipeline activity",
              before:
                "Responsible for talking to leads, updating our CRM and closing new deals every quarter.",
              after:
                "Managed full-cycle B2B pipeline in Salesforce from consultative discovery to contract close, exceeding quarterly revenue quota across mid-market accounts.",
              why: "Drops the weak opener (“Responsible for”), names the exact CRM used (“Salesforce”) and clarifies sales motion (“full-cycle B2B”, “mid-market”) without fabricating revenue numbers.",
            },
            {
              type: "beforeAfter",
              context: "Missing-skill guardrail — when a job asks for a tool you have not used (e.g. Gainsight)",
              before:
                "Built automated customer health dashboards in Gainsight for 120 accounts. [Fabricated — candidate only used HubSpot and spreadsheets]",
              after:
                "Built monthly churn and health-score reports in HubSpot that flagged at-risk accounts 60 days ahead of renewal.",
              why: "Demonstrates the underlying workflow (health scoring and churn reporting) using the real tool you actually operated. If asked about Gainsight in an interview, you can explain the transfer cleanly instead of getting caught.",
            },
          ],
        },
        {
          id: "how-cv-sapiens-checks-before-you-edit",
          heading: "How CV Sapiens checks your resume before you edit",
          blocks: [
            {
              type: "paragraph",
              text: "CV Sapiens splits matching and writing on purpose. First, Job Match counts your coverage deterministically in code—no AI guesswork and no invented percentages—reporting exact counts like “5 of 6 required shown” along with whole-token matches, known synonyms and keyword-stuffing checks.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "How CV Sapiens prevents AI fabrication during tailoring",
              text: "When you use tailoring suggestions on a paid plan, every proposed edit goes through code-level guardrails before it reaches your screen:",
              bullets: [
                "Every suggestion cites the exact resume span it draws from.",
                "Code checks block newly invented employers, job titles, dates or numbers not present in your resume.",
                "When a bullet could benefit from a metric you have not provided, the suggestion inserts a {{placeholder}} asking you to fill it in—or delete it—rather than guessing.",
                "Missing requirements become direct questions (“Have you used this tool? Where?”) instead of fabricated bullets, and nothing changes on your resume until you click Keep.",
              ],
            },
            {
              type: "paragraph",
              text: "You can test deterministic requirement matching free right here on our site using the Job Match checker, and build a base resume with free PDF and TXT download across all 22 templates. When you are actively tailoring several applications, the one-time $9.90 5-Day Pass (never renews), Monthly ($24.90) or 3 Months ($59.90) plans unlock full application kits, tailoring suggestions, cover letters, DOCX export and interview prep (up to 40 AI actions a day).",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Should I tailor my resume for every single job I apply to?",
          answer:
            "Focus your tailoring time on roles that match your core background. Keeping one strong base resume lets you create a tailored copy in five to ten minutes—reordering bullets, mirroring accurate terms and checking required qualifications—without rebuilding from scratch.",
        },
        {
          question: "What should I do if I do not meet one of the required qualifications?",
          answer:
            "Never add a tool, license or degree you do not hold. Highlight adjacent experience honestly using the real tools you worked with, and decide whether the missing item is a hard legal requirement (such as a license) or a flexible preference.",
        },
        {
          question: "How many keywords is too many on a resume?",
          answer:
            "If a term appears organically inside your summary, skills and one or two experience bullets, that is plenty. More than 30 listed skills, repeating a single term more than 6 times, or adding dense comma-separated keyword blocks signals stuffing rather than real experience.",
        },
        {
          question: "Does CV Sapiens use my resume to train AI models?",
          answer:
            "No. As stated in our privacy policy, resume content is not used to train AI models. Tailoring and AI features are optional and only run when you request them.",
        },
      ],
    },
    "pt-BR": {
      slug: "como-adaptar-curriculo-para-vaga-sem-inventar-experiencia",
      title: "Como adaptar seu currículo à descrição da vaga sem inventar experiência",
      description:
        "Veja passo a passo como adaptar um currículo base à descrição da vaga com termos reais, sinônimos e evidências, sem invenções de IA nem excesso de palavras-chave.",
      excerpt:
        "Enviar o mesmo currículo para toda vaga esconde experiência que você já tem; reescrever tudo com IA em um clique cria métricas que não se sustentam na entrevista. Veja um método objetivo e seguro.",
      readingTimeMinutes: 8,
      keywords: [
        "como adaptar currículo para vaga",
        "palavras-chave descrição da vaga currículo",
        "compatibilidade com a vaga currículo",
        "currículo base e currículo adaptado",
        "usar IA no currículo sem mentir",
      ],
      keyTakeaways: [
        "Mantenha um currículo base completo e gere uma cópia adaptada para cada candidatura importante.",
        "Separe requisitos obrigatórios dos desejáveis e confira correspondências exatas e sinônimos sem perseguir porcentagens artificiais.",
        "Reescreva apenas o que é verdadeiro; transforme requisitos ausentes em perguntas honestas, nunca em tópicos inventados.",
      ],
      sections: [
        {
          id: "curriculo-generico-vs-ia",
          heading: "Por que um currículo genérico perde aderência — e por que reescritas automáticas de IA atrapalham",
          blocks: [
            {
              type: "paragraph",
              text: "Mandar exatamente o mesmo arquivo para vinte vagas gera uma distância de vocabulário fácil de ignorar. Você pode ter conduzido a implantação de novos clientes e acompanhado renovações trimestrais, enquanto a descrição da vaga procura por “onboarding de clientes”, “retenção” e “HubSpot”. Quando os termos não conversam, sua experiência real fica menos visível na triagem e nas buscas internas.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Uma linha liga um requisito da vaga ao trecho do currículo que mostra a experiência correspondente.",
              caption:
                "Se a vaga pede onboarding de clientes, dê um exemplo concreto. Quantos clientes você orientou na configuração inicial no último trimestre?",
            },
            {
              type: "paragraph",
              text: "No outro extremo, colar seu currículo em um prompt genérico de IA pedindo para “adaptar à vaga” cria um risco maior: invenções. Modelos sem travas frequentemente acrescentam porcentagens que você nunca mediu, colocam ferramentas que você nunca operou ou mudam seu cargo oficial. Essas afirmações inventadas acabam cobradas logo na primeira conversa com o recrutador ou na entrevista técnica.",
            },
            {
              type: "callout",
              tone: "info",
              title: "O que significa adaptar à vaga com honestidade",
              text: "Adaptar não é criar um histórico novo para cada empresa. É colocar em primeiro plano o que já é verdadeiro na sua trajetória e usar o vocabulário exato da vaga sempre que ele descrever fielmente o trabalho que você realizou.",
            },
          ],
        },
        {
          id: "curriculo-base-e-copia-adaptada",
          heading: "Comece por um currículo base e gere uma cópia adaptada por candidatura",
          blocks: [
            {
              type: "paragraph",
              text: "Muita gente edita sempre o mesmo arquivo a cada nova vaga. Em duas semanas, resultados antigos somem, datas ficam inconsistentes e você já não sabe qual versão enviou para cada empresa.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  label: "Mantenha um currículo base completo.",
                  text: "Reúna todos os seus cargos, datas corretas, entregas comprovadas, ferramentas e cursos em um único documento de referência.",
                },
                {
                  label: "Duplique o currículo base para cada candidatura prioritária.",
                  text: "Vincule cada cópia adaptada à empresa e à vaga correspondentes para consultar exatamente o mesmo texto antes da entrevista.",
                },
                {
                  label: "Ajuste ordem e vocabulário, nunca os fatos.",
                  text: "Suba os tópicos mais relevantes de cada experiência, aproxime termos equivalentes e corte detalhes que não ajudam naquela vaga.",
                },
              ],
            },
          ],
        },
        {
          id: "passo-1-obrigatorio-e-desejavel",
          heading: "Passo 1: separe o que é obrigatório do que é desejável",
          blocks: [
            {
              type: "paragraph",
              text: "A descrição da vaga mistura requisitos essenciais, diferenciais desejáveis e textos institucionais sobre cultura ou benefícios. Antes de mexer no seu currículo, limpe o texto padrão e divida o anúncio em três categorias:",
            },
            {
              type: "table",
              caption: "Como organizar os termos da descrição da vaga antes de editar",
              headers: ["Grupo", "Onde aparece na vaga", "O que fazer no currículo"],
              rows: [
                [
                  "Obrigatório",
                  "“Requisitos obrigatórios”, “Você precisa ter”, atividades centrais da função",
                  "Conferir se cada item verdadeiro aparece com clareza no resumo, nas experiências e nas habilidades.",
                ],
                [
                  "Desejável",
                  "“Diferenciais”, “Desejável”, “Será um plus”",
                  "Destacar apenas o que você realmente domina; não distorça o currículo para cobrir todos os diferenciais.",
                ],
                [
                  "Ignorar na comparação",
                  "Benefícios, texto institucional, valores genéricos da empresa",
                  "Deixar de fora — repetir palavras institucionais no currículo acrescenta ruído sem comprovação.",
                ],
              ],
            },
          ],
        },
        {
          id: "passo-2-exatos-sinonimos-excesso",
          heading: "Passo 2: confira termos exatos e sinônimos sem perseguir uma porcentagem falsa",
          blocks: [
            {
              type: "paragraph",
              text: "Notas percentuais únicas confundem mais do que ajudam porque misturam requisitos centrais com palavras secundárias e premiam repetições. Uma leitura muito mais útil é a contagem objetiva dos requisitos obrigatórios — por exemplo, “5 de 6 obrigatórios encontrados” — dividida em três estados claros:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Encontrado",
                  text: "O termo exato aparece no currículo como palavra inteira (assim “Java” nunca gera falso positivo dentro de “JavaScript” e “SQL” nunca confunde com “NoSQL”).",
                },
                {
                  label: "Encontrado como sinônimo",
                  text: "Você já comprovou a competência usando outra forma — por exemplo, escreveu “PostgreSQL” quando a vaga pede “SQL”, ou “renovação de contratos” quando o anúncio cita “retenção”. Espelhar o termo exato da vaga é um ajuste rápido e honesto.",
                },
                {
                  label: "Não encontrado como escrito",
                  text: "O termo não aparece no texto atual. Isso serve como alerta para você avaliar se já fez aquela atividade e esqueceu de mencionar, ou se realmente não tem aquela vivência.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Cuidado com excesso de palavras-chave",
              text: "Encher o currículo de termos repetidos prejudica a leitura humana. Como limite prático, evite listas com mais de 30 habilidades, repetir o mesmo termo mais de 6 vezes no documento ou colar blocos separados por vírgula sem contexto nos tópicos de experiência.",
            },
          ],
        },
        {
          id: "passo-3-reescreva-apenas-o-que-e-verdade",
          heading: "Passo 3: reescreva apenas o que é verdade (três exemplos de antes e depois)",
          blocks: [
            {
              type: "paragraph",
              text: "Veja como ajustes pontuais aproximam seu currículo da vaga mantendo 100% dos fatos intactos:",
            },
            {
              type: "beforeAfter",
              context: "Customer success — alinhando vocabulário com os mesmos fatos reais",
              before:
                "Ajudava clientes novos a começar a usar o sistema e falava com eles antes do vencimento do contrato para continuarem na plataforma.",
              after:
                "Conduzi onboarding estruturado para mais de 40 contas B2B por trimestre e gerenciei renovações no HubSpot, mantendo 94% de retenção bruta.",
              why: "Substitui uma descrição genérica pelos termos exatos da vaga (“onboarding”, “renovações”, “HubSpot”, “retenção”) apoiados em volume e indicadores reais.",
            },
            {
              type: "beforeAfter",
              context: "Executivo de vendas — conectando CRM e rotina comercial comprovada",
              before:
                "Responsável por atender leads, atualizar o CRM e fechar contratos todo trimestre.",
              after:
                "Conduzi o ciclo completo de vendas B2B no Salesforce, da qualificação consultiva ao fechamento, superando a meta trimestral em contas mid-market.",
              why: "Remove a abertura fraca (“Responsável por”), especifica o CRM realmente usado (“Salesforce”) e descreve o modelo comercial sem inventar valores financeiros.",
            },
            {
              type: "beforeAfter",
              context: "Limite para requisito ausente — quando a vaga pede uma ferramenta que você não usou (ex.: Gainsight)",
              before:
                "Criei painéis de saúde do cliente no Gainsight para 120 contas. [Invenção — a pessoa usava apenas HubSpot e planilhas]",
              after:
                "Estruturei relatórios mensais de churn e saúde da carteira no HubSpot para sinalizar contas em risco 60 dias antes da renovação.",
              why: "Mostra o domínio real do processo (análise de churn e risco de renovação) na ferramenta que você realmente operou, sem correr risco na entrevista.",
            },
          ],
        },
        {
          id: "como-o-cv-sapiens-verifica-antes-da-edicao",
          heading: "Como o CV Sapiens analisa seu currículo antes de você editar",
          blocks: [
            {
              type: "paragraph",
              text: "O CV Sapiens separa verificação de escrita de propósito. Primeiro, a compatibilidade com a vaga faz a contagem em código, sem IA e sem porcentagens inventadas, mostrando exatamente quantos requisitos obrigatórios aparecem, quais bateram por sinônimo e se há sinais de excesso de palavras-chave.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Travas contra invenções de IA na adaptação à vaga",
              text: "Quando você usa sugestões de adaptação nos planos pagos, cada proposta passa por validações em código antes de aparecer para você:",
              bullets: [
                "Cada sugestão aponta exatamente qual trecho do seu currículo serviu de base.",
                "Verificações em código bloqueiam empresas, cargos, datas ou números inventados que não existem no seu documento.",
                "Quando falta um indicador que você ainda não informou, a sugestão usa um espaço reservado ({{marcador}}) para você preencher ou remover em vez de chutar um número.",
                "Requisitos ausentes viram perguntas diretas para você confirmar se tem aquela experiência, e nada é aplicado no currículo até você aceitar.",
              ],
            },
            {
              type: "paragraph",
              text: "Você pode testar a verificação de compatibilidade de graça aqui no site e criar seu currículo base com download gratuito em PDF e TXT nos 22 modelos. Para várias candidaturas, o Passe de 5 dias custa US$ 9,90 em pagamento único que não renova (além dos planos Mensal por US$ 24,90 e 3 meses por US$ 59,90, com limite de 40 ações de IA por dia), liberando kits de candidatura, sugestões de adaptação, cartas de apresentação, DOCX e preparação para entrevista.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Preciso adaptar o currículo para todas as vagas em que me candidato?",
          answer:
            "Concentre o esforço nas vagas que realmente combinam com o seu perfil. A partir de um currículo base bem organizado, criar uma cópia adaptada leva poucos minutos: basta reordenar tópicos, alinhar termos equivalentes e conferir os requisitos obrigatórios.",
        },
        {
          question: "O que fazer quando não tenho um dos requisitos obrigatórios da vaga?",
          answer:
            "Nunca inclua uma ferramenta, registro profissional ou formação que você não possui. Destaque experiências próximas usando as ferramentas reais com que trabalhou e avalie se o requisito faltante é eliminatório ou negociável.",
        },
        {
          question: "Quando o uso de palavras-chave passa a ser excessivo?",
          answer:
            "Inserir o termo de forma natural no resumo, nas habilidades e em um ou dois tópicos de experiência é suficiente. Passar de 30 habilidades listadas, repetir o mesmo termo mais de 6 vezes ou colar blocos soltos separados por vírgula prejudica a leitura.",
        },
        {
          question: "O CV Sapiens usa meu currículo para treinar modelos de IA?",
          answer:
            "Não. Conforme nossa política de privacidade, o conteúdo dos currículos não é usado para treinar modelos de IA, e os recursos de IA só rodam quando você solicita.",
        },
      ],
    },
    es: {
      slug: "como-adaptar-curriculum-a-una-oferta-sin-inventar-experiencia",
      title: "Cómo adaptar tu currículum a la descripción de la oferta sin inventar experiencia",
      description:
        "Guía paso a paso para adaptar un currículum base a cada oferta con términos reales, sinónimos y pruebas de tu trabajo, sin invenciones de IA ni relleno.",
      excerpt:
        "Enviar el mismo currículum a todas las ofertas oculta experiencia real, mientras que las reescrituras automáticas con IA inventan cifras difíciles de sostener en una entrevista. Aquí tienes un método claro.",
      readingTimeMinutes: 8,
      keywords: [
        "cómo adaptar currículum a una oferta",
        "palabras clave descripción de la oferta currículum",
        "encaje con la oferta currículum",
        "currículum base y adaptado",
        "adaptar currículum con IA sin mentir",
      ],
      keyTakeaways: [
        "Mantén un currículum base completo y crea una copia adaptada para cada candidatura importante.",
        "Separa requisitos obligatorios de deseables y comprueba coincidencias exactas y sinónimos sin perseguir porcentajes artificiales.",
        "Reescribe solo lo que es cierto; trata los requisitos ausentes como preguntas honestas, nunca como logros inventados.",
      ],
      sections: [
        {
          id: "generico-vs-invenciones-de-ia",
          heading: "Por qué un currículum genérico pierde encaje y por qué las reescrituras con IA en un clic fallan",
          blocks: [
            {
              type: "paragraph",
              text: "Enviar el mismo archivo a veinte ofertas genera una brecha de vocabulario fácil de pasar por alto. Puede que hayas guiado la puesta en marcha de nuevos clientes y gestionado renovaciones trimestrales, mientras la oferta busca “onboarding de clientes”, “retención” y “HubSpot”. Si tus palabras no coinciden con las del equipo de selección, tu experiencia real cuesta más de detectar.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Una línea une un requisito de la oferta con la experiencia correspondiente en el currículum.",
              caption:
                "Si la oferta pide experiencia en onboarding de clientes, da un ejemplo concreto. ¿A cuántos clientes guiaste durante la configuración inicial el trimestre pasado?",
            },
            {
              type: "paragraph",
              text: "En el extremo opuesto, pedir a una herramienta genérica de IA que reescriba todo tu currículum para encajar en una oferta suele introducir invenciones: cifras que nunca mediste, herramientas que no has usado o títulos inflados. Esas afirmaciones no desaparecen al subir el archivo: te acompañan directamente a la entrevista.",
            },
            {
              type: "callout",
              tone: "info",
              title: "Qué significa adaptar a la oferta con honestidad",
              text: "Adaptar no consiste en inventar una trayectoria distinta en cada candidatura. Consiste en dar prioridad a las partes reales de tu experiencia que más importan para ese puesto y usar el término exacto de la oferta cuando describe fielmente tu trabajo.",
            },
          ],
        },
        {
          id: "curriculum-base-y-copia-adaptada",
          heading: "Mantén un currículum base y crea una copia adaptada por candidatura",
          blocks: [
            {
              type: "paragraph",
              text: "Muchas personas editan siempre el mismo archivo cada vez que envían una candidatura. En pocas semanas se pierden logros anteriores y ya no recuerdan qué versión tiene cada empresa.",
            },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  label: "Conserva un currículum base completo.",
                  text: "Guarda todos tus puestos, fechas exactas, logros medibles, herramientas y certificaciones verificadas en un documento maestro.",
                },
                {
                  label: "Duplícalo para cada candidatura relevante.",
                  text: "Asocia cada copia adaptada a la oferta y empresa concretas para repasar exactamente lo que leerá quien te entreviste.",
                },
                {
                  label: "Ajusta el orden y el vocabulario, no los hechos.",
                  text: "Coloca primero los logros más pertinentes de cada experiencia, alinea términos equivalentes y recorta detalles secundarios.",
                },
              ],
            },
          ],
        },
        {
          id: "paso-1-obligatorios-y-deseables",
          heading: "Paso 1: separa requisitos obligatorios de deseables",
          blocks: [
            {
              type: "paragraph",
              text: "Una oferta mezcla requisitos imprescindibles, conocimientos valorables y texto corporativo sobre beneficios o cultura. Antes de editar tu currículum, clasifica la descripción en tres bloques:",
            },
            {
              type: "table",
              caption: "Cómo clasificar los términos de una oferta antes de editar",
              headers: ["Grupo", "Dónde aparece en la oferta", "Cómo actuar"],
              rows: [
                [
                  "Obligatorio",
                  "“Requisitos imprescindibles”, funciones principales repetidas en la oferta",
                  "Comprobar que cada punto real aparece con claridad en el resumen, la experiencia y las habilidades.",
                ],
                [
                  "Deseable",
                  "“Se valorará”, “Deseable”, “Plus”",
                  "Incluir solo lo que dominas de verdad; no fuerces el documento para cubrir cada extra.",
                ],
                [
                  "Ignorar al comparar",
                  "Beneficios, cláusulas legales, eslóganes genéricos de empresa",
                  "Omitir por completo; copiar texto corporativo añade ruido sin aportar pruebas.",
                ],
              ],
            },
          ],
        },
        {
          id: "paso-2-coincidencias-sinonimos-relleno",
          heading: "Paso 2: revisa coincidencias exactas y sinónimos sin perseguir porcentajes falsos",
          blocks: [
            {
              type: "paragraph",
              text: "Un porcentaje único suele confundir porque pondera igual un requisito central que una palabra secundaria y premia la repetición. Resulta mucho más transparente contar requisitos obligatorios —por ejemplo, “5 de 6 obligatorios presentes”— con tres estados verificables:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Encontrado",
                  text: "El término exacto aparece como palabra completa (así “Java” nunca da falso positivo dentro de “JavaScript” ni “SQL” coincide con “NoSQL”).",
                },
                {
                  label: "Encontrado como sinónimo",
                  text: "Ya demostraste la competencia con otro nombre —por ejemplo, “PostgreSQL” cuando la oferta pide “SQL”, o “renovaciones de cuentas” cuando habla de “retención”. Usar la expresión exacta de la oferta es una edición rápida y veraz.",
                },
                {
                  label: "No encontrado tal cual",
                  text: "El término no figura en tu redacción actual. Sirve para revisar si hiciste ese trabajo y lo omitiste, o si se trata de una brecha real.",
                },
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Evita el relleno de palabras clave",
              text: "Repetir palabras clave sin contexto dificulta la lectura humana. Como límite práctico, evita listar más de 30 habilidades, repetir un mismo término más de 6 veces o pegar bloques separados por comas sin respaldo en tu experiencia.",
            },
          ],
        },
        {
          id: "paso-3-reescribe-solo-lo-cierto",
          heading: "Paso 3: reescribe solo lo que es cierto (tres ejemplos de antes y después)",
          blocks: [
            {
              type: "paragraph",
              text: "Estos tres casos muestran cómo ediciones pequeñas cierran la distancia de vocabulario sin inventar cifras ni herramientas:",
            },
            {
              type: "beforeAfter",
              context: "Customer success — alineando vocabulario con los mismos hechos",
              before:
                "Ayudaba a clientes nuevos a empezar con la aplicación y hablaba con ellos antes de finalizar el contrato para que siguieran usando el servicio.",
              after:
                "Dirigí el onboarding estructurado de más de 40 cuentas B2B por trimestre y gestioné renovaciones en HubSpot, manteniendo un 94% de retención bruta.",
              why: "Sustituye frases vagas por los términos exactos de la oferta (“onboarding”, “renovaciones”, “HubSpot”, “retención”) apoyados en alcance y datos reales.",
            },
            {
              type: "beforeAfter",
              context: "Representante de ventas — vinculando CRM y actividad comercial real",
              before:
                "Encargado de contactar leads, actualizar el CRM y cerrar nuevos acuerdos cada trimestre.",
              after:
                "Gestioné el ciclo completo de ventas B2B en Salesforce, desde el descubrimiento consultivo hasta el cierre, superando la cuota trimestral en cuentas mid-market.",
              why: "Elimina la apertura débil (“Encargado de”), nombra el CRM real (“Salesforce”) y precisa el proceso comercial sin inventar cifras de facturación.",
            },
            {
              type: "beforeAfter",
              context: "Límite ante un requisito ausente — cuando la oferta pide una herramienta que no usaste (ej. Gainsight)",
              before:
                "Creé paneles de salud de clientes en Gainsight para 120 cuentas. [Invención: la persona solo usó HubSpot y hojas de cálculo]",
              after:
                "Elaboré informes mensuales de churn y salud de cartera en HubSpot para detectar cuentas en riesgo 60 días antes de la renovación.",
              why: "Demuestra el proceso real (seguimiento de riesgo y retención) con la herramienta que realmente manejaste, evitando problemas en la entrevista.",
            },
          ],
        },
        {
          id: "como-comprueba-cv-sapiens-antes-de-editar",
          heading: "Cómo comprueba CV Sapiens tu currículum antes de que edites",
          blocks: [
            {
              type: "paragraph",
              text: "CV Sapiens separa a propósito el análisis de la redacción. Primero, el encaje con la oferta cuenta en código —sin IA y sin porcentajes inventados— cuántos requisitos obligatorios aparecen tal cual, cuáles coinciden por sinónimo y si hay señales de exceso de palabras clave.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Controles contra invenciones de IA al adaptar a la oferta",
              text: "Cuando usas sugerencias de adaptación en un plan de pago, cada propuesta pasa por comprobaciones en código antes de mostrarse:",
              bullets: [
                "Cada sugerencia cita el fragmento exacto de tu currículum del que parte.",
                "Los controles en código bloquean empresas, puestos, fechas o cifras nuevas que no existan en tu documento.",
                "Cuando falta un dato cuantificable que no has facilitado, la sugerencia inserta un {{marcador}} para que tú lo completes o lo elimines en lugar de adivinarlo.",
                "Los requisitos ausentes se convierten en preguntas directas para ti en lugar de logros inventados, y nada se guarda hasta que pulsas Aplicar.",
              ],
            },
            {
              type: "paragraph",
              text: "Puedes probar el comprobador determinista gratis aquí mismo en el sitio y crear tu currículum base con descarga gratuita en PDF y TXT en las 22 plantillas. Cuando preparas varias candidaturas, el Pase de 5 días de 9,90 USD en pago único sin renovación (o los planes Mensual de 24,90 USD y 3 meses de 59,90 USD, con límite de 40 acciones de IA al día) desbloquea kits de candidatura, sugerencias revisadas por ti, cartas de presentación, DOCX y preparación para la entrevista.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Debo adaptar mi currículum para cada oferta a la que me presento?",
          answer:
            "Dedica tiempo a adaptar el currículum para las ofertas que encajan de verdad con tu perfil. Con un currículum base bien armado, crear una copia adaptada lleva solo unos minutos: reordenar logros, usar términos equivalentes precisos y revisar requisitos obligatorios.",
        },
        {
          question: "¿Qué hago si me falta uno de los requisitos de la oferta?",
          answer:
            "No añadas herramientas, licencias ni titulaciones que no tengas. Muestra con honestidad la experiencia más cercana con las herramientas que sí dominas y valora si el requisito ausente es excluyente o flexible.",
        },
        {
          question: "¿Cuándo se considera que hay exceso de palabras clave?",
          answer:
            "Incluir cada término relevante de forma natural en el resumen, las habilidades y uno o dos logros de experiencia es suficiente. Superar 30 habilidades listadas, repetir una palabra más de 6 veces o pegar bloques separados por comas resta claridad.",
        },
        {
          question: "¿CV Sapiens utiliza mi currículum para entrenar modelos de IA?",
          answer:
            "No. Según nuestra política de privacidad, el contenido de tu currículum no se usa para entrenar modelos de IA y las funciones de IA solo se ejecutan cuando tú las solicitas.",
        },
      ],
    },
  },
};
