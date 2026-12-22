import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/tailored-resume-jacket.jpg",
  width: 1280,
  height: 720,
};

export const tailorToJobDescriptionArticle: BlogArticleRecord = {
  id: "tailor-resume-to-job-description",
  category: "tailoring",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-23",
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
      slug: "how-to-tailor-your-resume-to-a-job-description",
      title: "How to tailor your resume to a job description step by step",
      description:
        "A repeatable method to tailor a base resume to any job description using exact terms, synonyms and relevant achievements—without keyword stuffing.",
      excerpt:
        "Sending one generic resume hides relevant experience behind mismatched wording. Here is a calm, repeatable workflow to adapt your base resume for each role in minutes.",
      readingTimeMinutes: 7,
      keywords: [
        "how to tailor resume to job description",
        "tailor resume to job posting",
        "resume keyword matching",
        "base resume vs tailored resume",
        "resume keyword stuffing",
      ],
      keyTakeaways: [
        "Keep one complete base resume and spin off a tailored copy per application so nothing gets lost.",
        "Separate required qualifications from nice-to-haves and check exact matches and synonyms instead of chasing an arbitrary percentage.",
        "Prioritize the most relevant achievements and mirror the employer’s terminology where it describes your work clearly.",
      ],
      sections: [
        {
          id: "closing-the-vocabulary-gap",
          heading: "Why one generic resume misses relevant matches",
          blocks: [
            {
              type: "paragraph",
              text: "Sending the exact same resume to twenty postings creates a quiet vocabulary gap. You may have guided new clients through setup, renewals and quarterly check-ins, while the posting searches for “customer onboarding”, “gross retention” and “HubSpot”. Even when you have done the work, using completely different phrasing makes your background harder to spot in keyword searches and quick recruiter scans.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "A résumé folded into a suit jacket lies beside a measuring tape and tailor’s scissors.",
              caption:
                "If the posting asks for customer onboarding, point to a specific example. How many new clients did you guide through setup last quarter?",
            },
            {
              type: "paragraph",
              text: "Generic one-click rewrites often dilute your voice or replace concrete details with vague filler. Effective tailoring is focused and selective: you keep your strongest evidence intact, surface the experience most relevant to that opening, and align phrasing with the terms the hiring team actually uses.",
            },
            {
              type: "callout",
              tone: "info",
              title: "What effective tailoring looks like",
              text: "Tailoring means reordering what matters most for this specific role and matching the employer’s phrasing where it clearly describes your work—so a recruiter sees the fit in the first ten seconds.",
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
                  text: "Store all of your roles, metrics, tools, certifications and accurate dates in one clean master document.",
                },
                {
                  label: "Duplicate it for each serious application.",
                  text: "Attach the tailored copy to that specific role and company so you always know what the interviewer is reading.",
                },
                {
                  label: "Adjust priority and phrasing.",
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
                  "Highlight the items you already bring to the table without crowding out core responsibilities.",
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
          heading: "Step 2: check exact matches and synonyms instead of an arbitrary percentage",
          blocks: [
            {
              type: "paragraph",
              text: "Percentage match checkers often mislead candidates because they treat every word equally and reward mindless repetition. A clearer approach is a transparent count of required qualifications—for example, “5 of 6 required shown”—with three clear statuses:",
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
                  text: "You already showed equivalent experience using a different name—for instance, writing “PostgreSQL” when the job asks for “SQL”, “k8s” for “Kubernetes”, or “account renewals” for “retention”. Mirroring the posting’s exact phrase is a quick, clear edit.",
                },
                {
                  label: "Not found as written",
                  text: "The term is absent from your current wording. That prompts you to check whether you did that work and left it implicit, or whether you should highlight adjacent workflows instead.",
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
          id: "clear-before-and-after-edits",
          heading: "Step 3: tighten bullets for clarity (three before-and-after examples)",
          blocks: [
            {
              type: "paragraph",
              text: "The examples below show how focused edits close the vocabulary gap between your resume and a target job description:",
            },
            {
              type: "beforeAfter",
              context: "Customer success — mirroring the role’s core vocabulary",
              before:
                "Helped new clients get started with the software and checked in before contracts ended so they kept using the platform.",
              after:
                "Ran structured customer onboarding for 40+ new B2B accounts per quarter and managed renewals in HubSpot, maintaining 94% gross retention.",
              why: "Replaces vague prose with the posting’s exact terms (“customer onboarding”, “renewals”, “HubSpot”, “gross retention”) backed by concrete scope and metrics.",
            },
            {
              type: "beforeAfter",
              context: "Sales representative — tying CRM tools to pipeline execution",
              before:
                "Responsible for talking to leads, updating our CRM and closing new deals every quarter.",
              after:
                "Managed full-cycle B2B pipeline in Salesforce from consultative discovery to contract close, exceeding quarterly revenue quota across mid-market accounts.",
              why: "Drops the weak opener (“Responsible for”), names the CRM (“Salesforce”) and clarifies sales motion (“full-cycle B2B”, “mid-market”).",
            },
            {
              type: "beforeAfter",
              context: "Transferable workflow — showing equivalent tooling clearly",
              before:
                "Tracked customer usage in spreadsheets and flagged issues to account managers.",
              after:
                "Built monthly churn and health-score reports in HubSpot that flagged at-risk accounts 60 days ahead of renewal.",
              why: "Highlights the exact retention workflow hiring managers look for (“churn”, “health-score reports”, “renewal”) along with the platform used.",
            },
          ],
        },
        {
          id: "how-cv-sapiens-checks-before-you-edit",
          heading: "How CV Sapiens helps you review every change line by line",
          blocks: [
            {
              type: "paragraph",
              text: "CV Sapiens separates matching and editing on purpose. First, Job Match counts your coverage deterministically in code—reporting exact counts like “5 of 6 required shown” along with whole-token matches, known synonyms and keyword-stuffing checks.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "You stay in control of every line",
              text: "When you use tailoring suggestions on a paid plan, every proposed edit stays transparent and under your approval:",
              bullets: [
                "Every suggestion highlights the exact line of your resume it builds on.",
                "When a bullet could benefit from a metric you have not added yet, a placeholder prompts you to fill in your own figure or remove it.",
                "Missing requirements turn into quick prompts so you can decide what belongs on the page.",
                "Nothing changes on your resume until you click Keep.",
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
            "Focus your tailoring time on roles that match your core background. Keeping one strong base resume lets you create a tailored copy in five to ten minutes—reordering bullets, mirroring clear terms and checking required qualifications—without rebuilding from scratch.",
        },
        {
          question: "What should I do if I do not meet one of the required qualifications?",
          answer:
            "Highlight adjacent workflows and equivalent tools you work with, and assess whether the missing item is a hard legal requirement (such as a license) or a flexible preference.",
        },
        {
          question: "How many keywords is too many on a resume?",
          answer:
            "If a term appears organically inside your summary, skills and one or two experience bullets, that is plenty. More than 30 listed skills, repeating a single term more than 6 times, or adding dense comma-separated keyword blocks signals stuffing rather than strong writing.",
        },
        {
          question: "Does CV Sapiens use my resume to train AI models?",
          answer:
            "No. As stated in our privacy policy, resume content is not used to train AI models. Tailoring and AI features are optional and only run when you request them.",
        },
      ],
    },
    "pt-BR": {
      slug: "como-adaptar-seu-curriculo-a-descricao-da-vaga",
      title: "Como adaptar seu currículo à descrição da vaga passo a passo",
      description:
        "Veja passo a passo como adaptar um currículo base à descrição da vaga com termos exatos, sinônimos e resultados claros, sem excesso de palavras-chave.",
      excerpt:
        "Enviar o mesmo currículo para toda vaga esconde experiência relevante atrás de palavras diferentes. Veja um método objetivo para adaptar seu currículo base em poucos minutos.",
      readingTimeMinutes: 7,
      keywords: [
        "como adaptar currículo para vaga",
        "palavras-chave descrição da vaga currículo",
        "compatibilidade com a vaga currículo",
        "currículo base e currículo adaptado",
        "personalizar currículo para cada vaga",
      ],
      keyTakeaways: [
        "Mantenha um currículo base completo e gere uma cópia adaptada para cada candidatura importante.",
        "Separe requisitos obrigatórios dos desejáveis e confira correspondências exatas e sinônimos em vez de perseguir porcentagens arbitrárias.",
        "Coloque no topo as conquistas mais relevantes para a função e use o vocabulário do anúncio onde ele descreve seu trabalho com clareza.",
      ],
      sections: [
        {
          id: "fechando-a-distancia-de-vocabulario",
          heading: "Por que um currículo genérico perde aderência na triagem",
          blocks: [
            {
              type: "paragraph",
              text: "Mandar exatamente o mesmo arquivo para vinte vagas gera uma distância de vocabulário fácil de ignorar. Você pode ter conduzido a implantação de novos clientes e acompanhado renovações trimestrais, enquanto a descrição da vaga procura por “onboarding de clientes”, “retenção” e “HubSpot”. Quando os termos não conversam, sua experiência fica menos visível na triagem e nas buscas internas.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Um currículo dobrado em forma de paletó ao lado de uma fita métrica e uma tesoura de alfaiate.",
              caption:
                "Se a vaga pede onboarding de clientes, dê um exemplo concreto. Quantos clientes você orientou na configuração inicial no último trimestre?",
            },
            {
              type: "paragraph",
              text: "Reescritas genéricas em um clique costumam diluir seu estilo ou trocar dados concretos por frases vagas. Uma boa adaptação é seletiva: preserva suas entregas principais, destaca o que mais importa para aquele cargo e aproxima o texto do vocabulário usado pelo time contratante.",
            },
            {
              type: "callout",
              tone: "info",
              title: "O que torna uma adaptação eficiente",
              text: "Adaptar à vaga significa priorizar as experiências mais relevantes para aquela função e usar os termos do anúncio onde eles descrevem seu trabalho com clareza, facilitando a leitura nos primeiros segundos.",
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
                  text: "Reúna todos os seus cargos, datas corretas, entregas, ferramentas e cursos em um único documento de referência.",
                },
                {
                  label: "Duplique o currículo base para cada candidatura prioritária.",
                  text: "Vincule cada cópia adaptada à empresa e à vaga correspondentes para consultar exatamente o mesmo texto antes da entrevista.",
                },
                {
                  label: "Ajuste ordem e vocabulário.",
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
                  "Conferir se cada item aparece com clareza no resumo, nas experiências e nas habilidades.",
                ],
                [
                  "Desejável",
                  "“Diferenciais”, “Desejável”, “Será um plus”",
                  "Destacar os diferenciais que você já domina sem tirar espaço das responsabilidades centrais.",
                ],
                [
                  "Ignorar na comparação",
                  "Benefícios, texto institucional, valores genéricos da empresa",
                  "Deixar de fora — repetir palavras institucionais no currículo acrescenta ruído sem evidência.",
                ],
              ],
            },
          ],
        },
        {
          id: "passo-2-exatos-sinonimos-excesso",
          heading: "Passo 2: confira termos exatos e sinônimos em vez de uma porcentagem arbitrária",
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
                  text: "Você já comprovou a competência usando outra forma — por exemplo, escreveu “PostgreSQL” quando a vaga pede “SQL”, ou “renovação de contratos” quando o anúncio cita “retenção”. Espelhar o termo exato da vaga é um ajuste rápido e claro.",
                },
                {
                  label: "Não encontrado como escrito",
                  text: "O termo não aparece no texto atual. Isso ajuda a avaliar se aquela atividade ficou implícita no currículo ou se vale destacar uma experiência equivalente.",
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
          id: "passo-3-exemplos-de-antes-e-depois",
          heading: "Passo 3: refine os tópicos com clareza (três exemplos de antes e depois)",
          blocks: [
            {
              type: "paragraph",
              text: "Veja como ajustes pontuais aproximam seu currículo da descrição da vaga com muito mais impacto:",
            },
            {
              type: "beforeAfter",
              context: "Customer success — alinhando vocabulário aos termos da vaga",
              before:
                "Ajudava clientes novos a começar a usar o sistema e falava com eles antes do vencimento do contrato para continuarem na plataforma.",
              after:
                "Conduzi onboarding estruturado para mais de 40 contas B2B por trimestre e gerenciei renovações no HubSpot, mantendo 94% de retenção bruta.",
              why: "Substitui uma descrição genérica pelos termos exatos da vaga (“onboarding”, “renovações”, “HubSpot”, “retenção”) apoiados em volume e indicadores concretos.",
            },
            {
              type: "beforeAfter",
              context: "Executivo de vendas — conectando CRM e rotina comercial",
              before:
                "Responsável por atender leads, atualizar o CRM e fechar contratos todo trimestre.",
              after:
                "Conduzi o ciclo completo de vendas B2B no Salesforce, da qualificação consultiva ao fechamento, superando a meta trimestral em contas mid-market.",
              why: "Remove a abertura fraca (“Responsável por”), especifica o CRM (“Salesforce”) e descreve o modelo comercial com precisão.",
            },
            {
              type: "beforeAfter",
              context: "Experiência transferível — destacando processos equivalentes",
              before:
                "Acompanhava uso dos clientes em planilhas e avisava o time sobre problemas.",
              after:
                "Estruturei relatórios mensais de churn e saúde da carteira no HubSpot para sinalizar contas em risco 60 dias antes da renovação.",
              why: "Deixa explícito o processo que gestores procuram (“churn”, “saúde da carteira”, “renovação”) junto com a ferramenta usada no dia a dia.",
            },
          ],
        },
        {
          id: "como-o-cv-sapiens-verifica-antes-da-edicao",
          heading: "Como o CV Sapiens ajuda você a revisar cada alteração linha por linha",
          blocks: [
            {
              type: "paragraph",
              text: "O CV Sapiens separa verificação de edição de propósito. Primeiro, a compatibilidade com a vaga faz a contagem em código, mostrando exatamente quantos requisitos obrigatórios aparecem, quais bateram por sinônimo e se há sinais de excesso de palavras-chave.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Você decide o que entra em cada linha",
              text: "Quando você usa sugestões de adaptação nos planos pagos, cada proposta chega clara e depende da sua aprovação:",
              bullets: [
                "Cada sugestão mostra exatamente qual trecho do seu currículo serviu de base.",
                "Quando falta um indicador que você ainda não informou, um marcador de espaço convida você a preencher seu próprio dado ou remover o campo.",
                "Requisitos ausentes aparecem como perguntas rápidas para você decidir o que faz sentido destacar.",
                "Nada muda no seu currículo até você clicar em Manter.",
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
            "Destaque experiências próximas e ferramentas equivalentes com que você já trabalha, e avalie se o requisito faltante é eliminatório (como um registro profissional) ou flexível.",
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
      slug: "como-adaptar-tu-curriculum-a-la-descripcion-de-la-oferta",
      title: "Cómo adaptar tu currículum a la descripción de la oferta paso a paso",
      description:
        "Guía paso a paso para adaptar un currículum base a cada oferta con términos exactos, sinónimos y logros concretos, sin relleno de palabras clave.",
      excerpt:
        "Enviar el mismo currículum a todas las ofertas oculta experiencia relevante tras palabras distintas. Aquí tienes un método claro para adaptar tu currículum base en minutos.",
      readingTimeMinutes: 7,
      keywords: [
        "cómo adaptar currículum a una oferta",
        "palabras clave descripción de la oferta currículum",
        "encaje con la oferta currículum",
        "currículum base y adaptado",
        "personalizar currículum para cada oferta",
      ],
      keyTakeaways: [
        "Mantén un currículum base completo y crea una copia adaptada para cada candidatura importante.",
        "Separa requisitos obligatorios de deseables y comprueba coincidencias exactas y sinónimos en lugar de perseguir porcentajes arbitrarios.",
        "Prioriza tus logros más pertinentes y usa el vocabulario de la oferta donde describa con claridad tu trabajo.",
      ],
      sections: [
        {
          id: "cerrar-la-brecha-de-vocabulario",
          heading: "Por qué un currículum genérico pierde encaje en la preselección",
          blocks: [
            {
              type: "paragraph",
              text: "Enviar el mismo archivo a veinte ofertas genera una brecha de vocabulario fácil de pasar por alto. Puede que hayas guiado la puesta en marcha de nuevos clientes y gestionado renovaciones trimestrales, mientras la oferta busca “onboarding de clientes”, “retención” y “HubSpot”. Si tus palabras no coinciden con las del equipo de selección, tu experiencia cuesta más de detectar.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Un currículum doblado en forma de chaqueta junto a una cinta métrica y unas tijeras de sastre.",
              caption:
                "Si la oferta pide experiencia en onboarding de clientes, da un ejemplo concreto. ¿A cuántos clientes guiaste durante la configuración inicial el trimestre pasado?",
            },
            {
              type: "paragraph",
              text: "Las reescrituras genéricas en un clic suelen diluir tu voz o sustituir datos concretos por texto vago. Adaptar bien consiste en priorizar los logros más pertinentes para ese puesto y acercar la redacción a los términos que emplea el equipo contratante.",
            },
            {
              type: "callout",
              tone: "info",
              title: "En qué consiste una buena adaptación",
              text: "Adaptar significa dar prioridad a las partes de tu trayectoria que más importan para esa oferta y usar el término exacto del anuncio cuando describe con precisión tu trabajo.",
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
                  text: "Guarda todos tus puestos, fechas exactas, logros medibles, herramientas y certificaciones en un documento maestro.",
                },
                {
                  label: "Duplícalo para cada candidatura relevante.",
                  text: "Asocia cada copia adaptada a la oferta y empresa concretas para repasar exactamente lo que leerá quien te entreviste.",
                },
                {
                  label: "Ajusta el orden y el vocabulario.",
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
                  "Comprobar que cada punto aparece con claridad en el resumen, la experiencia y las habilidades.",
                ],
                [
                  "Deseable",
                  "“Se valorará”, “Deseable”, “Plus”",
                  "Destacar los conocimientos que ya aportas sin restar espacio a los requisitos principales.",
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
          heading: "Paso 2: revisa coincidencias exactas y sinónimos en vez de un porcentaje arbitrario",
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
                  text: "Ya demostraste la competencia con otro nombre —por ejemplo, “PostgreSQL” cuando la oferta pide “SQL”, o “renovaciones de cuentas” cuando habla de “retención”. Usar la expresión exacta de la oferta es una edición rápida y clara.",
                },
                {
                  label: "No encontrado tal cual",
                  text: "El término no figura en tu redacción actual. Sirve para revisar si ese trabajo quedó implícito o si conviene resaltar experiencia equivalente.",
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
          id: "paso-3-ejemplos-antes-y-despues",
          heading: "Paso 3: afina cada logro con claridad (tres ejemplos de antes y después)",
          blocks: [
            {
              type: "paragraph",
              text: "Estos tres casos muestran cómo ediciones concretas cierran la distancia de vocabulario con la descripción de la oferta:",
            },
            {
              type: "beforeAfter",
              context: "Customer success — alineando vocabulario con el anuncio",
              before:
                "Ayudaba a clientes nuevos a empezar con la aplicación y hablaba con ellos antes de finalizar el contrato para que siguieran usando el servicio.",
              after:
                "Dirigí el onboarding estructurado de más de 40 cuentas B2B por trimestre y gestioné renovaciones en HubSpot, manteniendo un 94% de retención bruta.",
              why: "Sustituye frases vagas por los términos exactos de la oferta (“onboarding”, “renovaciones”, “HubSpot”, “retención”) apoyados en alcance y datos concretos.",
            },
            {
              type: "beforeAfter",
              context: "Representante de ventas — vinculando CRM y actividad comercial",
              before:
                "Encargado de contactar leads, actualizar el CRM y cerrar nuevos acuerdos cada trimestre.",
              after:
                "Gestioné el ciclo completo de ventas B2B en Salesforce, desde el descubrimiento consultivo hasta el cierre, superando la cuota trimestral en cuentas mid-market.",
              why: "Elimina la apertura débil (“Encargado de”), nombra el CRM (“Salesforce”) y precisa el proceso comercial.",
            },
            {
              type: "beforeAfter",
              context: "Experiencia transferible — mostrando procesos equivalentes con precisión",
              before:
                "Seguía el uso de clientes en hojas de cálculo y avisaba al equipo de incidencias.",
              after:
                "Elaboré informes mensuales de churn y salud de cartera en HubSpot para detectar cuentas en riesgo 60 días antes de la renovación.",
              why: "Muestra el proceso de retención que busca el equipo (“churn”, “salud de cartera”, “renovación”) junto con la herramienta utilizada.",
            },
          ],
        },
        {
          id: "como-te-ayuda-cv-sapiens",
          heading: "Cómo te ayuda CV Sapiens a revisar cada cambio línea por línea",
          blocks: [
            {
              type: "paragraph",
              text: "CV Sapiens separa a propósito el análisis de la edición. Primero, el encaje con la oferta cuenta en código cuántos requisitos obligatorios aparecen tal cual, cuáles coinciden por sinónimo y si hay señales de exceso de palabras clave.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Tú decides qué cambia en cada línea",
              text: "Cuando usas sugerencias de adaptación en un plan de pago, cada propuesta queda bajo tu control:",
              bullets: [
                "Cada sugerencia muestra el fragmento exacto de tu currículum del que parte.",
                "Cuando conviene añadir una cifra que todavía no incluiste, un marcador te invita a completarla con tu dato o eliminarla.",
                "Los requisitos ausentes aparecen como preguntas breves para que decidas qué destacar.",
                "Nada se guarda en tu currículum hasta que haces clic en Mantener.",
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
            "Dedica tiempo a adaptar el currículum para las ofertas que encajan bien con tu perfil. Con un currículum base bien armado, crear una copia adaptada lleva solo unos minutos: reordenar logros, usar términos equivalentes precisos y revisar requisitos obligatorios.",
        },
        {
          question: "¿Qué hago si me falta uno de los requisitos de la oferta?",
          answer:
            "Destaca flujos de trabajo cercanos y herramientas equivalentes que manejas, y valora si el requisito ausente es excluyente (como una habilitación oficial) o flexible.",
        },
        {
          question: "¿Cuándo se considera que hay exceso de palabras clave?",
          answer:
            "Incluir cada término relevante de forma natural en el resumen, las habilidades y uno o dos logros de experiencia es suficiente. Superar 30 habilidades listadas, repetir una palabra más de 6 veces o pegar bloques separados por comas resta claridad.",
        },
        {
          question: "¿CV Sapiens utiliza mi currículum para entrenar modelos de IA?",
          answer:
            "No. Según nuestra política de privacidad, el contenido de tu currículum no se usa para entrenar modelos de IA y las funciones de IA solo se ejecutan cuando tú lo solicitas.",
        },
      ],
    },
  },
};
