import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/nursing-credentials.jpg",
  width: 1280,
  height: 720,
};

export const registeredNurseArticle: BlogArticleRecord = {
  id: "registered-nurse-resume-guide",
  category: "profession-guides",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: ["classic", "timeline", "banner", "executive"],
  relatedExampleIds: ["nurse", "medicalAssistant"],
  relatedArticleIds: [
    "ats-pdf-parseability-canva",
    "tailor-resume-to-job-description",
  ],
  primaryExampleId: "nurse",
  locales: {
    en: {
      slug: "nurse-resume-guide-licenses-clinical-skills-examples",
      title: "Registered nurse resume guide: clinical skills, certifications and full example",
      description:
        "How to structure a nursing resume for hospital ATS portals: where to put RN licenses, BLS/ACLS acronyms, EHR systems, unit metrics and a clean one-page example.",
      excerpt:
        "Hospital hiring portals rely on strict credential checks and clear unit context. Here is how to format RN licenses, BLS/ACLS acronyms, EHR tools and shift scope so nothing gets missed.",
      readingTimeMinutes: 8,
      keywords: [
        "registered nurse resume example",
        "nurse resume ats",
        "how to list bls acls on nursing resume",
        "er nurse resume bullet points",
      ],
      keyTakeaways: [
        "Use a single-column layout for large hospital portals (Workday, Taleo, iCIMS, Gupy) so licenses, dates and units parse cleanly.",
        "Write key nursing certifications in both full and abbreviated forms at least once—such as Basic Life Support (BLS) and Advanced Cardiovascular Life Support (ACLS).",
        "Give every clinical role clear unit context: unit specialty, typical patient ratio per shift, triage protocols, safety outcomes and EHR platform.",
      ],
      sections: [
        {
          id: "how-hospital-ats-read-nursing-resumes",
          heading: "How hospital hiring systems read nursing resumes",
          blocks: [
            {
              type: "paragraph",
              text: "Large hospital networks and clinic groups rely heavily on enterprise recruiting systems—most commonly Workday, Taleo, iCIMS and, in Brazil, Gupy. Screening typically starts with mandatory credential verification (active nursing license, required certifications and shift availability) followed by keyword search across clinical specialty, unit type and EHR platform.",
            },
            {
              type: "paragraph",
              text: "Because hospital recruiters often review dozens of applicants per unit opening, a clean single-column layout such as Classic, Banner, Executive or Timeline (kept at 10–12 pt so date ranges stay on one line) makes credentials and unit history scannable immediately while minimizing parsing glitches.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "An arrow points from a nursing license to a highlighted line just below the applicant’s name.",
              caption:
                "Put your license where a recruiter can find it quickly. For example, “Registered Nurse (RN) · Oregon · Active” can go just below your name.",
            },
          ],
        },
        {
          id: "acronyms-licenses-and-certifications",
          heading: "Acronyms and certifications: spell them out once so parsers do not miss them",
          blocks: [
            {
              type: "paragraph",
              text: "Clinical job postings vary in how they search for mandatory credentials. One hospital recruiter filters for “ACLS”, while another searches “Advanced Cardiovascular Life Support”. Writing both the full name and the acronym once ensures exact matching without cluttering the document.",
            },
            {
              type: "table",
              caption: "Clear, ATS-safe formatting for common nursing credentials and degrees",
              headers: [
                "Credential / item",
                "Recommended format on resume",
                "Privacy and parsing note",
              ],
              rows: [
                [
                  "Nursing license",
                  "Registered Nurse (RN) — Oregon State Board of Nursing (Active)",
                  "Include state and active status; omit personal government ID numbers or home street address.",
                ],
                [
                  "Life support certifications",
                  "Basic Life Support (BLS) · Advanced Cardiovascular Life Support (ACLS) — AHA",
                  "Spell out once with the acronym in parentheses and include issuing body if required.",
                ],
                [
                  "Specialty credentials",
                  "Trauma Nursing Core Course (TNCC) · Pediatric Advanced Life Support (PALS)",
                  "List only active, verifiable certifications relevant to the unit.",
                ],
                [
                  "Nursing degree",
                  "Bachelor of Science in Nursing (BSN)",
                  "Include both full degree name and BSN/ADN acronym clearly under Education.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Keep professional registration visible, personal IDs off",
              text: "Put your active nursing license state (or COREN active status in Brazil / colegiación in Spain) near the top or inside a dedicated Licenses & Certifications section, while keeping personal tax IDs, date of birth and full residential street addresses off the file.",
            },
          ],
        },
        {
          id: "writing-clinical-experience-with-unit-context",
          heading: "Writing clinical experience with unit context instead of generic duties",
          blocks: [
            {
              type: "paragraph",
              text: "Every nurse takes vital signs and administers medication. Repeating baseline job descriptions makes a six-year med-surg or ER nurse look identical to a new graduate. Give every role concrete unit context that nurse managers actually evaluate:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Unit type and shift load:",
                  text: "Specify Medical-Surgical, Emergency Department, ICU or Outpatient Clinic along with typical patient ratio (for example, “4–5 acute patients per 12-hour shift” or “30+ daily outpatient triage visits”).",
                },
                {
                  label: "Clinical protocols and procedures:",
                  text: "Name real workflows such as IV therapy, post-operative monitoring, Emergency Severity Index (ESI) or Manchester triage, wound care and discharge teaching.",
                },
                {
                  label: "EHR systems:",
                  text: "State the exact electronic health record software you chart in (Epic, Cerner, Meditech, Athenahealth) inside your experience bullets and skills.",
                },
                {
                  label: "Safety, quality and preceptorship:",
                  text: "Highlight barcode medication audits, fall-prevention checks, preventive screening follow-ups or the number of newly licensed nurses you precepted.",
                },
              ],
            },
          ],
        },
        {
          id: "before-and-after-clinical-bullets",
          heading: "Before and after clinical bullet rewrites",
          blocks: [
            {
              type: "beforeAfter",
              context: "Acute care / Medical-Surgical unit — adding patient load, safety outcome and EHR charting",
              before:
                "Cared for patients on the floor, gave medications on time, documented in the system and helped train new nurses.",
              after:
                "Managed care plans, IV therapy and post-operative monitoring for 4–5 acute patients per 12-hour shift; reduced medication charting errors by 24% after co-leading a barcode verification audit and precepted six newly licensed nurses on Epic EHR documentation.",
              why: "Clarifies acuity and shift load, ties medication safety to a concrete audit outcome and names Epic EHR explicitly for recruiter search.",
            },
            {
              type: "beforeAfter",
              context: "Outpatient / Triage setting — replacing passive tasks with clinical triage scope",
              before:
                "Answered phone calls from patients, assisted doctors with clinic visits and handled lab results.",
              after:
                "Triaged 30+ daily patient calls and in-person visits, prioritizing urgent symptoms with physicians and coordinating specialist referrals and lab follow-ups that raised preventive screening rates by 15%.",
              why: "Shows clinical judgment (urgent triage escalation), daily volume and measurable continuity-of-care follow-through.",
            },
          ],
        },
        {
          id: "registered-nurse-resume-walkthrough",
          heading: "Complete registered nurse resume walkthrough",
          blocks: [
            {
              type: "paragraph",
              text: "Below is a structured walkthrough based on our Registered Nurse example in the Classic single-column layout. Notice how specialty unit context, Epic charting, safety metrics and BLS/ACLS credentials are all readable in a single linear pass:",
            },
            {
              type: "walkthrough",
              title: "Registered nurse — Classic single-column layout",
              candidateName: "Grace Holloway",
              roleLine: "Registered Nurse (RN, BSN)",
              locationLine: "Portland, OR | linkedin.com/in/graceholloway-rn",
              templateId: "classic",
              summary:
                "Compassionate registered nurse with six years of acute medical-surgical and outpatient care experience. Skilled in patient assessment, medication safety, Epic EHR charting, and family education.",
              experienceHeading: "Clinical Experience",
              experienceRole: "Registered Nurse — Medical-Surgical Unit",
              experienceOrg: "Willamette Valley Medical Center — Portland, OR",
              experienceDates: "Jun 2021 – Present",
              bullets: [
                "Managed care plans, IV therapy, and post-operative monitoring for 4–5 acute patients per 12-hour shift.",
                "Reduced medication charting errors by 24% after co-leading a barcode verification audit on the unit.",
                "Precepted six newly licensed nurses on clinical triage, discharge teaching, and Epic documentation.",
              ],
              skillsHeading: "Clinical Skills & Certifications",
              skills: [
                "Patient Assessment & Triage",
                "Medication Administration",
                "Epic EHR Documentation",
                "IV Therapy & Wound Care",
                "Patient & Family Education",
                "BLS & ACLS Certified",
              ],
              note: "Classic keeps every heading, date range and clinical skill in strict single-column order across all six CI parseability checks.",
              exampleId: "nurse",
            },
          ],
        },
        {
          id: "tailoring-one-base-nursing-resume",
          heading: "Tailoring one base nursing resume for ER, Med-Surg, ICU or clinic roles",
          blocks: [
            {
              type: "paragraph",
              text: "Keep one base nursing resume holding your complete clinical history, active licenses, EHR platforms and preceptorship experience. When applying to an Emergency Department opening versus an Outpatient Clinic role, create a tailored copy that moves your triage and rapid-assessment bullets to the top—without ever adding certifications or unit specialties you have not held.",
            },
            {
              type: "paragraph",
              text: "Run that tailored copy through CV Sapiens’s free Job Match checker against the hospital’s job description to verify every required certification, EHR system and clinical term appears cleanly, then export a CI-tested PDF or TXT free from any of our 22 templates.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Should I put my RN license number on my resume?",
          answer:
            "State your license type, issuing state and active status (“Registered Nurse (RN) — Oregon, Active”). Many hospitals collect the exact license number in the application portal rather than requiring it on a public PDF; include the number only if the hospital posting specifically asks for it.",
        },
        {
          question: "Where should BLS and ACLS appear on a nursing resume?",
          answer:
            "Place active certifications in a dedicated Licenses & Certifications section near the top of page 1 (or right beneath Education for new graduates), spelling out the full name alongside the acronym at least once.",
        },
        {
          question: "How long should a registered nurse resume be?",
          answer:
            "One page is ideal for new graduates and nurses with up to roughly six to eight years of experience. Experienced nurses with multiple specialty units, travel assignments or charge-nurse leadership can use two clean single-column pages.",
        },
        {
          question: "Can I use Timeline or Banner templates for hospital applications?",
          answer:
            "Yes. Both are single-column templates that pass all six CI parseability checks. When using Timeline, keep body text between 10 pt and 12 pt so job date ranges stay cleanly on a single line.",
        },
      ],
    },
    "pt-BR": {
      slug: "curriculo-enfermeiro-enfermagem-exemplos-dicas",
      title: "Currículo para enfermeiro: como organizar COREN, cursos, protocolos e exemplo",
      description:
        "Veja como montar um currículo de enfermagem claro para hospitais e sistemas ATS: onde incluir BLS/ACLS, Protocolo de Manchester, prontuário eletrônico e exemplo.",
      excerpt:
        "Hospitais e redes de saúde usam triagem rigorosa de registro profissional, cursos obrigatórios e setor de atuação. Veja como estruturar seu currículo de enfermagem com exemplo completo.",
      readingTimeMinutes: 8,
      keywords: [
        "currículo enfermeiro",
        "exemplo currículo enfermagem",
        "como colocar coren no currículo",
        "currículo enfermeiro pronto-socorro",
      ],
      keyTakeaways: [
        "Prefira coluna única em portais hospitalares (Gupy, Workday, iCIMS) para preservar datas, registros profissionais e setores sem quebra.",
        "Escreva certificações clínicas por extenso e com a sigla ao menos uma vez — como Suporte Básico de Vida (BLS) e ACLS.",
        "Contextualize cada experiência com setor, volume assistencial, protocolos de triagem (como Protocolo de Manchester) e prontuário eletrônico.",
      ],
      sections: [
        {
          id: "como-sistemas-de-hospitais-leem-curriculos",
          heading: "Como hospitais e sistemas ATS leem currículos de enfermagem",
          blocks: [
            {
              type: "paragraph",
              text: "Grandes redes hospitalares, operadoras de saúde e clínicas utilizam plataformas como Gupy, Workday, Taleo e iCIMS. A triagem quase sempre começa por critérios eliminatórios objetivos — COREN ativo, disponibilidade de plantão e especialidade assistencial — seguidos pela busca de palavras-chave por unidade (Pronto-Socorro, UTI, Clínica Médica, Ambulatório), protocolos e prontuário eletrônico.",
            },
            {
              type: "paragraph",
              text: "Por isso, modelos de coluna única como Classic, Banner, Executive ou Timeline (mantido entre 10 pt e 12 pt para que datas fiquem em uma única linha) evitam falhas no preenchimento automático do perfil e destacam seus registros logo no topo.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Uma seta liga a carteira profissional de enfermagem a uma linha destacada logo abaixo do nome no currículo.",
              caption:
                "Facilite a conferência do registro. Se você tem registro ativo em São Paulo, por exemplo, escreva “Enfermeira · COREN-SP ativo” logo abaixo do nome.",
            },
          ],
        },
        {
          id: "coren-siglas-e-certificacoes",
          heading: "COREN, siglas e certificações: escreva por extenso para não falhar na busca",
          blocks: [
            {
              type: "paragraph",
              text: "Cada hospital busca certificações de um jeito diferente: uma vaga filtra por “ACLS”, enquanto outra pesquisa “Suporte Avançado de Vida Cardiovascular”. Escrever o nome completo junto à sigla ao menos uma vez garante correspondência limpa sem poluir o texto.",
            },
            {
              type: "table",
              caption: "Como formatar registros e cursos de enfermagem de forma clara para ATS",
              headers: [
                "Item clínico",
                "Formato recomendado no currículo",
                "Observação de privacidade e leitura",
              ],
              rows: [
                [
                  "Registro profissional",
                  "COREN-SP Ativo (Enfermeiro)",
                  "Informe estado e situação ativa perto do topo ou em Certificações; deixe CPF, RG e endereço completo fora do arquivo.",
                ],
                [
                  "Suporte à vida",
                  "Suporte Básico de Vida (BLS) · Suporte Avançado de Vida Cardiovascular (ACLS)",
                  "Combinar o nome por extenso e a sigla atende buscas em português e inglês.",
                ],
                [
                  "Triagem e urgência",
                  "Protocolo de Manchester · Classificação de Risco · PALS",
                  "Inclua apenas cursos e protocolos realmente concluídos e aplicáveis ao setor.",
                ],
                [
                  "Formação acadêmica",
                  "Bacharelado em Enfermagem · Pós-graduação em Urgência e Emergência",
                  "Coloque instituição, curso e período em uma linha contínua.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Registro profissional visível, documentos pessoais fora",
              text: "Inclua seu registro no COREN (estado e status ativo), mas deixe CPF, RG, estado civil e data de nascimento fora do currículo — prática alinhada à LGPD (art. 6º, III), à Lei 9.029/95 e ao art. 373-A da CLT.",
            },
          ],
        },
        {
          id: "experiencia-clinica-com-contexto-de-unidade",
          heading: "Descreva a experiência clínica com contexto da unidade, não tarefas genéricas",
          blocks: [
            {
              type: "paragraph",
              text: "Todo profissional de enfermagem afere sinais vitais e administra medicações. Repetir atribuições básicas da profissão não diferencia um enfermeiro com seis anos de internação de quem acabou de se formar. Traga contexto assistencial concreto:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Setor e carga assistencial:",
                  text: "Informe claramente Pronto-Socorro, Clínica Médico-Cirúrgica, UTI Adulto ou Ambulatório e o volume habitual por plantão (por exemplo, “4 a 5 pacientes agudos em plantões de 12 horas” ou “mais de 30 acolhimentos diários”).",
                },
                {
                  label: "Protocolos e procedimentos:",
                  text: "Cite terapia intravenosa, monitorização pós-operatória, Protocolo de Manchester, curativos complexos e orientação de alta ao paciente e familiares.",
                },
                {
                  label: "Prontuário eletrônico:",
                  text: "Nomeie o sistema utilizado na unidade (Tasy, MV Soul, Epic ou outro prontuário eletrônico) tanto nos tópicos quanto nas habilidades.",
                },
                {
                  label: "Segurança do paciente e preceptoria:",
                  text: "Destaque auditorias de checagem beira-leito, metas internacionais de segurança, redução de erros de medicação ou integração de novos enfermeiros.",
                },
              ],
            },
          ],
        },
        {
          id: "antes-e-depois-em-enfermagem",
          heading: "Reescritas clínicas: antes e depois",
          blocks: [
            {
              type: "beforeAfter",
              context: "Unidade médico-cirúrgica — incluindo carga do plantão, segurança e prontuário",
              before:
                "Cuidava dos pacientes internados, aplicava medicações, fazia evoluções no sistema e ajudava novos colegas.",
              after:
                "Conduziu planos de cuidados, terapia IV e monitorização pós-operatória de 4 a 5 pacientes agudos por plantão de 12 horas; reduziu erros de registro de medicação em 24% após coliderar auditoria de código de barras e acompanhou a integração de seis enfermeiros recém-formados no prontuário eletrônico.",
              why: "Mostra complexidade assistencial, resultado real em segurança do paciente, preceptoria e uso explícito de prontuário eletrônico.",
            },
            {
              type: "beforeAfter",
              context: "Ambulatório e triagem — trocando tarefas passivas por critério clínico",
              before:
                "Atendia pacientes no ambulatório, auxiliava médicos nas consultas e acompanhava resultados de exames.",
              after:
                "Realizou triagem de mais de 30 atendimentos e contatos diários, priorizando sinais de alerta junto à equipe médica e coordenando encaminhamentos e retornos laboratoriais que elevaram em 15% a adesão a exames preventivos.",
              why: "Evidencia autonomia na triagem clínica, volume diário e impacto mensurável na continuidade do cuidado.",
            },
          ],
        },
        {
          id: "exemplo-comentado-enfermeiro",
          heading: "Estrutura comentada de currículo para enfermeiro",
          blocks: [
            {
              type: "paragraph",
              text: "Veja abaixo um recorte do nosso exemplo de Enfermeiro no modelo Classic em coluna única. Setor, carga por plantão, segurança medicamentosa e certificações aparecem em leitura linear limpa:",
            },
            {
              type: "walkthrough",
              title: "Enfermeiro — modelo Classic em coluna única",
              candidateName: "Grace Holloway",
              roleLine: "Enfermeira (COREN ativo · Bacharelado em Enfermagem)",
              locationLine: "Portland, OR | linkedin.com/in/graceholloway-rn",
              templateId: "classic",
              summary:
                "Enfermeira com seis anos de experiência em clínica médico-cirúrgica aguda e atendimento ambulatorial. Atuação sólida em avaliação clínica, segurança na administração de medicamentos, prontuário eletrônico e educação de pacientes e familiares.",
              experienceHeading: "Experiência Clínica",
              experienceRole: "Enfermeira — Unidade Médico-Cirúrgica",
              experienceOrg: "Willamette Valley Medical Center",
              experienceDates: "jun/2021 – atual",
              bullets: [
                "Gerenciou planos de cuidados, terapia IV e monitorização pós-operatória de 4 a 5 pacientes agudos por plantão de 12 horas.",
                "Reduziu erros de registro medicamentoso em 24% ao coliderar auditoria de checagem por código de barras na unidade.",
                "Realizou preceptoria de seis enfermeiros recém-formados em triagem clínica, orientação de alta e registro em prontuário eletrônico.",
              ],
              skillsHeading: "Competências Clínicas e Certificações",
              skills: [
                "Avaliação Clínica e Triagem",
                "Administração de Medicamentos",
                "Prontuário Eletrônico",
                "Terapia IV e Curativos",
                "Educação ao Paciente e Família",
                "BLS e ACLS",
              ],
              note: "O modelo Classic mantém títulos, datas e certificações em coluna única linear e passa nas seis verificações de leitura por ATS.",
              exampleId: "nurse",
            },
          ],
        },
        {
          id: "adaptando-curriculo-base-para-cada-setor",
          heading: "Adaptando um currículo base para Pronto-Socorro, UTI, Clínica Médica ou Ambulatório",
          blocks: [
            {
              type: "paragraph",
              text: "Mantenha um currículo base com todo o seu histórico clínico, cursos ativos e sistemas de prontuário. Para cada vaga hospitalar, gere uma cópia adaptada priorizando os tópicos mais próximos daquele setor — por exemplo, classificação de risco e ACLS para Pronto-Socorro, ou acompanhamento crônico e imunização para Ambulatório — sem nunca incluir cursos ou setores em que você não atuou.",
            },
            {
              type: "paragraph",
              text: "Antes de enviar, teste o currículo no verificador gratuito de compatibilidade do CV Sapiens para conferir se certificações, protocolos e sistemas pedidos na vaga aparecem com clareza, e baixe seu PDF ou TXT grátis em qualquer um dos 22 modelos.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Como colocar o COREN no currículo de enfermagem?",
          answer:
            "Informe a sigla do conselho regional e a situação ativa no subtítulo ou em uma seção de Registro e Certificações (por exemplo, “COREN-SP Ativo”). Se a vaga pedir o número completo no formulário da plataforma, preencha lá sem precisar expor dados pessoais como CPF no PDF.",
        },
        {
          question: "Onde incluir cursos como BLS, ACLS e Protocolo de Manchester?",
          answer:
            "Crie uma seção dedicada de Cursos e Certificações logo após Experiência ou Formação, escrevendo o nome completo acompanhado da sigla ao menos uma vez.",
        },
        {
          question: "Quantas páginas deve ter um currículo de enfermeiro?",
          answer:
            "Uma página é ideal para recém-formados e profissionais com até seis ou oito anos de prática. Enfermeiros com passagem por vários setores, especializações ou cargos de liderança podem usar duas páginas limpas em coluna única.",
        },
        {
          question: "Posso usar modelos como Classic, Timeline ou Banner em vagas hospitalares na Gupy?",
          answer:
            "Sim. Todos são modelos de coluna única testados em CI. Ao escolher o Timeline, mantenha a fonte entre 10 pt e 12 pt para preservar cada período em uma única linha, e revise sempre o perfil preenchido automaticamente na Gupy.",
        },
      ],
    },
    es: {
      slug: "curriculum-enfermero-enfermeria-ejemplos-consejos",
      title: "Currículum de enfermero: certificaciones, habilidades clínicas y ejemplo real",
      description:
        "Cómo estructurar un currículum de enfermería para hospitales y sistemas ATS: certificaciones BLS/ACLS, triaje, historia clínica electrónica y ejemplo completo.",
      excerpt:
        "Los portales hospitalarios filtran con rigor por colegiación, certificaciones clínicas y experiencia por unidad. Aprende a organizar tus licencias, siglas BLS/ACLS y logros clínicos con ejemplo.",
      readingTimeMinutes: 8,
      keywords: [
        "currículum enfermero",
        "ejemplo currículum enfermería",
        "habilidades currículum enfermería",
        "currículum enfermero urgencias",
      ],
      keyTakeaways: [
        "Elige una plantilla de una sola columna para portales hospitalarios (Workday, Taleo, iCIMS) para que fechas, certificaciones y unidades se lean sin cortes.",
        "Escribe cada certificación clínica al menos una vez completa y con su sigla: Soporte Vital Básico (BLS) y Soporte Vital Cardiovascular Avanzado (ACLS).",
        "Aporta contexto real de unidad en cada experiencia: servicio, ratio de pacientes por turno, protocolos de triaje e historia clínica electrónica.",
      ],
      sections: [
        {
          id: "como-leen-los-hospitales-el-curriculum-de-enfermeria",
          heading: "Cómo leen los sistemas hospitalarios los currículums de enfermería",
          blocks: [
            {
              type: "paragraph",
              text: "Los grandes grupos hospitalarios y clínicas utilizan sistemas ATS como Workday, Taleo o iCIMS. El cribado inicial suele basarse en requisitos obligatorios objetivos —titulación y registro profesional activo, disponibilidad de turnos y especialidad clínica— junto con búsquedas por servicio (Urgencias, UCI, Hospitalización, Consultas Externas) e historia clínica electrónica.",
            },
            {
              type: "paragraph",
              text: "Por eso, plantillas de una sola columna como Classic, Banner, Executive o Timeline (en tamaño 10–12 pt para mantener las fechas en una sola línea) facilitan tanto la lectura automática como la revisión rápida de supervisión de enfermería.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Una flecha conecta la credencial de enfermería con una línea destacada justo debajo del nombre.",
              caption:
                "Para que el equipo de selección encuentre tus datos enseguida, indica debajo de tu nombre el organismo de registro y el estado de tu colegiación.",
            },
          ],
        },
        {
          id: "siglas-colegiacion-y-certificaciones",
          heading: "Siglas y certificaciones: escríbelas completas una vez para que el ATS las encuentre",
          blocks: [
            {
              type: "paragraph",
              text: "Los hospitales buscan credenciales de formas distintas: una oferta filtra por “ACLS” y otra por “Soporte Vital Cardiovascular Avanzado”. Incluir el nombre completo y la sigla entre paréntesis al menos una vez cubre ambas búsquedas con claridad.",
            },
            {
              type: "table",
              caption: "Formato claro para titulaciones, registro y certificaciones de enfermería",
              headers: [
                "Credencial",
                "Formato recomendado",
                "Nota de privacidad y lectura",
              ],
              rows: [
                [
                  "Registro / colegiación",
                  "Enfermero/a colegiado/a — Registro profesional activo",
                  "Muestra la situación activa cerca del inicio o en Certificaciones; omite DNI, NIE o dirección postal completa.",
                ],
                [
                  "Soporte vital",
                  "Soporte Vital Básico (BLS) · Soporte Vital Cardiovascular Avanzado (ACLS)",
                  "Escribir ambos términos garantiza coincidencia en búsquedas en español e inglés.",
                ],
                [
                  "Triaje y trauma",
                  "Sistema de Triaje Manchester · Soporte Vital Avanzado Pediátrico (PALS) · TNCC",
                  "Lista únicamente certificaciones vigentes y verificables.",
                ],
                [
                  "Titulación universitaria",
                  "Grado / Licenciatura en Enfermería (BSN)",
                  "Indica universidad, titulación y años en una línea limpia.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Registro profesional visible, datos personales sensibles fuera",
              text: "Muestra tu habilitación profesional activa, pero evita incluir DNI/CURP, estado civil, fecha de nacimiento o datos de salud (en España, la Ley 15/2022 prohíbe solicitar información sanitaria a candidatos).",
            },
          ],
        },
        {
          id: "experiencia-clinica-con-contexto-de-unidad",
          heading: "Redacta tu experiencia clínica con contexto de unidad en lugar de tareas genéricas",
          blocks: [
            {
              type: "paragraph",
              text: "Cualquier profesional de enfermería toma constantes vitales y administra medicación. Repetir funciones básicas no permite distinguir a alguien con seis años en hospitalización de un recién titulado. Añade contexto asistencial concreto:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Unidad y carga por turno:",
                  text: "Precisa Urgencias, Hospitalización Médico-Quirúrgica, UCI o Consultas Externas junto al volumen habitual (“4–5 pacientes agudos por turno de 12 horas” o “más de 30 consultas de triaje al día”).",
                },
                {
                  label: "Protocolos y técnicas clínicas:",
                  text: "Especifica terapia intravenosa, control postoperatorio, triaje Manchester o ESI, curas complejas y educación sanitaria al alta.",
                },
                {
                  label: "Historia clínica electrónica (HCE):",
                  text: "Nombra el sistema que utilizas a diario (Epic, Cerner, SAP Salud u otra plataforma hospitalaria) dentro de tus logros y habilidades.",
                },
                {
                  label: "Seguridad del paciente y tutorización:",
                  text: "Incluye auditorías de verificación de medicación, prevención de incidentes o tutorización de enfermeros de nueva incorporación.",
                },
              ],
            },
          ],
        },
        {
          id: "ejemplos-clinicos-antes-y-despues",
          heading: "Reescrituras clínicas: antes y después",
          blocks: [
            {
              type: "beforeAfter",
              context: "Hospitalización médico-quirúrgica — añadiendo ratio por turno, seguridad y registro electrónico",
              before:
                "Cuidaba pacientes en planta, administraba medicación, registraba evoluciones en el sistema y ayudaba a nuevos compañeros.",
              after:
                "Gestionó planes de cuidados, terapia IV y seguimiento postoperatorio de 4–5 pacientes agudos por turno de 12 horas; redujo un 24% los errores de registro de medicación tras coliderar una auditoría de código de barras y tutorizó a seis enfermeros recién incorporados en historia clínica electrónica Epic.",
              why: "Aclara nivel de complejidad asistencial, aporta un resultado medible de seguridad y menciona explícitamente el sistema de historia clínica.",
            },
            {
              type: "beforeAfter",
              context: "Consulta externa y triaje — sustituyendo tareas pasivas por criterio clínico",
              before:
                "Atendía llamadas de pacientes, apoyaba a los médicos en consulta y revisaba resultados de laboratorio.",
              after:
                "Realizó el triaje de más de 30 llamadas y visitas diarias, priorizando síntomas urgentes con el equipo médico y coordinando derivaciones y seguimientos de laboratorio que elevaron un 15% el cribado preventivo.",
              why: "Muestra criterio clínico en priorización, volumen diario real y continuidad asistencial cuantificable.",
            },
          ],
        },
        {
          id: "recorrido-por-curriculum-de-enfermero",
          heading: "Recorrido por un currículum completo de enfermero",
          blocks: [
            {
              type: "paragraph",
              text: "Aquí tienes una vista resumida de nuestro ejemplo de Enfermero en la plantilla Classic de una columna. Observa cómo la unidad, la carga asistencial, la seguridad clínica y las certificaciones BLS/ACLS se leen en orden directo:",
            },
            {
              type: "walkthrough",
              title: "Enfermero — plantilla Classic de una columna",
              candidateName: "Grace Holloway",
              roleLine: "Enfermera Registrada (Grado en Enfermería)",
              locationLine: "Portland, OR | linkedin.com/in/graceholloway-rn",
              templateId: "classic",
              summary:
                "Enfermera con seis años de experiencia en hospitalización médico-quirúrgica aguda y consulta externa. Sólida práctica en valoración clínica, seguridad farmacológica, historia clínica electrónica y educación a pacientes y familias.",
              experienceHeading: "Experiencia Clínica",
              experienceRole: "Enfermera — Unidad Médico-Quirúrgica",
              experienceOrg: "Willamette Valley Medical Center",
              experienceDates: "jun. 2021 – actualidad",
              bullets: [
                "Gestionó planes de cuidados, terapia IV y monitorización postoperatoria de 4–5 pacientes agudos por turno de 12 horas.",
                "Redujo en un 24% los errores de registro de medicación tras coliderar una auditoría de verificación por código de barras.",
                "Tutorizó a seis enfermeros de nueva incorporación en triaje clínico, educación al alta y registro en historia clínica Epic.",
              ],
              skillsHeading: "Habilidades Clínicas y Certificaciones",
              skills: [
                "Valoración Clínica y Triaje",
                "Administración de Medicación",
                "Historia Clínica Electrónica",
                "Terapia IV y Curas",
                "Educación al Paciente y Familia",
                "Certificación BLS y ACLS",
              ],
              note: "Classic mantiene encabezados, fechas y credenciales en orden estricto de una columna y supera los seis controles de lectura por ATS en CI.",
              exampleId: "nurse",
            },
          ],
        },
        {
          id: "adaptar-curriculum-base-a-cada-unidad",
          heading: "Cómo adaptar un currículum base para Urgencias, UCI, Planta o Consulta",
          blocks: [
            {
              type: "paragraph",
              text: "Conserva un currículum base con todo tu recorrido asistencial, certificaciones vigentes y plataformas de historia clínica. Al preparar cada candidatura, crea una copia adaptada que suba al primer lugar los logros más cercanos a ese servicio —triaje y soporte vital avanzado para Urgencias, o seguimiento crónico para Consulta Externa— sin añadir nunca certificaciones ni servicios que no hayas desempeñado.",
            },
            {
              type: "paragraph",
              text: "Comprueba tu versión adaptada frente a la oferta del hospital en el comprobador gratuito de encaje de CV Sapiens y descarga tu PDF o TXT gratis con cualquiera de nuestras 22 plantillas.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Debo poner mi número completo de colegiado en el currículum?",
          answer:
            "Indica tu titulación, habilitación activa y región. Muchos hospitales piden el número exacto dentro del formulario del portal de empleo; inclúyelo en el PDF solo si la oferta lo solicita expresamente.",
        },
        {
          question: "¿Dónde colocar certificaciones como BLS y ACLS?",
          answer:
            "Inclúyelas en una sección propia de Certificaciones o Licencias y Certificaciones en la primera página, escribiendo el nombre completo junto a la sigla al menos una vez.",
        },
        {
          question: "¿Cuál es la extensión recomendada para un currículum de enfermería?",
          answer:
            "Una página resulta ideal para recién graduados y profesionales con hasta seis u ocho años de experiencia. Con trayectoria amplia en varios servicios o supervisión, dos páginas limpias en una columna son habituales.",
        },
        {
          question: "¿Puedo usar las plantillas Classic, Timeline o Banner para portales hospitalarios?",
          answer:
            "Sí. Son plantillas de una columna verificadas en los seis controles de CI. Si eliges Timeline, mantén el tamaño de letra entre 10 pt y 12 pt para que los rangos de fechas permanezcan en una sola línea.",
        },
      ],
    },
  },
};
