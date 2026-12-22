import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/support-and-onboarding.jpg",
  width: 1280,
  height: 720,
};

export const customerServiceSuccessArticle: BlogArticleRecord = {
  id: "customer-service-customer-success-resume-guide",
  category: "profession-guides",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: ["modern", "slant", "solo", "duo"],
  relatedExampleIds: [
    "customerService",
    "customerSuccess",
    "salesRepresentative",
  ],
  relatedArticleIds: [
    "tailor-resume-to-job-description",
    "latam-brazil-resume-english-international",
  ],
  primaryExampleId: "customerService",
  locales: {
    en: {
      slug: "customer-service-and-customer-success-resume-guide",
      title: "Customer service and customer success resume guide: skills, metrics and examples",
      description:
        "How to write a customer service or customer success resume with real metrics like CSAT, retention and onboarding—plus a full example and free job match check.",
      excerpt:
        "Support and customer success resumes often sound identical (“helped customers with inquiries”). Here is how to align your wording to the posting, show real service or retention metrics and check your match.",
      readingTimeMinutes: 8,
      keywords: [
        "customer service resume example",
        "customer success manager resume",
        "customer support to customer success resume",
        "bilingual customer support remote resume",
      ],
      keyTakeaways: [
        "Match your wording to the role: support emphasizes CSAT, first-contact resolution and ticket volume; customer success emphasizes onboarding, renewals and retention.",
        "Name the exact help-desk and CRM platforms you used (Zendesk, Intercom, HubSpot, Salesforce) inside experience bullets.",
        "If transitioning from customer support into customer success, highlight honest proactive work—de-escalation saves, onboarding walkthroughs and self-service guides.",
      ],
      sections: [
        {
          id: "customer-service-vs-customer-success",
          heading: "Customer service vs. customer success: aligning your wording to the posting",
          blocks: [
            {
              type: "paragraph",
              text: "Customer service and customer success overlap heavily in day-to-day empathy, product knowledge and problem solving, yet hiring teams filter them on very different outcomes. Using the right vocabulary for the specific posting helps both ATS search and hiring managers see your fit immediately.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "A headset user points to an onboarding checklist beside a resolved chat.",
              caption:
                "For support roles, count the issues you resolved on first contact. For customer success, count the new accounts you guided through setup.",
            },
            {
              type: "table",
              caption: "How hiring teams separate customer service and customer success responsibilities",
              headers: [
                "Dimension",
                "Customer service / support",
                "Customer success (CSM)",
              ],
              rows: [
                [
                  "Primary motion",
                  "Responsive issue resolution across chat, email and phone queues",
                  "Proactive lifecycle management from onboarding through renewal and expansion",
                ],
                [
                  "Metrics hiring managers look for",
                  "CSAT, first-contact resolution (FCR), daily ticket volume, average handle time, help-center deflection",
                  "Book size (accounts or ARR), time-to-first-value, gross and net retention, NPS, expansion revenue",
                ],
                [
                  "Typical systems",
                  "Zendesk, Intercom, Freshdesk, billing and order tools, knowledge bases",
                  "HubSpot, Salesforce, onboarding checklists, QBR decks, churn and health reporting",
                ],
                [
                  "Bridge from support to CS",
                  "Highlight proactive account saves, onboarding calls, QA coaching and feedback shared with product",
                  "Keep your real support title; foreground proactive outcomes rather than inventing a CSM title",
                ],
              ],
            },
          ],
        },
        {
          id: "metrics-that-prove-customer-impact",
          heading: "Metrics that prove customer impact",
          blocks: [
            {
              type: "paragraph",
              text: "Saying “provided excellent customer service” gives a recruiter no way to tell whether you handled ten inquiries a week or sixty-five tickets a day across three channels. You do not need executive revenue numbers to quantify your work—operational metrics you already see in your weekly dashboard are enough:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Volume and channel mix:",
                  text: "“65+ daily tickets across chat, email and phone” or “portfolio of 120 small-business B2B accounts”.",
                },
                {
                  label: "Quality and speed:",
                  text: "CSAT score, first-contact resolution rate, SLA adherence or average handle time kept under target.",
                },
                {
                  label: "Documentation and prevention:",
                  text: "Number of help-center articles or onboarding guides written and the drop in repeat how-to tickets.",
                },
                {
                  label: "Retention and onboarding:",
                  text: "New accounts onboarded per quarter, faster time-to-first-value, at-risk accounts saved or quarterly renewal rate.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "What if you do not have exact percentages?",
              text: "Never guess a percentage to make a bullet look impressive. Use verifiable scope instead—number of channels covered, team size coached, types of billing escalations resolved or cadence of customer training webinars.",
            },
          ],
        },
        {
          id: "core-tools-and-bilingual-skills",
          heading: "Core tools and bilingual skills hiring teams search for",
          blocks: [
            {
              type: "paragraph",
              text: "Recruiters regularly search their ATS for specific help-desk and CRM platforms—Zendesk, Intercom, HubSpot, Salesforce, Jira—because tool familiarity cuts ramp time. Mention each tool inside the bullet where you used it as well as in your Skills section.",
            },
            {
              type: "paragraph",
              text: "For remote and bilingual customer roles across the Americas and Europe, state your languages plainly with concrete proficiency labels (for example, “English — Fluent; Spanish — Native” or “Portuguese — Native; English — Full professional proficiency”). Avoid decorative progress dots or rating bars that parsers cannot read.",
            },
          ],
        },
        {
          id: "before-and-after-bullet-rewrites",
          heading: "Before and after bullet rewrites",
          blocks: [
            {
              type: "beforeAfter",
              context: "Customer service representative — turning generic queue work into measurable service proof",
              before:
                "Answered customer questions by chat, email and phone, helped with billing problems and updated help docs.",
              after:
                "Resolved 65+ daily customer tickets across Zendesk chat, email and phone with a 97% CSAT score and 86% first-contact resolution rate; authored 28 help-center articles that cut repeat how-to inquiries by 21%.",
              why: "Names the exact platform (Zendesk), quantifies daily volume, quality (CSAT, FCR) and shows proactive ticket deflection through documentation.",
            },
            {
              type: "beforeAfter",
              context: "Customer success manager — connecting onboarding to renewals and risk detection",
              before:
                "Managed client relationships, did onboarding calls and tracked customers who might cancel.",
              after:
                "Managed a book of 120 B2B accounts in HubSpot (94% gross retention, 112% net revenue retention), onboarded 40+ new accounts per quarter and built monthly churn reports flagging at-risk accounts 60 days ahead of renewal.",
              why: "Replaces soft phrasing with concrete portfolio size, CRM tool, retention figures and an early-warning process hiring managers recognize immediately.",
            },
          ],
        },
        {
          id: "complete-resume-walkthrough",
          heading: "Complete customer service and customer success resume walkthrough",
          blocks: [
            {
              type: "paragraph",
              text: "Here is a focused walkthrough drawn from our Customer Service Representative example. Notice how every line balances empathy with concrete ticket, de-escalation and documentation outcomes—and how easily it bridges toward Customer Success roles:",
            },
            {
              type: "walkthrough",
              title: "Customer service representative — clean single-column structure",
              candidateName: "Taylor Rivera",
              roleLine: "Customer Service Representative",
              locationLine: "Phoenix, AZ | linkedin.com/in/taylorrivera-support",
              templateId: "modern",
              summary:
                "Empathetic customer service specialist with four years of experience resolving high-volume chat, email, and phone inquiries with consistently high CSAT and first-contact resolution.",
              experienceHeading: "Work Experience",
              experienceRole: "Senior Customer Service Representative",
              experienceOrg: "Desert Home Goods — Phoenix, AZ",
              experienceDates: "May 2022 – Present",
              bullets: [
                "Resolved 65+ daily customer tickets across Zendesk chat, email, and phone with a 97% CSAT score.",
                "Maintained an 86% first-contact resolution rate on billing, shipping, and warranty escalations.",
                "Authored 28 help-center articles that reduced repeat how-to inquiries by 21%.",
              ],
              skillsHeading: "Core Skills",
              skills: [
                "Omnichannel Support",
                "Zendesk & Intercom",
                "De-Escalation",
                "Knowledge Base Writing",
                "Order & Billing Systems",
                "QA & Coaching",
              ],
              note: "Applying for Customer Success instead? Compare this layout with our Customer Success Manager example, which keeps the same clarity while centering onboarding, QBRs and renewals.",
              exampleId: "customerService",
            },
          ],
        },
        {
          id: "checking-your-resume-against-a-posting",
          heading: "Checking your resume against a support or customer success posting",
          blocks: [
            {
              type: "paragraph",
              text: "Before submitting, compare your tailored copy against the actual job description in CV Sapiens’s free Job Match checker. Instead of an opaque percentage score, you get a direct requirement count—such as “5 of 6 required shown”—showing which terms matched exactly, which matched as synonyms (for example, “help-desk ticketing” matching “Zendesk” or “renewals” matching “retention”) and which are not yet written on the page.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Free PDF and TXT export, or full application kits when applying to several roles",
              text: "All 22 templates—including Modern, Slant, Solo and Duo—are free to customize and download as PDF or TXT with no card required. When you want to turn one posting into a tailored resume, matching cover letter and interview prep pack together, the one-time $9.90 5-Day Pass unlocks full application kits without auto-renewing.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "How do I tailor a customer service resume for a customer success manager role honestly?",
          answer:
            "Keep your real job titles intact and promote bullets that show proactive customer work: onboarding walkthroughs, de-escalation saves, training webinars, help-center guides and feedback passed to product teams.",
        },
        {
          question: "Should I list soft skills like “communication” or “empathy” in the skills section?",
          answer:
            "Use your skills section primarily for concrete capabilities and tools (Zendesk, HubSpot, omnichannel support, de-escalation, billing systems, languages). Demonstrate empathy and communication through specific customer outcomes in your bullets.",
        },
        {
          question: "How should bilingual customer support agents format languages on a resume?",
          answer:
            "Add a dedicated Languages section listing each language and plain proficiency level (“English — Fluent”, “Spanish — Native”) and mention bilingual queues inside your experience bullets if you handled tickets in both languages.",
        },
        {
          question: "Which resume template works best for customer service and customer success?",
          answer:
            "Single-column layouts like Modern, Slant or Solo are easy for both hospital, retail and SaaS portals to parse cleanly. Duo is a clean two-column choice when your entire resume fits comfortably on one page.",
        },
      ],
    },
    "pt-BR": {
      slug: "curriculo-atendimento-ao-cliente-e-customer-success",
      title: "Currículo para atendimento ao cliente e customer success: métricas e exemplos",
      description:
        "Aprenda a destacar CSAT, resolução no primeiro contato, onboarding e retenção no currículo de atendimento ou customer success, com exemplo completo para editar.",
      excerpt:
        "Currículos de suporte e customer success muitas vezes parecem iguais (“atendimento a clientes por chat e telefone”). Veja como alinhar o vocabulário à vaga e comprovar impacto com indicadores reais.",
      readingTimeMinutes: 8,
      keywords: [
        "currículo atendimento ao cliente",
        "currículo customer success",
        "currículo suporte ao cliente remoto",
        "como migrar de atendimento para customer success",
      ],
      keyTakeaways: [
        "Alinhe o vocabulário ao cargo: suporte destaca CSAT, resolução no primeiro contato e volume de chamados; customer success destaca onboarding, renovações e retenção.",
        "Cite as plataformas reais usadas na rotina (Zendesk, Intercom, HubSpot, Salesforce) dentro dos tópicos de experiência.",
        "Para migrar de atendimento para customer success, destaque ações proativas reais — retenção de clientes em risco, treinamentos e base de conhecimento — sem alterar seus cargos passados.",
      ],
      sections: [
        {
          id: "atendimento-vs-customer-success",
          heading: "Atendimento ao cliente e customer success: alinhe a linguagem à vaga",
          blocks: [
            {
              type: "paragraph",
              text: "Atendimento ao cliente e customer success compartilham escuta ativa, domínio do produto e resolução de problemas, mas as empresas avaliam cada área por indicadores diferentes. Ajustar o vocabulário para o cargo exato da vaga facilita tanto a busca no ATS quanto a leitura do gestor.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Uma atendente de headset aponta para uma lista de etapas do onboarding ao lado de uma conversa resolvida.",
              caption:
                "Para vagas de suporte, mostre quantos chamados você resolveu no primeiro contato. Para Customer Success, indique quantas contas novas você acompanhou na implantação.",
            },
            {
              type: "table",
              caption: "Diferenças práticas entre atendimento ao cliente e customer success no currículo",
              headers: [
                "Frente",
                "Atendimento / suporte ao cliente",
                "Customer success (CS)",
              ],
              rows: [
                [
                  "Foco principal",
                  "Resolução ágil de chamados em chat, e-mail, WhatsApp e telefone",
                  "Acompanhamento proativo da carteira do onboarding à renovação e expansão",
                ],
                [
                  "Métricas mais buscadas",
                  "CSAT, resolução no primeiro contato (FCR), volume diário de chamados, TMA, artigos de autoatendimento",
                  "Tamanho da carteira, tempo até primeiro valor, retenção bruta e líquida, NPS, expansão de receita",
                ],
                [
                  "Ferramentas frequentes",
                  "Zendesk, Intercom, Freshdesk, sistemas de cobrança e base de conhecimento",
                  "HubSpot, Salesforce, planos de onboarding, QBRs, relatórios de churn e saúde da carteira",
                ],
                [
                  "Transição de suporte para CS",
                  "Destaque retenção em escalonamentos, onboarding guiado, treinamento de colegas e feedback para produto",
                  "Mantenha seu cargo real de suporte e dê destaque às entregas preventivas sem inventar título de CSM",
                ],
              ],
            },
          ],
        },
        {
          id: "metricas-que-comprovam-impacto",
          heading: "Métricas que comprovam impacto no relacionamento com clientes",
          blocks: [
            {
              type: "paragraph",
              text: "Escrever “prestei atendimento de excelência” não informa se você atendia dez solicitações por semana ou sessenta chamados por dia em três canais. Você não precisa de números executivos para quantificar seu trabalho — os indicadores da sua rotina já provam resultado:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Volume e canais:",
                  text: "“Mais de 65 chamados diários em chat, e-mail e telefone” ou “carteira de 120 contas B2B”.",
                },
                {
                  label: "Qualidade e agilidade:",
                  text: "Nota de CSAT, taxa de resolução no primeiro contato (FCR), cumprimento de SLA ou tempo médio de atendimento (TMA).",
                },
                {
                  label: "Documentação e prevenção:",
                  text: "Quantidade de artigos escritos na central de ajuda e redução de dúvidas repetitivas.",
                },
                {
                  label: "Onboarding e retenção:",
                  text: "Contas implantadas por trimestre, redução no tempo de ativação, reversão de cancelamentos ou taxa de renovação.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "E se você não tiver porcentagens exatas?",
              text: "Nunca chute uma porcentagem para parecer mais forte. Informe o escopo verificável: canais atendidos, tipos de escalonamento resolvidos, quantidade de novos atendentes treinados ou frequência de reuniões com clientes.",
            },
          ],
        },
        {
          id: "ferramentas-e-idiomas-para-vagas-remotas",
          heading: "Ferramentas centrais e idiomas que recrutadores buscam",
          blocks: [
            {
              type: "paragraph",
              text: "Recrutadores pesquisam diretamente por nomes de ferramentas de atendimento e CRM — Zendesk, Intercom, HubSpot, Salesforce, Jira — porque a familiaridade reduz o tempo de adaptação. Cite cada sistema no tópico em que você realmente o utilizou, além da seção de Habilidades.",
            },
            {
              type: "paragraph",
              text: "Para vagas remotas bilíngues no Brasil e no exterior, informe o nível de idioma em texto claro na seção de Idiomas (por exemplo, “Português — Nativo; Inglês — Fluente” ou “Espanhol — Avançado”), sem barras gráficas ou estrelas que leitores ATS ignoram.",
            },
          ],
        },
        {
          id: "exemplos-de-antes-e-depois",
          heading: "Reescritas de tópicos: antes e depois",
          blocks: [
            {
              type: "beforeAfter",
              context: "Atendimento ao cliente — saindo de rotina genérica para resultados verificáveis",
              before:
                "Atendia dúvidas de clientes por chat, e-mail e telefone, ajudava em cobranças e atualizava tutoriais.",
              after:
                "Resolveu mais de 65 chamados diários via Zendesk (chat, e-mail e telefone) com 97% de CSAT e 86% de resolução no primeiro contato; escreveu 28 artigos na central de ajuda que reduziram dúvidas repetitivas em 21%.",
              why: "Cita a ferramenta exata (Zendesk), quantifica volume e qualidade (CSAT e FCR) e comprova prevenção de chamados por documentação.",
            },
            {
              type: "beforeAfter",
              context: "Customer success — ligando onboarding, renovações e controle de churn",
              before:
                "Cuidava do relacionamento com clientes, fazia reuniões de entrada e acompanhava contas com risco de cancelar.",
              after:
                "Gerenciou carteira de 120 contas B2B no HubSpot (94% de retenção bruta e 112% de retenção líquida), conduziu onboarding de mais de 40 contas por trimestre e criou relatórios mensais de churn com 60 dias de antecedência à renovação.",
              why: "Substitui frases amplas por tamanho de carteira, CRM utilizado, indicadores de retenção e processo estruturado de prevenção de cancelamento.",
            },
          ],
        },
        {
          id: "exemplo-comentado-atendimento-e-cs",
          heading: "Estrutura comentada de currículo de atendimento ao cliente",
          blocks: [
            {
              type: "paragraph",
              text: "Confira abaixo um recorte do nosso exemplo de Atendimento ao Cliente. Repare no equilíbrio entre clareza no relacionamento, ferramentas citadas e indicadores objetivos:",
            },
            {
              type: "walkthrough",
              title: "Atendimento ao cliente — estrutura limpa em coluna única",
              candidateName: "Taylor Rivera",
              roleLine: "Especialista em Atendimento ao Cliente",
              locationLine: "Phoenix, AZ | linkedin.com/in/taylorrivera-support",
              templateId: "modern",
              summary:
                "Especialista em atendimento ao cliente com quatro anos de experiência na resolução de alto volume de solicitações em chat, e-mail e telefone, mantendo alto CSAT e resolução no primeiro contato.",
              experienceHeading: "Experiência Profissional",
              experienceRole: "Especialista Sênior em Atendimento ao Cliente",
              experienceOrg: "Desert Home Goods — Phoenix, AZ",
              experienceDates: "mai/2022 – atual",
              bullets: [
                "Resolveu mais de 65 chamados diários via chat, e-mail e telefone no Zendesk com 97% de CSAT.",
                "Manteve taxa de 86% de resolução no primeiro contato em escalonamentos de cobrança, entrega e garantia.",
                "Redigiu 28 artigos para a central de ajuda que reduziram contatos repetitivos de uso em 21%.",
              ],
              skillsHeading: "Principais Habilidades",
              skills: [
                "Atendimento Omnichannel",
                "Zendesk e Intercom",
                "Gestão de Escalonamentos",
                "Base de Conhecimento",
                "Sistemas de Cobrança",
                "QA e Treinamento",
              ],
              note: "Se você mira vagas de Customer Success, compare também com o exemplo de Gerente de Sucesso do Cliente para ver como destacar onboarding, QBRs e renovações.",
              exampleId: "customerService",
            },
          ],
        },
        {
          id: "conferindo-compatibilidade-com-a-vaga",
          heading: "Conferindo a compatibilidade do currículo com uma vaga real",
          blocks: [
            {
              type: "paragraph",
              text: "Antes de enviar sua candidatura, compare a cópia adaptada com a descrição da vaga no verificador gratuito do CV Sapiens. Em vez de uma porcentagem vaga, você vê uma contagem direta de requisitos — como “5 de 6 obrigatórios encontrados” — diferenciando correspondência exata, sinônimo e termo ainda ausente.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Download gratuito em PDF e TXT ou kit completo quando enviar várias candidaturas",
              text: "Todos os 22 modelos — incluindo Modern, Slant, Solo e Duo — permitem editar e baixar PDF e TXT gratuitamente, sem cartão. Quando você quiser transformar uma descrição de vaga em currículo adaptado, carta de apresentação e preparação para entrevista juntos, o Passe de 5 dias custa US$ 9,90 em pagamento único sem renovação.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Como adaptar um currículo de atendimento para migrar para customer success sem mentir?",
          answer:
            "Preserve seus cargos reais e suba nos tópicos as entregas mais próximas de CS: sessões de onboarding, reversão de cancelamentos, criação de materiais de autoatendimento, treinamentos de clientes e repasse estruturado de feedback ao time de produto.",
        },
        {
          question: "Devo listar habilidades como “empatia” e “boa comunicação” na seção de habilidades?",
          answer:
            "Reserve a seção de habilidades principalmente para competências técnicas e ferramentas (Zendesk, HubSpot, atendimento omnichannel, base de conhecimento, idiomas). Demonstre empatia e comunicação por meio dos resultados descritos nas experiências.",
        },
        {
          question: "Como destacar atendimento bilíngue para vagas remotas?",
          answer:
            "Crie uma seção clara de Idiomas com níveis diretos (“Português — Nativo”, “Inglês — Fluente”) e mencione nos tópicos da experiência quando você operou filas de suporte em mais de um idioma.",
        },
        {
          question: "Qual modelo funciona melhor para atendimento ao cliente e customer success?",
          answer:
            "Modelos de coluna única como Modern, Slant ou Solo facilitam a leitura em portais como Gupy, Greenhouse e Workday. O Duo é uma boa alternativa de duas colunas quando todo o currículo cabe confortavelmente em uma página.",
        },
      ],
    },
    es: {
      slug: "curriculum-atencion-al-cliente-y-customer-success",
      title: "Currículum de atención al cliente y customer success: métricas y ejemplos reales",
      description:
        "Cómo redactar un currículum de atención al cliente o customer success con métricas reales (CSAT, retención, onboarding), herramientas clave y ejemplo completo.",
      excerpt:
        "Muchos currículums de soporte y customer success suenan iguales (“atendía consultas por chat y teléfono”). Aprende a alinear tu vocabulario a la oferta y mostrar métricas reales.",
      readingTimeMinutes: 8,
      keywords: [
        "currículum atención al cliente",
        "currículum customer success",
        "currículum soporte técnico remoto bilingüe",
        "habilidades currículum atención al cliente",
      ],
      keyTakeaways: [
        "Alinea tu lenguaje al puesto: soporte prioriza CSAT, resolución en primer contacto y volumen de tickets; customer success prioriza onboarding, renovaciones y retención.",
        "Nombra las herramientas exactas que manejaste (Zendesk, Intercom, HubSpot, Salesforce) dentro de tus logros de experiencia.",
        "Si pasas de soporte a customer success, destaca trabajo proactivo real —retención de cuentas en riesgo, guías de autoayuda y formación a clientes— sin alterar tus puestos reales.",
      ],
      sections: [
        {
          id: "atencion-al-cliente-vs-customer-success",
          heading: "Atención al cliente frente a customer success: alinea tus palabras a la oferta",
          blocks: [
            {
              type: "paragraph",
              text: "Atención al cliente y customer success comparten empatía, conocimiento de producto y resolución de problemas, pero los equipos de selección evalúan cada puesto con métricas diferentes. Ajustar tu vocabulario al perfil exacto de la oferta mejora tanto la búsqueda en ATS como la lectura humana.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Una agente con auriculares señala una lista de pasos de incorporación junto a una consulta resuelta.",
              caption:
                "Para puestos de soporte, indica cuántas consultas resolviste en el primer contacto. Para Customer Success, indica a cuántas cuentas nuevas guiaste durante la puesta en marcha.",
            },
            {
              type: "table",
              caption: "Diferencias prácticas entre atención al cliente y customer success en el currículum",
              headers: [
                "Aspecto",
                "Atención al cliente / soporte",
                "Customer success (CSM)",
              ],
              rows: [
                [
                  "Enfoque diario",
                  "Resolución ágil de consultas y tickets por chat, correo y teléfono",
                  "Gestión proactiva del ciclo de vida: onboarding, adopción, renovaciones y expansión",
                ],
                [
                  "Métricas más valoradas",
                  "CSAT, resolución en primer contacto (FCR), volumen diario de tickets, tiempo medio de atención, artículos de ayuda",
                  "Tamaño de cartera, tiempo hasta primer valor, retención bruta y neta, NPS, ingresos de expansión",
                ],
                [
                  "Herramientas clave",
                  "Zendesk, Intercom, Freshdesk, sistemas de facturación y centros de ayuda",
                  "HubSpot, Salesforce, planes de onboarding, QBRs, informes de churn y salud de cartera",
                ],
                [
                  "Paso de soporte a CS",
                  "Destaca cuentas retenidas tras incidencias, sesiones de bienvenida, formación a compañeros y mejoras propuestas a producto",
                  "Conserva tu puesto real de soporte y prioriza logros proactivos en lugar de inventar un título de CSM",
                ],
              ],
            },
          ],
        },
        {
          id: "metricas-que-demuestran-impacto",
          heading: "Métricas que demuestran impacto en clientes",
          blocks: [
            {
              type: "paragraph",
              text: "Escribir “ofrecí una buena atención al cliente” no aclara si gestionabas diez consultas semanales o sesenta y cinco tickets al día en tres canales. No necesitas cifras directivas para aportar pruebas: los indicadores de tu operación diaria bastan:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Volumen y canales:",
                  text: "“Más de 65 tickets diarios en chat, correo y teléfono” o “cartera de 120 cuentas B2B”.",
                },
                {
                  label: "Calidad y rapidez:",
                  text: "Puntuación CSAT, tasa de resolución en primer contacto (FCR), cumplimiento de SLA o tiempo medio de gestión.",
                },
                {
                  label: "Documentación preventiva:",
                  text: "Número de artículos publicados en el centro de ayuda y reducción de consultas repetitivas.",
                },
                {
                  label: "Onboarding y retención:",
                  text: "Cuentas incorporadas por trimestre, menor tiempo hasta primer valor, cuentas en riesgo recuperadas o tasa de renovación.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "Qué hacer si no recuerdas porcentajes exactos",
              text: "Nunca inventes porcentajes para adornar una línea. Describe alcance real y verificable: canales cubiertos, tipos de incidencias de facturación resueltas, personas nuevas formadas o frecuencia de sesiones con clientes.",
            },
          ],
        },
        {
          id: "herramientas-y-perfil-bilingue",
          heading: "Herramientas clave e idiomas que buscan los equipos remotos",
          blocks: [
            {
              type: "paragraph",
              text: "Los reclutadores filtran con frecuencia por plataformas concretas —Zendesk, Intercom, HubSpot, Salesforce, Jira— porque conocer la herramienta acorta la incorporación. Nombra cada plataforma dentro del logro donde la usaste y también en tu sección de Habilidades.",
            },
            {
              type: "paragraph",
              text: "Para puestos remotos bilingües, detalla tus idiomas con niveles explícitos en texto plano (“Español — Nativo”, “Inglés — Fluido / C1”) sin gráficos de estrellas ni barras que los lectores ATS ignoran.",
            },
          ],
        },
        {
          id: "reescrituras-antes-y-despues",
          heading: "Ejemplos de antes y después en atención al cliente y customer success",
          blocks: [
            {
              type: "beforeAfter",
              context: "Atención al cliente — pasar de tareas generales a pruebas medibles de servicio",
              before:
                "Atendía dudas de clientes por chat, correo y teléfono, ayudaba con facturación y actualizaba guías de ayuda.",
              after:
                "Resolvió más de 65 tickets diarios en Zendesk (chat, correo y teléfono) con un 97% de CSAT y 86% de resolución en primer contacto; redactó 28 artículos de autoayuda que redujeron en un 21% las consultas repetitivas.",
              why: "Especifica la herramienta (Zendesk), cuantifica volumen y calidad (CSAT y FCR) y demuestra prevención de carga mediante documentación.",
            },
            {
              type: "beforeAfter",
              context: "Customer success — conectar onboarding, renovaciones y control de churn",
              before:
                "Llevaba la relación con clientes, hacía llamadas de inicio y seguía cuentas que podían darse de baja.",
              after:
                "Gestionó una cartera de 120 cuentas B2B en HubSpot (94% de retención bruta y 112% de retención neta), completó el onboarding de más de 40 cuentas por trimestre y creó informes mensuales de churn con 60 días de antelación a la renovación.",
              why: "Sustituye frases ambiguas por volumen de cartera, CRM real, métricas de retención y un sistema claro de detección temprana.",
            },
          ],
        },
        {
          id: "recorrido-por-curriculum-completo",
          heading: "Recorrido por un currículum completo de atención al cliente",
          blocks: [
            {
              type: "paragraph",
              text: "Este resumen parte de nuestro ejemplo de Atención al Cliente. Observa cómo combina trato cercano con cifras reales de tickets, resolución en primer contacto y creación de guías:",
            },
            {
              type: "walkthrough",
              title: "Atención al cliente — estructura limpia de una columna",
              candidateName: "Taylor Rivera",
              roleLine: "Especialista en Atención al Cliente",
              locationLine: "Phoenix, AZ | linkedin.com/in/taylorrivera-support",
              templateId: "modern",
              summary:
                "Especialista en atención al cliente con cuatro años de experiencia resolviendo un alto volumen de consultas por chat, correo y teléfono con niveles constantes de CSAT y resolución en primer contacto.",
              experienceHeading: "Experiencia Laboral",
              experienceRole: "Especialista Sénior en Atención al Cliente",
              experienceOrg: "Desert Home Goods — Phoenix, AZ",
              experienceDates: "may. 2022 – actualidad",
              bullets: [
                "Resolvió más de 65 tickets diarios por chat, correo y teléfono en Zendesk con una valoración CSAT del 97%.",
                "Mantuvo un 86% de resolución en primer contacto en escalados de facturación, envíos y garantías.",
                "Redactó 28 artículos para el centro de ayuda que redujeron en un 21% las consultas repetitivas.",
              ],
              skillsHeading: "Habilidades Clave",
              skills: [
                "Soporte Omnicanal",
                "Zendesk e Intercom",
                "Gestión de Escalados",
                "Base de Conocimiento",
                "Sistemas de Facturación",
                "Calidad y Formación",
              ],
              note: "Si preparas candidaturas para Customer Success, compáralo con nuestro ejemplo de Customer Success Manager centrado en onboarding, QBRs y renovaciones.",
              exampleId: "customerService",
            },
          ],
        },
        {
          id: "comprobar-encaje-con-una-oferta-real",
          heading: "Cómo comprobar tu currículum frente a una oferta real",
          blocks: [
            {
              type: "paragraph",
              text: "Antes de enviar tu candidatura, compara tu copia adaptada con la oferta en el comprobador gratuito de encaje de CV Sapiens. En lugar de un porcentaje opaco, obtienes un recuento claro —como “5 de 6 obligatorios presentes”— indicando coincidencias exactas, sinónimos reconocidos y términos aún ausentes.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Descarga gratis en PDF y TXT o kit completo cuando preparas varias ofertas",
              text: "Las 22 plantillas —incluidas Modern, Slant, Solo y Duo— se editan y descargan gratis en PDF y TXT sin tarjeta. Cuando quieras convertir una oferta en currículum adaptado, carta de presentación y preparación para la entrevista en un solo flujo, el Pase de 5 días cuesta 9,90 USD en pago único sin renovación.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Cómo adaptar un currículum de soporte para pasar a customer success sin exagerar?",
          answer:
            "Mantén tus puestos reales y prioriza en tus logros las tareas proactivas: sesiones de onboarding, retención de clientes en riesgo, documentación de autoayuda, formación y mejoras compartidas con producto.",
        },
        {
          question: "¿Conviene poner “empatía” o “buena comunicación” en la lista de habilidades?",
          answer:
            "Aprovecha esa sección para herramientas y competencias concretas (Zendesk, HubSpot, soporte omnicanal, base de conocimiento, idiomas). La empatía y la comunicación se demuestran mucho mejor con resultados reales en tu experiencia.",
        },
        {
          question: "¿Cómo presentar idiomas para puestos remotos de soporte bilingüe?",
          answer:
            "Incluye una sección de Idiomas con niveles directos (“Español — Nativo”, “Inglés — Fluido”) y menciona en tus logros si gestionabas colas o clientes en ambos idiomas.",
        },
        {
          question: "¿Qué plantilla conviene más para atención al cliente y customer success?",
          answer:
            "Plantillas de una sola columna como Modern, Slant o Solo facilitan la lectura automática en cualquier portal. Duo es una opción limpia de dos columnas cuando todo cabe cómodamente en una página.",
        },
      ],
    },
  },
};
