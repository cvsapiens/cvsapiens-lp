import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/rio-new-york-work-hours.jpg",
  width: 1280,
  height: 720,
};

export const latamEnglishRemoteArticle: BlogArticleRecord = {
  id: "latam-brazil-resume-english-international",
  category: "international",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: ["compact", "classic", "modern", "executive"],
  relatedExampleIds: [
    "softwareEngineer",
    "customerSuccess",
    "salesRepresentative",
  ],
  relatedArticleIds: [
    "software-engineer-resume-guide",
    "tailor-resume-to-job-description",
  ],
  primaryExampleId: "softwareEngineer",
  locales: {
    en: {
      slug: "brazil-latam-resume-for-international-remote-jobs-english",
      title: "How to adapt a Brazilian or Latin American resume for international remote jobs",
      description:
        "Convert a Brazilian or LATAM CV into an international English resume: what personal data to cut, how to map degrees, titles, CLT/PJ roles, and time zones.",
      excerpt:
        "Translating a local CV word for word often leaves behind personal IDs, unfamiliar contract terms and unclear degree names. Here is how to adapt a Brazilian or LATAM resume for global remote hiring.",
      readingTimeMinutes: 8,
      keywords: [
        "latin america resume for us remote jobs",
        "brazilian resume in english",
        "international remote resume format",
        "how to list timezone on resume",
      ],
      keyTakeaways: [
        "Cut photos, dates of birth, marital status, street addresses and national ID numbers immediately for US, UK and global remote roles.",
        "Translate seniority and degrees honestly—keep Tecnólogo accurate instead of inflating it into a 4-year B.S., and omit local CLT/PJ tax labels.",
        "Show practical remote readiness with your city, country, UTC time-zone overlap and clear English working proficiency.",
      ],
      sections: [
        {
          id: "resume-vs-cv-abroad",
          heading: "Resume vs. CV: what changes when you apply abroad",
          blocks: [
            {
              type: "paragraph",
              text: "In Brazil and across Latin America, “currículo” or “CV” is the universal name for any job application document. In North America and many international remote companies, a “resume” is a focused one- to two-page summary tailored to a specific role, while “CV” usually refers to a multi-page academic record of publications, grants and teaching.",
            },
            {
              type: "paragraph",
              text: "When adapting your background for remote English roles at US, Canadian or European companies, the biggest shift is not just language—it is structure. International hiring teams expect concise, reverse-chronological work history centered on measurable outcomes rather than long lists of daily duties or personal details.",
            },
          ],
        },
        {
          id: "personal-data-to-remove",
          heading: "Personal data to remove immediately",
          blocks: [
            {
              type: "paragraph",
              text: "Leaving personal fields that are common on local CVs can create friction with international recruiting teams. In the United States, EEOC employment standards strongly discourage photos, birth dates and marital status so hiring managers avoid discrimination exposure. Similar legal protections apply closer to home: Brazil’s Lei 9.029/95, CLT art. 373-A and LGPD art. 6 (III) discourage collecting unnecessary personal data, and Spain’s Ley 15/2022 bars asking candidates about health.",
            },
            {
              type: "checklist",
              title: "Remove these fields before sending an international English resume",
              items: [
                {
                  label: "Photo or headshot",
                  detail: "Omit portraits for US, UK, Canadian and global remote tech or business applications.",
                },
                {
                  label: "National IDs (CPF, RG, DNI, CURP, RUT, Cédula)",
                  detail: "Never put tax or identity numbers on a resume; payroll or contractor onboarding collects them only after an offer.",
                },
                {
                  label: "Date of birth, age and marital status",
                  detail: "Drop age, birthday, dependents and “solteiro/casado” or “soltero/casado” lines completely.",
                },
                {
                  label: "Full street address",
                  detail: "Replace street and apartment details with “City, Country” plus your time zone (for example, “São Paulo, Brazil (UTC-3)” or “Bogotá, Colombia (UTC-5)”).",
                },
              ],
            },
          ],
        },
        {
          id: "mapping-titles-degrees-contracts",
          heading: "Mapping local titles, seniority, degrees and contracts accurately",
          blocks: [
            {
              type: "paragraph",
              text: "Direct dictionary translations often confuse recruiters outside your home country. Terms like “Pleno”, “CLT”, “PJ” or “Tecnólogo” carry clear meaning locally but have no automatic equivalent in US or European job markets.",
            },
            {
              type: "table",
              caption: "Accurate mapping of Brazilian and LATAM terms to international English resumes",
              headers: [
                "Local term (BR / LATAM)",
                "Recommended English phrasing",
                "Why it stays accurate",
              ],
              rows: [
                [
                  "Estagiário / Becario / Pasante",
                  "Intern (e.g. Software Engineering Intern)",
                  "Universally understood in global hiring and ATS title matching.",
                ],
                [
                  "Júnior / Pleno / Sênior",
                  "Junior / Mid-level (or omit “Mid-level”) / Senior",
                  "Most English job titles omit “Mid-level” and simply use “Software Engineer” or “Account Manager”; avoid “Full” as a translation of “Pleno”.",
                ],
                [
                  "CLT / PJ / Monotributo / Honorarios",
                  "Omit tax regime; use “Contractor” only for independent client engagements",
                  "Tax and payroll frameworks are local. If you worked full-time on one team under a PJ contract, list your actual title and employer; use “Independent Contractor” when running multi-client consulting.",
                ],
                [
                  "Bacharelado / Licenciatura / Ingeniería (4–5 yrs)",
                  "Bachelor of Science (B.S.) or Bachelor of Arts (B.A.)",
                  "Matches standard international undergraduate degrees cleanly.",
                ],
                [
                  "Tecnólogo (2–3 yrs, Brazil) / Técnico Superior",
                  "Associate Degree / Higher Diploma in [Field] (2.5-year Technologist degree)",
                  "Honest representation that passes background verification without misrepresenting program length.",
                ],
                [
                  "Pós-graduação Lato Sensu / Especialización",
                  "Postgraduate Certificate in [Field]",
                  "Distinguishes coursework specializations from a thesis-based Master’s (M.S. / M.A.).",
                ],
              ],
            },
            {
              type: "beforeAfter",
              context: "Header and experience entry adapted from a local Brazilian CV to an international English resume",
              before:
                "Lucas Almeida | Brasileiro, 29 anos, Casado | CPF: 123.456.789-00\nRua Augusta 1420, Apto 52, São Paulo - SP\nDesenvolvedor Full Pleno (PJ) — NuvemPay (03/2022 – atual)",
              after:
                "Lucas Almeida — Software Engineer\nSão Paulo, Brazil (UTC-3 · 4+ hrs overlap with US Eastern) | lucas@example.com | linkedin.com/in/lucasalmeida | github.com/lucasalmeida\nSoftware Engineer — NuvemPay | Mar 2022 – Present",
              why: "Cuts sensitive personal data, replaces the literal mistranslation “Full Pleno (PJ)” with a recognized English title, keeps dates on one line and immediately confirms US time-zone overlap.",
            },
          ],
        },
        {
          id: "showing-remote-readiness",
          heading: "Showing remote readiness without buzzwords",
          blocks: [
            {
              type: "paragraph",
              text: "Phrases like “strong communicator” or “self-starter” tell remote hiring managers very little. Concrete operational signals build much more confidence in two lines:",
            },
            {
              type: "list",
              items: [
                {
                  label: "State your UTC offset and working overlap.",
                  text: "Recruiters in North America or Europe immediately ask whether you can join core meetings. Adding “(UTC-3)” or “(UTC-5)” beside your city answers that question before the first email.",
                },
                {
                  label: "Show async collaboration in real bullets.",
                  text: "Mention written specs, RFCs, pull-request reviews, Jira/Linear workflows or cross-time-zone handoffs inside your experience bullets rather than listing “remote work” as a generic skill.",
                },
                {
                  label: "State your English proficiency plainly.",
                  text: "Use clear labels such as “English — Full professional proficiency (C1)” or “English — Fluent” alongside your native Portuguese or Spanish. Avoid vague ratings like “Advanced/Intermediate” or decorative star bars that ATS parsers ignore.",
                },
              ],
            },
            {
              type: "illustration",
              ...illustration,
              alt: "A clock marks shared working hours between Rio de Janeiro and New York.",
              caption:
                "Next to your city and UTC offset, give the hours you can meet in the team’s time zone. For example, “Available weekdays from noon to 3 pm US Eastern.”",
            },
          ],
        },
        {
          id: "standard-english-headings-and-dates",
          heading: "Standard English headings and date formats ATS parsers expect",
          blocks: [
            {
              type: "paragraph",
              text: "Hiring software relies on familiar section headings to separate work history from education and skills. Keep headings standard and dates formatted consistently on a single line:",
            },
            {
              type: "table",
              caption: "Standard section headings and date formats across EN, PT-BR and ES",
              headers: ["English (International)", "Portuguese (BR)", "Spanish"],
              rows: [
                ["Summary", "Resumo", "Perfil Profesional"],
                ["Work Experience", "Experiência Profissional", "Experiencia Laboral"],
                ["Education", "Formação Acadêmica", "Formación Académica"],
                ["Skills", "Habilidades", "Habilidades"],
                ["Languages", "Idiomas", "Idiomas"],
                ["Certifications", "Cursos e Certificações", "Certificaciones"],
                ["Mar 2022 – Present", "mar/2022 – atual", "mar. 2022 – actualidad"],
              ],
            },
            {
              type: "paragraph",
              text: "Also avoid abbreviated seniority titles like “Sr.” or “Mgr.” in role headings when you have room for “Senior” or “Manager”—Greenhouse’s own documentation recommends spelling titles out cleanly so keyword search matches reliably.",
            },
          ],
        },
        {
          id: "setting-up-english-document-in-cv-sapiens",
          heading: "Setting up an English document in CV Sapiens",
          blocks: [
            {
              type: "paragraph",
              text: "Inside CV Sapiens, your interface language and your document language are independent. You can navigate the editor in Portuguese or Spanish while setting the resume’s document language to English so every section heading, date label and cover-letter default formats cleanly for international recruiters.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Honest note on document language vs. prose translation",
              text: "Setting the document language to English updates headings, date formats and letter defaults—it does not auto-translate your experience bullets. Write and review your English bullets yourself so every metric, product name and role title reads naturally in your own voice, then check them against the English job description with CV Sapiens’s free Job Match tool.",
            },
            {
              type: "paragraph",
              text: "Our single-column templates such as Compact, Classic, Modern and Executive export to clean, CI-tested PDF and TXT for free with no card required, and our personal-data checks warn you automatically if sensitive IDs, birth dates or marital status slip into your draft.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Should I mention my Brazilian or Latin American city on a US remote resume?",
          answer:
            "Yes. Listing “City, Country” together with your UTC offset is transparent and helpful for companies hiring across the Americas or globally. Never list a fake US address if you do not live or hold work authorization there.",
        },
        {
          question: "How should I explain a PJ contract on an English resume?",
          answer:
            "Do not write “PJ” or “CLT”—foreign recruiters will not recognize those tax labels. If you were embedded full-time on one company’s team, list your job title and that company name normally. If you worked across multiple clients as a freelancer or agency owner, label the role “Independent Contractor” or “Consultant”.",
        },
        {
          question: "Should I translate Brazilian or Latin American university names into English?",
          answer:
            "Keep the official university name in its original language (for example, “Universidade de São Paulo” or “Universidad de Buenos Aires”) so background checks can verify it easily, and write the degree type and field of study in English.",
        },
        {
          question: "Does CV Sapiens automatically translate my Portuguese or Spanish resume into English?",
          answer:
            "No. Changing the document language to English switches standard section titles, date labels and cover-letter defaults to English, while leaving your experience prose under your direct control so nothing is mistranslated silently.",
        },
      ],
    },
    "pt-BR": {
      slug: "como-adaptar-curriculo-brasileiro-ingles-vaga-internacional",
      title: "Como adaptar um currículo brasileiro para vagas internacionais em inglês",
      description:
        "Veja o que remover do currículo brasileiro para vagas remotas no exterior, como traduzir CLT, PJ, graduação e senioridade e quais seções usar em inglês.",
      excerpt:
        "Traduzir o currículo brasileiro ao pé da letra costuma manter dados sensíveis, siglas locais como CLT/PJ e títulos que recrutadores fora do país não reconhecem. Veja como adaptar cada bloco com precisão.",
      readingTimeMinutes: 8,
      keywords: [
        "currículo em inglês vaga internacional",
        "como fazer currículo em inglês trabalho remoto",
        "traduzir currículo brasileiro para inglês",
        "como colocar clt e pj no currículo em inglês",
      ],
      keyTakeaways: [
        "Remova foto, CPF, RG, estado civil, data de nascimento e endereço completo antes de enviar candidaturas internacionais.",
        "Traduza senioridade e formação sem distorções — mantenha Tecnólogo fiel à duração real e omita rótulos tributários como CLT ou PJ.",
        "Mostre prontidão para trabalho remoto com cidade, país, fuso UTC e nível real de inglês em vez de adjetivos genéricos.",
      ],
      sections: [
        {
          id: "resume-vs-cv-no-exterior",
          heading: "Resume ou CV: o que muda ao se candidatar no exterior",
          blocks: [
            {
              type: "paragraph",
              text: "No Brasil, chamamos qualquer documento profissional de currículo. Nos Estados Unidos, no Canadá e em grande parte das empresas remotas globais, “resume” é o documento objetivo de uma a duas páginas adaptado à vaga, enquanto “CV” costuma indicar um currículo acadêmico extenso com publicações e pesquisa.",
            },
            {
              type: "paragraph",
              text: "Ao adaptar sua trajetória para vagas remotas em inglês, a mudança principal não é apenas o idioma: é a objetividade. Recrutadores internacionais esperam ordem cronológica reversa, tópicos curtos focados em entregas mensuráveis e ausência de dados pessoais desnecessários.",
            },
          ],
        },
        {
          id: "dados-pessoais-para-remover",
          heading: "Dados pessoais que você deve remover imediatamente",
          blocks: [
            {
              type: "paragraph",
              text: "Informações ainda vistas em currículos antigos no Brasil geram desconforto em processos internacionais. Nos Estados Unidos, normas antidiscriminação da EEOC desaconselham foto, data de nascimento e estado civil. No próprio Brasil, a Lei 9.029/95, o art. 373-A da CLT e o princípio da necessidade da LGPD (art. 6º, III) já apontam para coletar o mínimo de dados pessoais — e na Espanha a Ley 15/2022 proíbe perguntas sobre saúde.",
            },
            {
              type: "checklist",
              title: "Retire estes itens do seu currículo em inglês",
              items: [
                {
                  label: "Foto",
                  detail: "Deixe de fora em vagas para Estados Unidos, Reino Unido, Canadá e empresas remotas internacionais.",
                },
                {
                  label: "Documentos pessoais (CPF, RG, CNH)",
                  detail: "Nunca inclua números de documento no currículo; eles só entram na etapa contratual após aprovação.",
                },
                {
                  label: "Data de nascimento, idade e estado civil",
                  detail: "Elimine idade, data de nascimento, filhos e termos como “solteiro” ou “casado”.",
                },
                {
                  label: "Endereço residencial completo",
                  detail: "Substitua rua, número e CEP por “Cidade, Brasil” acompanhado do fuso horário (por exemplo, “São Paulo, Brazil (UTC-3)”).",
                },
              ],
            },
          ],
        },
        {
          id: "como-traduzir-cargos-formacao-e-clt-pj",
          heading: "Como traduzir senioridade, formação, CLT e PJ sem perder precisão",
          blocks: [
            {
              type: "paragraph",
              text: "Traduções literais costumam gerar confusão. Palavras como “Pleno”, “CLT”, “PJ” e “Tecnólogo” fazem sentido imediato no Brasil, mas não têm tradução direta palavra por palavra no mercado internacional.",
            },
            {
              type: "table",
              caption: "Equivalências corretas de termos brasileiros para currículos em inglês",
              headers: [
                "Termo no Brasil",
                "Como escrever em inglês",
                "Motivo da escolha",
              ],
              rows: [
                [
                  "Estagiário",
                  "Intern (ex.: Software Engineering Intern)",
                  "Termo padrão reconhecido globalmente por recrutadores e ATS.",
                ],
                [
                  "Júnior / Pleno / Sênior",
                  "Junior / Mid-level (ou apenas o cargo) / Senior",
                  "Evite traduzir “Pleno” como “Full”. Em inglês, cargos plenos costumam aparecer apenas como “Software Engineer” ou “Data Analyst”.",
                ],
                [
                  "CLT / PJ",
                  "Omitir o regime tributário; usar “Contractor” apenas em atuação independente",
                  "CLT e PJ são modelos fiscais brasileiros. Se você trabalhou dedicado a um time como PJ, liste o cargo e a empresa normalmente; use “Independent Contractor” para consultorias com vários clientes.",
                ],
                [
                  "Bacharelado / Licenciatura (4–5 anos)",
                  "Bachelor of Science (B.S.) ou Bachelor of Arts (B.A.)",
                  "Equivalência direta com a graduação internacional de 4 anos.",
                ],
                [
                  "Tecnólogo (2–3 anos)",
                  "Associate Degree / Higher Diploma in [Área] (Technologist degree)",
                  "Mantém fidelidade à duração do curso em verificações de histórico sem inflar para bacharelado.",
                ],
                [
                  "Pós-graduação Lato Sensu / MBA",
                  "Postgraduate Certificate in [Área] ou MBA",
                  "Diferencia especializações de mestrados stricto sensu (M.S. / M.A.).",
                ],
              ],
            },
            {
              type: "beforeAfter",
              context: "Cabeçalho e cargo adaptados do formato brasileiro tradicional para uma vaga remota em inglês",
              before:
                "Lucas Almeida | Brasileiro, 29 anos, Casado | CPF: 123.456.789-00\nRua Augusta 1420, Apto 52, São Paulo - SP\nDesenvolvedor Full Pleno (PJ) — NuvemPay (03/2022 – atual)",
              after:
                "Lucas Almeida — Software Engineer\nSão Paulo, Brazil (UTC-3 · 4+ hrs overlap with US Eastern) | lucas@example.com | linkedin.com/in/lucasalmeida | github.com/lucasalmeida\nSoftware Engineer — NuvemPay | Mar 2022 – Present",
              why: "Remove dados sensíveis, elimina a tradução literal “Full Pleno (PJ)”, mantém as datas em uma linha e deixa claro o fuso horário compatível com times dos EUA.",
            },
          ],
        },
        {
          id: "mostrando-prontidao-para-trabalho-remoto",
          heading: "Como demonstrar prontidão para trabalho remoto sem clichês",
          blocks: [
            {
              type: "paragraph",
              text: "Expressões genéricas como “proativo” ou “boa comunicação” quase não ajudam quem contrata à distância. Três sinais práticos comunicam muito mais em pouco espaço:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Informe seu fuso UTC e sobreposição de horário.",
                  text: "Times nos EUA e na Europa verificam logo se há sobreposição para reuniões centrais. Escrever “(UTC-3)” ao lado da cidade resolve essa dúvida de imediato.",
                },
                {
                  label: "Mostre rotina assíncrona nos tópicos de experiência.",
                  text: "Cite documentação técnica, revisões de código, gestão de tarefas em Linear ou Jira e handoffs entre fusos em vez de listar “trabalho remoto” como habilidade isolada.",
                },
                {
                  label: "Informe o nível de inglês de forma direta.",
                  text: "Prefira rótulos objetivos como “English — Full professional proficiency (C1)” ou “English — Fluent” ao lado de “Portuguese — Native”. Evite barras gráficas ou estrelas que sistemas ATS não interpretam.",
                },
              ],
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Um relógio destaca o horário de trabalho em comum entre o Rio de Janeiro e Nova York.",
              caption:
                "Ao lado da cidade e do fuso UTC, informe sua disponibilidade no horário da equipe. Por exemplo, “De segunda a sexta, das 12h às 15h no horário do leste dos EUA”.",
            },
          ],
        },
        {
          id: "titulos-de-secao-e-datas-em-ingles",
          heading: "Títulos de seção e formatos de data esperados em inglês",
          blocks: [
            {
              type: "paragraph",
              text: "Sistemas ATS reconhecem blocos pelos títulos padronizados. Use cabeçalhos diretos e mantenha as datas consistentes em uma única linha:",
            },
            {
              type: "table",
              caption: "Correspondência de títulos padrão de seção entre português e inglês",
              headers: ["Português (BR)", "Inglês (internacional)", "Espanhol"],
              rows: [
                ["Resumo", "Summary", "Perfil Profesional"],
                ["Experiência Profissional", "Work Experience", "Experiencia Laboral"],
                ["Formação Acadêmica", "Education", "Formación Académica"],
                ["Habilidades", "Skills", "Habilidades"],
                ["Idiomas", "Languages", "Idiomas"],
                ["Cursos e Certificações", "Certifications", "Certificaciones"],
                ["mar/2022 – atual", "Mar 2022 – Present", "mar. 2022 – actualidad"],
              ],
            },
            {
              type: "paragraph",
              text: "Evite abreviar “Senior” como “Sr.” ou “Manager” como “Mgr.” nos títulos dos cargos: a documentação do Greenhouse recomenda escrever os títulos por extenso para melhorar a busca interna.",
            },
          ],
        },
        {
          id: "configurando-documento-em-ingles-no-cv-sapiens",
          heading: "Configurando um currículo em inglês no CV Sapiens",
          blocks: [
            {
              type: "paragraph",
              text: "No CV Sapiens, o idioma da interface e o idioma do documento são independentes. Você pode usar todo o editor em português enquanto define o idioma do documento como inglês para padronizar automaticamente títulos de seção, datas e estrutura da carta de apresentação.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Nota transparente sobre idioma do documento e tradução",
              text: "Trocar o idioma do documento para inglês ajusta cabeçalhos, datas e padrões de carta — o editor não traduz automaticamente o texto das suas experiências. Escreva e revise seus tópicos em inglês para preservar termos técnicos e métricas com precisão, e confira a aderência à vaga usando nosso verificador gratuito de compatibilidade.",
            },
            {
              type: "paragraph",
              text: "Modelos de coluna única como Compact, Classic, Modern e Executive permitem baixar PDF e TXT gratuitamente nos 22 modelos, sem cartão, e o verificador alerta se dados pessoais como CPF, estado civil ou data de nascimento acabarem ficando no rascunho.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Devo colocar minha cidade no Brasil em um currículo para vaga remota nos EUA?",
          answer:
            "Sim. Informar “Cidade, Brazil” junto com o fuso horário (como UTC-3) passa transparência para empresas que contratam na América Latina ou de forma global. Nunca informe um endereço nos EUA se você não reside lá.",
        },
        {
          question: "Como colocar contrato PJ no currículo em inglês?",
          answer:
            "Não escreva “PJ” nem “CLT”, pois recrutadores fora do Brasil não conhecem essas siglas fiscais. Se você atuou em tempo integral integrado a uma empresa, liste o cargo e a empresa normalmente; use “Independent Contractor” ou “Consultant” quando prestou serviços para vários clientes.",
        },
        {
          question: "Preciso traduzir o nome da minha faculdade brasileira para inglês?",
          answer:
            "Mantenha o nome oficial da instituição em português (por exemplo, “Universidade de São Paulo” ou “Universidade Federal de Minas Gerais”) para facilitar validações de histórico, e escreva o grau e o curso em inglês.",
        },
        {
          question: "O CV Sapiens traduz automaticamente meu currículo do português para o inglês?",
          answer:
            "Não. A opção de idioma do documento ajusta os títulos padrão das seções, os formatos de data e os padrões da carta de apresentação, mantendo você no controle da redação em inglês dos seus resultados.",
        },
      ],
    },
    es: {
      slug: "como-adaptar-curriculum-latinoamerica-ingles-trabajo-remoto",
      title: "Cómo adaptar un currículum de Latinoamérica al inglés para trabajo remoto internacional",
      description:
        "Aprende qué datos personales quitar de tu currículum para ofertas remotas en inglés, cómo adaptar títulos, experiencia y zona horaria y qué formato elegir.",
      excerpt:
        "Traducir literalmente un currículum local suele dejar datos personales innecesarios, términos contractuales locales y titulaciones poco claras. Así se adapta al formato remoto internacional.",
      readingTimeMinutes: 8,
      keywords: [
        "currículum en inglés trabajo remoto internacional",
        "cómo hacer currículum para estados unidos desde latinoamérica",
        "diferencia cv y resume en inglés",
        "zona horaria en currículum remoto",
      ],
      keyTakeaways: [
        "Elimina foto, fecha de nacimiento, estado civil, dirección exacta y documentos de identidad antes de enviar candidaturas en inglés.",
        "Adapta puestos, niveles de experiencia y titulaciones con rigor sin inflar estudios ni trasladar etiquetas fiscales locales.",
        "Muestra disponibilidad remota real indicando ciudad, país, zona horaria UTC y nivel claro de inglés profesional.",
      ],
      sections: [
        {
          id: "resume-vs-cv-internacional",
          heading: "Resume frente a CV: qué cambia al enviar candidaturas al extranjero",
          blocks: [
            {
              type: "paragraph",
              text: "En español usamos “currículum” o “CV” para cualquier candidatura. En Estados Unidos, Canadá y muchas empresas remotas internacionales, “resume” designa un documento conciso de una o dos páginas adaptado a cada oferta, mientras que “CV” suele reservarse para perfiles académicos extensos.",
            },
            {
              type: "paragraph",
              text: "Adaptar tu experiencia al mercado remoto internacional implica algo más que cambiar de idioma: exige orden cronológico inverso, logros concretos en lugar de listas largas de tareas diarias y un encabezado limpio sin datos personales sensibles.",
            },
          ],
        },
        {
          id: "datos-personales-que-conviene-quitar",
          heading: "Datos personales que conviene quitar de inmediato",
          blocks: [
            {
              type: "paragraph",
              text: "Incluir datos habituales en currículums locales puede frenar tu candidatura en procesos internacionales. En Estados Unidos, las normas de la EEOC desaconsejan foto, edad y estado civil para evitar sesgos en selección. En España, la Ley 15/2022 prohíbe solicitar información de salud, y en Brasil normas como la LGPD (art. 6, III) y la Lei 9.029/95 también respaldan minimizar los datos personales.",
            },
            {
              type: "checklist",
              title: "Elimina estos campos de tu currículum en inglés",
              items: [
                {
                  label: "Fotografía",
                  detail: "Omite la foto en candidaturas para Estados Unidos, Reino Unido, Canadá y equipos remotos internacionales.",
                },
                {
                  label: "Documentos de identidad (DNI, CURP, RUT, Cédula, NIE)",
                  detail: "No incluyas números fiscales ni de identidad en el currículum; solo se aportan en la fase contractual tras una oferta.",
                },
                {
                  label: "Fecha de nacimiento, edad y estado civil",
                  detail: "Quita edad, fecha de nacimiento y estado civil por completo.",
                },
                {
                  label: "Dirección postal completa",
                  detail: "Sustituye calle y número por “Ciudad, País” más tu zona horaria (por ejemplo, “Bogotá, Colombia (UTC-5)” o “Ciudad de México, Mexico (UTC-6)”).",
                },
              ],
            },
          ],
        },
        {
          id: "equivalencia-de-titulos-puestos-y-contratos",
          heading: "Cómo adaptar puestos, niveles, titulaciones y modalidades de contrato",
          blocks: [
            {
              type: "paragraph",
              text: "Traducir palabra por palabra suele restar claridad. Términos como “Semi Senior”, “Monotributo”, “Honorarios” o “Técnico Superior” se entienden a nivel local, pero necesitan un equivalente natural para equipos de selección extranjeros.",
            },
            {
              type: "table",
              caption: "Equivalencias fieles del español al inglés para currículums remotos",
              headers: [
                "Término local (LATAM / España)",
                "Redacción recomendada en inglés",
                "Por qué resulta clara",
              ],
              rows: [
                [
                  "Pasante / Becario / Practicante",
                  "Intern (ej.: Software Engineering Intern)",
                  "Estándar internacional reconocido tanto por reclutadores como por ATS.",
                ],
                [
                  "Junior / Semi Senior / Senior",
                  "Junior / Mid-level (o solo el puesto) / Senior",
                  "En inglés rara vez se usa “Semi Senior”; suele escribirse el puesto directamente (“Software Engineer”) o “Mid-level”.",
                ],
                [
                  "Honorarios / Monotributo / Facturación independiente",
                  "Omitir régimen fiscal; usar “Contractor” solo en proyectos independientes",
                  "El régimen fiscal es local. Si trabajaste a tiempo completo integrado en una empresa, indica puesto y empresa; usa “Independent Contractor” si atendiste varios clientes.",
                ],
                [
                  "Licenciatura / Ingeniería / Grado (4–5 años)",
                  "Bachelor of Science (B.S.) o Bachelor of Arts (B.A.)",
                  "Correspondencia directa con estudios universitarios de grado.",
                ],
                [
                  "Tecnicatura / Técnico Superior (2–3 años)",
                  "Associate Degree / Higher Technical Diploma in [Área]",
                  "Refleja fielmente la duración del programa sin problemas en verificaciones de antecedentes.",
                ],
                [
                  "Diplomado / Especialización",
                  "Postgraduate Certificate in [Área]",
                  "Diferencia cursos de especialización de un máster completo (M.S. / M.A.).",
                ],
              ],
            },
            {
              type: "beforeAfter",
              context: "Encabezado y experiencia adaptados de un currículum local a una oferta remota en inglés",
              before:
                "Mateo Rojas | Colombiano, 29 años, Soltero | CC: 1.023.456.789\nCalle 72 #10-34, Apto 402, Bogotá\nDesarrollador Semi Senior (Honorarios) — NuvemPay (03/2022 – actualidad)",
              after:
                "Mateo Rojas — Software Engineer\nBogotá, Colombia (UTC-5 · US Eastern time zone) | mateo@example.com | linkedin.com/in/mateorojas | github.com/mateorojas\nSoftware Engineer — NuvemPay | Mar 2022 – Present",
              why: "Elimina datos sensibles, sustituye “Semi Senior (Honorarios)” por un puesto estándar, deja las fechas en una sola línea y muestra al instante la coincidencia horaria.",
            },
          ],
        },
        {
          id: "mostrar-preparacion-remota-sin-topicos",
          heading: "Cómo mostrar preparación para trabajo remoto sin tópicos",
          blocks: [
            {
              type: "paragraph",
              text: "Etiquetas genéricas como “proactivo” o “buena comunicación” aportan poco en selección remota. Tres señales concretas transmiten mucho más en dos líneas:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Indica tu zona UTC y coincidencia de horario.",
                  text: "Una de las primeras dudas en empresas de Estados Unidos o Europa es el solapamiento para reuniones clave. Añadir “(UTC-5)” o “(UTC-3)” junto a tu ciudad responde desde el primer segundo.",
                },
                {
                  label: "Demuestra trabajo asíncrono en los logros.",
                  text: "Menciona especificaciones escritas, revisiones de código, seguimiento en Linear o Jira y entregas coordinadas entre zonas horarias en lugar de listar “trabajo remoto” como habilidad suelta.",
                },
                {
                  label: "Expresa tu nivel de inglés con claridad.",
                  text: "Usa referencias directas como “English — Full professional proficiency (C1)” o “English — Fluent” junto a “Spanish — Native”. Evita barras de progreso o estrellas que los ATS no interpretan.",
                },
              ],
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Un reloj destaca las horas de trabajo que comparten Río de Janeiro y Nueva York.",
              caption:
                "Junto a tu ciudad y tu zona horaria UTC, indica tu disponibilidad en el horario del equipo. Por ejemplo, «De lunes a viernes, de 12 a 15 h, hora del este de EE. UU.»",
            },
          ],
        },
        {
          id: "encabezados-y-fechas-estandar-en-ingles",
          heading: "Encabezados estándar y formatos de fecha que esperan los ATS en inglés",
          blocks: [
            {
              type: "paragraph",
              text: "Los lectores de currículums identifican cada bloque mediante encabezados reconocibles. Mantén los títulos estándar y un formato de fecha uniforme en una sola línea:",
            },
            {
              type: "table",
              caption: "Correspondencia de encabezados y fechas entre español, inglés y portugués",
              headers: ["Español", "Inglés (internacional)", "Portugués (BR)"],
              rows: [
                ["Perfil Profesional", "Summary", "Resumo"],
                ["Experiencia Laboral", "Work Experience", "Experiência Profissional"],
                ["Formación Académica", "Education", "Formação Acadêmica"],
                ["Habilidades", "Skills", "Habilidades"],
                ["Idiomas", "Languages", "Idiomas"],
                ["Certificaciones", "Certifications", "Cursos e Certificações"],
                ["mar. 2022 – actualidad", "Mar 2022 – Present", "mar/2022 – atual"],
              ],
            },
            {
              type: "paragraph",
              text: "Conviene escribir completos términos como “Senior” o “Manager” en lugar de abreviarlos como “Sr.” o “Mgr.”, una recomendación documentada por Greenhouse para mejorar la búsqueda por palabras clave.",
            },
          ],
        },
        {
          id: "configurar-documento-en-ingles-en-cv-sapiens",
          heading: "Cómo configurar un documento en inglés en CV Sapiens",
          blocks: [
            {
              type: "paragraph",
              text: "En CV Sapiens, el idioma de la interfaz y el idioma del documento funcionan por separado. Puedes trabajar con los menús en español mientras configuras el idioma del documento en inglés para adaptar los títulos de sección, las fechas y las plantillas de carta de presentación.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Nota transparente sobre idioma del documento y traducción",
              text: "Configurar el idioma del documento en inglés actualiza encabezados, formatos de fecha y textos base de la carta; no traduce automáticamente el contenido de tu experiencia. Redacta y revisa tú mismo tus logros en inglés para conservar precisión técnica, y compáralos después con la oferta en nuestro comprobador gratuito de encaje.",
            },
            {
              type: "paragraph",
              text: "Plantillas de una columna como Compact, Classic, Modern y Executive se descargan gratis en PDF y TXT junto al resto de las 22 plantillas, sin tarjeta, y nuestras comprobaciones avisan si queda algún documento de identidad, estado civil o fecha de nacimiento en tu borrador.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Debo poner mi ciudad de Latinoamérica en un currículum para un puesto remoto en Estados Unidos?",
          answer:
            "Sí. Indicar “Ciudad, País” junto con tu zona UTC aporta transparencia desde el inicio para equipos que contratan en toda América o en remoto global. No pongas una dirección en Estados Unidos si no vives allí.",
        },
        {
          question: "¿Cómo incluyo experiencia facturada por honorarios o monotributo en inglés?",
          answer:
            "No incluyas el régimen fiscal local, ya que no tiene equivalencia directa fuera del país. Si trabajaste a jornada completa integrado en una empresa, indica tu puesto y el nombre de la empresa; usa “Independent Contractor” o “Consultant” si trabajabas para múltiples clientes.",
        },
        {
          question: "¿Conviene traducir el nombre de mi universidad al inglés?",
          answer:
            "Mantén el nombre oficial de la universidad en español (por ejemplo, “Universidad de Buenos Aires” o “Universidad Nacional Autónoma de México”) para facilitar verificaciones, y redacta el título y la especialidad en inglés.",
        },
        {
          question: "¿CV Sapiens traduce automáticamente mi currículum del español al inglés?",
          answer:
            "No. Cambiar el idioma del documento al inglés adapta los títulos de sección, los formatos de fecha y los ajustes de la carta, pero deja la redacción de tus logros bajo tu control directo.",
        },
      ],
    },
  },
};
