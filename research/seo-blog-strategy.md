# CV Sapiens SEO & Blog Content Strategy (EN · PT-BR · ES)

*Researched by `seo-blog-researcher` and grounded in `cvsapiens-lp/PRODUCT.md`, `cvsapiens/docs/i18n-glossary.md`, `cvsapiens/research/ats-resume-analysis.md`, `cvsapiens/research/ai-tailoring-pipeline.md`, `cvsapiens/research/initial-marketing-strategy.md`, `cvsapiens/src/constants/resume-examples.ts`, `cvsapiens/src/features/resumes/components/editor/resume-templates.ts`, `cvsapiens/src/api/modules/resume-analysis/template-profiles.json`, and live SERP/competitor research across EN, PT-BR, and ES.*

---

## 1. Executive Strategy & Content Architecture

### 1.1 Strategic Thesis: Winning With "Prove, Don't Claim"
Competitor blogs in the resume-builder category (**Jobscan, Resume Worded, Enhancv, Teal, FlowCV, Zety, PreparaCV**) follow an identical organic formula: high-volume resume examples/templates at the top of the funnel, ATS anxiety articles in the middle, and a free "ATS score %" scanner as the conversion hook. Across EN, PT-BR, and ES SERPs, almost every competitor leans on two weak spots CV Sapiens can out-execute honestly:

1. **ATS fear and opaque 0–100% scores:** Most articles repeat debunked myths ("75% of resumes are rejected by bots", "beat the ATS algorithm") and push opaque keyword-overlap percentages that invite keyword stuffing.
2. **Generic AI rewriting and billing traps:** Users actively search how to tailor resumes without AI inventing metrics ("AI slop") and complain widely (Trustpilot, BBB, Reclame Aqui) about "free" builders that paywall PDF download behind auto-renewing trials.

**CV Sapiens's four verifiable editorial moats (all proven directly in code):**
- **CI-tested PDF parseability across all 22 templates:** Every template is rendered headlessly to PDF in CI (`src/utils/pdf/parseability/`) across its fonts and all three document languages (`en`, `pt-BR`, `es`), extracted via `pdf.js`, and verified against 6 concrete checks: `roundTrip` (100% of words recovered), `glyphs` (no broken characters, private-use glyphs, Latin ligatures `U+FB00–FB06`, or letter-spaced headings like `"E D U C A T I O N"` — enforced by `MAX_TRACKING_EM = 0.06` and disabled hyphenation), `datesOnOneLine`, `visibleUrls`, `fileSize` (≤ 2.5 MB, matching Greenhouse's upload limit), and `repeatedText` (no repeating running headers/footers across pages). Even design-option edge cases are recorded in `template-profiles.json` (e.g., hiding contact link text fails `visibleUrls`; `Timeline` breaks dates at 13 pt+; `Editorial`/`Modern`/`Split` clip tokens at 18 pt).
- **Deterministic Job Match (no AI guesswork, no fake %):** Counts requirements as `"{found} of {total} required shown"` with transparent statuses (*Found*, *Found as a synonym*, *Not found as written*), matches whole tokens safely (`Java` never matches inside `JavaScript`, `SQL` never matches `NoSQL`, `"to excel"` never matches Microsoft Excel, `C++`/`C#`/`.NET`/`Node.js` stay intact), maps cross-language titles (`pleno` → `mid-level`, `engenheira` → `engineer`, `enfermero` → `nurse`), counts overlapping roles only once, and flags keyword stuffing (> 30 skills, > 6 repetitions, or comma-separated keyword blocks).
- **Human-approved, non-fabricating tailoring:** Every AI suggestion cites the exact resume span it came from, runs code-level checks blocking invented employers/dates/numbers, uses `{{placeholders}}` instead of guessing metrics, converts missing requirements into questions for the user instead of hallucinating bullets, and applies nothing until the user clicks **Keep**.
- **Native trilingual & cross-border reality (EN / PT-BR / ES):** Built-in locale-aware personal-data checks grounded in law (Brazil's Lei 9.029/95, CLT art. 373-A, LGPD art. 6 III; Spain's Ley 15/2022; US EEOC norms), document language settings for section titles/dates/letter defaults across EN, PT-BR, and ES (explicitly clarifying it does *not* auto-translate prose), and honest pricing (free PDF/TXT download with all 22 templates + one-time $9.90 5-Day Pass that never renews).

---

### 1.2 Hub-and-Spoke SEO Architecture (EN · PT-BR · ES)

Every content asset belongs to one of four tightly interlinked layers on `cvsapiens.com`, funneling organic visitors into two conversion paths: **Free Job Match Checker** (when the visitor already has a resume and a posting) or **Public Resume Builder** (`https://app.cvsapiens.com/builder`, no account needed to start):

```text
[ToFu / MoFu: Blog Guides]  <--->  [ToFu / MoFu: Profession Resume Examples (20 roles)]
          |                                            |
          v                                            v
[MoFu / BoFu: 22 Template Pages]  ---------->  [BoFu: Free Deterministic Job Match Tool]
          \                                            /
           \----->  [app.cvsapiens.com/builder]  <----/
                    (Free PDF/TXT · 22 Templates · Paid Application Kits)
```

#### Canonical Route Map (Aligned with `app/lib/i18n/config.ts`)

| Hub Type | EN Route Pattern | PT-BR Route Pattern | ES Route Pattern |
|---|---|---|---|
| **Home** | `/` | `/pt-br` | `/es` |
| **Blog Hub** | `/blog` | `/pt-br/blog` | `/es/blog` |
| **Blog Article** | `/blog/[slug]` | `/pt-br/blog/[slug-pt]` | `/es/blog/[slug-es]` |
| **Templates Hub (22)** | `/templates` & `/templates/[id]` | `/pt-br/modelos-de-curriculo` & `/pt-br/modelos-de-curriculo/[id]` | `/es/plantillas-de-curriculum` & `/es/plantillas-de-curriculum/[id]` |
| **Resume Examples Hub (20)** | `/resume-examples/[role]` | `/pt-br/exemplos-de-curriculo/[cargo]` | `/es/ejemplos-de-curriculum/[puesto]` |
| **Free Job Match Tool** | `/job-match` | `/pt-br/verificador-ats` | `/es/verificador-ats` |
| **Public Builder CTA** | `https://app.cvsapiens.com/builder` | `https://app.cvsapiens.com/builder` | `https://app.cvsapiens.com/builder` |

#### Verified Template Inventory (22 CI-tested IDs)
- **Single-column (16 — safest for strict stream-order parsers & Gupy):** `classic`, `modern`, `compact`, `timeline`, `editorial`, `executive`, `banner`, `index`, `rail`, `cards`, `poster`, `slant`, `wave`, `block`, `solo`, `ribbon`
- **Two-column / Sidebar (6 — clean on 6 CI checks, with honest page-break column caveat):** `sidebar`, `contrast`, `split`, `diagonal`, `duo`, `spine`

---

## 2. Six Flagship Launch Articles (Ready to Write Immediately)

### Article 1 (Core Proof · ATS PDF Parseability)
- **Article ID:** `ats-pdf-parseability-canva`
- **Localized Slugs:**
  - **EN:** `why-ats-parsers-misread-canva-resumes`
  - **PT-BR:** `por-que-ats-le-errado-curriculo-canva-pdf`
  - **ES:** `por-que-los-ats-leen-mal-curriculum-canva-pdf`
- **Titles & Meta Descriptions:**
  - **EN Title:** Why ATS parsers misread Canva resumes (and how to test your PDF)
  - **EN Meta:** Learn what ATS parsers like Greenhouse, Workday and Gupy actually extract from PDFs, why Canva layouts break, and 6 checks to verify your resume text.
  - **PT-BR Title:** Por que sistemas ATS leem errado currículos do Canva (e como testar o PDF)
  - **PT-BR Meta:** Entenda o que sistemas ATS como Gupy, Greenhouse e Workday extraem de um PDF, por que modelos do Canva falham e 6 verificações para testar seu currículo.
  - **ES Title:** Por qué los sistemas ATS leen mal los currículums de Canva (y cómo probar tu PDF)
  - **ES Meta:** Descubre qué extraen de un PDF los sistemas ATS como Workday o Greenhouse, por qué fallan los diseños de Canva y 6 comprobaciones para revisar tu currículum.
- **Target Keywords:**
  - **EN:** `canva resume ats`, `is canva resume ats friendly`, `ats pdf parser`, `how to test if resume is ats readable`, `single column vs two column resume ats`
  - **PT-BR:** `currículo canva ats`, `currículo ats pdf`, `como fazer currículo para gupy`, `currículo coluna única ou duas colunas`, `testar leitura por ats`
  - **ES:** `currículum canva ats`, `currículum ats pdf`, `cómo saber si mi currículum es compatible con ats`, `plantilla currículum una columna ats`, `lectura por ats pdf`
- **Outline:**
  1. What an ATS actually does (and 3 myths to ignore — Greenhouse, Workday, Gupy facts; debunk "75% rejected by bots" & fake % scores calmly).
  2. Why Canva and graphic PDFs break text extraction (floating text boxes, ligatures/spaced tracking `E D U C A T I O N`, hidden URLs behind icons, 2.5 MB limit).
  3. Single-column vs. two-column resumes: the honest tradeoff (page-break column stream order vs. Gupy/strict portals).
  4. 6 checks you can run on your own resume PDF today (`roundTrip`, `glyphs`, `datesOnOneLine`, `visibleUrls`, `fileSize ≤ 2.5 MB`, `repeatedText`).
  5. How CV Sapiens tests all 22 templates in CI before you export (including honest design-option caveats like hiding contact URLs or 13 pt+ on `Timeline`).
- **Linked Templates:** `classic`, `modern`, `compact`, `slant`, `banner`, `sidebar`
- **Linked Examples:** `softwareEngineer`, `nurse`, `administrativeAssistant`

### Article 2 (Core Proof · Tailoring Without Fabrication)
- **Article ID:** `tailor-resume-to-job-description`
- **Localized Slugs:**
  - **EN:** `how-to-tailor-resume-to-job-description-without-lying`
  - **PT-BR:** `como-adaptar-curriculo-para-vaga-sem-inventar-experiencia`
  - **ES:** `como-adaptar-curriculum-a-una-oferta-sin-inventar-experiencia`
- **Titles & Meta Descriptions:**
  - **EN Title:** How to tailor your resume to a job description without inventing experience
  - **EN Meta:** A step-by-step method to tailor a base resume to any job description using exact terms, synonyms and real evidence—without AI fabrication or keyword stuffing.
  - **PT-BR Title:** Como adaptar seu currículo à descrição da vaga sem inventar experiência
  - **PT-BR Meta:** Veja passo a passo como adaptar um currículo base à descrição da vaga com termos reais, sinônimos e evidências, sem invenções de IA nem excesso de palavras-chave.
  - **ES Title:** Cómo adaptar tu currículum a la descripción de la oferta sin inventar experiencia
  - **ES Meta:** Guía paso a paso para adaptar un currículum base a cada oferta con términos reales, sinónimos y pruebas de tu trabajo, sin invenciones de IA ni relleno.
- **Target Keywords:**
  - **EN:** `how to tailor resume to job description`, `tailor resume without lying`, `resume keyword matching`, `ai resume tailoring hallucination`, `resume keyword stuffing`
  - **PT-BR:** `como adaptar currículo para vaga`, `palavras-chave descrição da vaga currículo`, `compatibilidade com a vaga currículo`, `currículo base e currículo adaptado`, `usar IA no currículo sem mentir`
  - **ES:** `cómo adaptar currículum a una oferta`, `palabras clave descripción de la oferta currículum`, `encaje con la oferta currículum`, `currículum base y adaptado`, `adaptar currículum con IA sin mentir`
- **Outline:**
  1. Why sending one generic resume misses relevant matches (and why one-click AI rewrites backfire — vocabulary gap + fabrication risk).
  2. Start with one base resume, then create a tailored copy per application.
  3. Step 1 — Separate required qualifications from nice-to-haves.
  4. Step 2 — Check exact matches vs. synonyms (without chasing a fake % — Found / Found as synonym / Not found as written, plus keyword-stuffing thresholds: >30 skills, >6 repetitions, comma blocks).
  5. Step 3 — Rewrite only what is true (3 before/after examples across Customer Success, Sales, and missing-skill guardrail).
  6. How CV Sapiens checks your resume before you edit (deterministic matching + human-approved suggestions).
- **Linked Templates:** `modern`, `classic`, `solo`, `editorial`
- **Linked Examples:** `customerSuccess`, `salesRepresentative`, `administrativeAssistant`

### Article 3 (Core Proof · Brazil & LATAM → International Remote English Roles)
- **Article ID:** `latam-brazil-resume-english-international`
- **Localized Slugs:**
  - **EN:** `brazil-latam-resume-for-international-remote-jobs-english`
  - **PT-BR:** `como-adaptar-curriculo-brasileiro-ingles-vaga-internacional`
  - **ES:** `como-adaptar-curriculum-latinoamerica-ingles-trabajo-remoto`
- **Titles & Meta Descriptions:**
  - **EN Title:** How to adapt a Brazilian or Latin American resume for international remote jobs
  - **EN Meta:** Convert a Brazilian or LATAM CV into an international English resume: what personal data to cut, how to map degrees, titles, CLT/PJ roles, and time zones.
  - **PT-BR Title:** Como adaptar um currículo brasileiro para vagas internacionais em inglês
  - **PT-BR Meta:** Veja o que remover do currículo brasileiro para vagas remotas no exterior, como traduzir CLT, PJ, graduação e senioridade e quais seções usar em inglês.
  - **ES Title:** Cómo adaptar un currículum de Latinoamérica al inglés para trabajo remoto internacional
  - **ES Meta:** Aprende qué datos personales quitar de tu currículum para ofertas remotas en inglés, cómo adaptar títulos, experiencia y zona horaria y qué formato elegir.
- **Target Keywords:**
  - **EN:** `latin america resume for us remote jobs`, `brazilian resume in english`, `international remote resume format`, `how to list timezone on resume`
  - **PT-BR:** `currículo em inglês vaga internacional`, `como fazer currículo em inglês trabalho remoto`, `traduzir currículo brasileiro para inglês`, `como colocar clt e pj no currículo em inglês`
  - **ES:** `currículum en inglés trabajo remoto internacional`, `cómo hacer currículum para estados unidos desde latinoamérica`, `diferencia cv y resume en inglés`, `zona horaria en currículum remoto`
- **Outline:**
  1. Resume vs. CV: what changes when you apply abroad.
  2. Personal data to remove immediately (photo, DOB, marital status, CPF/RG/DNI/CURP, street address; US EEOC, Brazil Lei 9.029/95, CLT art. 373-A, LGPD art. 6 III, Spain Ley 15/2022).
  3. Mapping local titles, seniority, degrees, and contracts accurately (Estagiário/Júnior/Pleno/Sênior; CLT/PJ; Bacharelado/Licenciatura/Tecnólogo).
  4. Showing remote readiness without buzzwords (UTC time zone overlap, async tools, honest English level).
  5. Standard English headings and date formats ATS parsers expect.
  6. Setting up an English document in CV Sapiens (honest note: document language sets headings/dates/defaults, user writes/reviews their own English bullets).
- **Linked Templates:** `compact`, `classic`, `modern`, `executive`
- **Linked Examples:** `softwareEngineer`, `customerSuccess`, `salesRepresentative`

### Article 4 (Profession Guide #1 · Software Engineer / Tech)
- **Article ID:** `software-engineer-resume-guide`
- **Localized Slugs:**
  - **EN:** `software-engineer-resume-ats-keywords-examples`
  - **PT-BR:** `curriculo-engenheiro-de-software-ats-exemplos`
  - **ES:** `curriculum-ingeniero-de-software-ats-ejemplos`
- **Titles & Meta Descriptions:**
  - **EN Title:** Software engineer resume guide: structure, technical keywords and real examples
  - **EN Meta:** How to write a clean software engineer resume that hiring software parses accurately—covering tech stack wording, GitHub links, impact bullets and a full example.
  - **PT-BR Title:** Currículo para engenheiro de software: estrutura, palavras-chave e exemplo real
  - **PT-BR Meta:** Veja como montar um currículo de engenheiro de software para vagas no Brasil e no exterior: stack técnico, links do GitHub, métricas reais e exemplo completo.
  - **ES Title:** Currículum de ingeniero de software: estructura, palabras clave y ejemplo real
  - **ES Meta:** Cómo redactar un currículum de ingeniero de software claro para ATS y reclutadores: stack técnico, enlaces a GitHub, logros medibles y un ejemplo completo.
- **Target Keywords:**
  - **EN:** `software engineer resume example`, `software engineer resume ats keywords`, `one page software engineer resume`, `github link on resume ats`
  - **PT-BR:** `currículo engenheiro de software`, `currículo desenvolvedor ats`, `currículo programador em inglês`, `como colocar projetos github no currículo`
  - **ES:** `currículum ingeniero de software`, `currículum desarrollador ats`, `currículum programador en inglés remoto`, `cómo poner github en el currículum`
- **Outline:**
  1. What engineering recruiters and ATS parsers actually check first (visible GitHub/LinkedIn URLs).
  2. Why tech keywords trip up careless matchers (`Java` vs `JavaScript`, `SQL` vs `NoSQL`, `C++`/`C#`/`.NET`/`Node.js`, `k8s` → `Kubernetes`, `PostgreSQL` → `SQL`).
  3. Turning routine tickets into measurable engineering bullets (before/after examples).
  4. Handling projects, open source, and education.
  5. Complete software engineer resume walkthrough (`Compact` template, concrete metrics, focused skill list).
  6. Choosing a template and checking your match before applying.
- **Linked Templates:** `compact`, `modern`, `index`, `split`
- **Linked Examples:** `softwareEngineer`, `dataAnalyst`, `productManager`

### Article 5 (Profession Guide #2 · Customer Service & Customer Success)
- **Article ID:** `customer-service-customer-success-resume-guide`
- **Localized Slugs:**
  - **EN:** `customer-service-and-customer-success-resume-guide`
  - **PT-BR:** `curriculo-atendimento-ao-cliente-e-customer-success`
  - **ES:** `curriculum-atencion-al-cliente-y-customer-success`
- **Titles & Meta Descriptions:**
  - **EN Title:** Customer service and customer success resume guide: skills, metrics and examples
  - **EN Meta:** How to write a customer service or customer success resume with real metrics like CSAT, retention and onboarding—plus a full example and free job match check.
  - **PT-BR Title:** Currículo para atendimento ao cliente e customer success: métricas e exemplos
  - **PT-BR Meta:** Aprenda a destacar CSAT, resolução no primeiro contato, onboarding e retenção no currículo de atendimento ou customer success, com exemplo completo para editar.
  - **ES Title:** Currículum de atención al cliente y customer success: métricas y ejemplos reales
  - **ES Meta:** Cómo redactar un currículum de atención al cliente o customer success con métricas reales (CSAT, retención, onboarding), herramientas clave y ejemplo completo.
- **Target Keywords:**
  - **EN:** `customer service resume example`, `customer success manager resume`, `customer support to customer success resume`, `bilingual customer support remote resume`
  - **PT-BR:** `currículo atendimento ao cliente`, `currículo customer success`, `currículo suporte ao cliente remoto`, `como migrar de atendimento para customer success`
  - **ES:** `currículum atención al cliente`, `currículum customer success`, `currículum soporte técnico remoto bilingüe`, `habilidades currículum atención al cliente`
- **Outline:**
  1. Customer service vs. customer success: aligning your wording to the posting.
  2. Metrics that prove customer impact (CSAT, first-contact resolution, ticket volume, self-service docs, onboarding & retention).
  3. Core tools and bilingual skills hiring teams search for (`Zendesk`, `Intercom`, `HubSpot`, `Salesforce`, explicit language proficiencies).
  4. Before and after bullet rewrites (support rep & customer success).
  5. Complete customer service & customer success resume walkthrough.
  6. Checking your resume against a customer success or support posting (`5 of 6 required shown` pattern).
- **Linked Templates:** `modern`, `slant`, `solo`, `duo`
- **Linked Examples:** `customerService`, `customerSuccess`, `salesRepresentative`

### Article 6 (Profession Guide #3 · Registered Nurse / Healthcare)
- **Article ID:** `registered-nurse-resume-guide`
- **Localized Slugs:**
  - **EN:** `nurse-resume-guide-licenses-clinical-skills-examples`
  - **PT-BR:** `curriculo-enfermeiro-enfermagem-exemplos-dicas`
  - **ES:** `curriculum-enfermero-enfermeria-ejemplos-consejos`
- **Titles & Meta Descriptions:**
  - **EN Title:** Registered nurse resume guide: clinical skills, certifications and full example
  - **EN Meta:** How to structure a nursing resume for hospital ATS portals: where to put RN licenses, BLS/ACLS acronyms, EHR systems, unit metrics and a clean one-page example.
  - **PT-BR Title:** Currículo para enfermeiro: como organizar COREN, cursos, protocolos e exemplo
  - **PT-BR Meta:** Veja como montar um currículo de enfermagem claro para hospitais e sistemas ATS: onde incluir BLS/ACLS, Protocolo de Manchester, prontuário eletrônico e exemplo.
  - **ES Title:** Currículum de enfermero: certificaciones, habilidades clínicas y ejemplo real
  - **ES Meta:** Cómo estructurar un currículum de enfermería para hospitales y sistemas ATS: certificaciones BLS/ACLS, triaje, historia clínica electrónica y ejemplo completo.
- **Target Keywords:**
  - **EN:** `registered nurse resume example`, `nurse resume ats`, `how to list bls acls on nursing resume`, `er nurse resume bullet points`
  - **PT-BR:** `currículo enfermeiro`, `exemplo currículo enfermagem`, `como colocar coren no currículo`, `currículo enfermeiro pronto-socorro`
  - **ES:** `currículum enfermero`, `ejemplo currículum enfermería`, `habilidades currículum enfermería`, `currículum enfermero urgencias`
- **Outline:**
  1. How hospital hiring systems read nursing resumes (Workday, Taleo, iCIMS, Gupy; single-column clarity).
  2. Acronyms and certifications: spell them out once so parsers don't miss them (`Basic Life Support (BLS)`, `ACLS`, `TNCC`, `COREN` while keeping personal CPF/DNI off).
  3. Writing clinical experience with unit context instead of generic duties (unit size, patient load, triage protocols, safety outcomes, EHR systems).
  4. Before and after clinical bullet rewrites.
  5. Complete registered nurse resume walkthrough (`Classic` template).
  6. Tailoring one base nursing resume for ER, Med-Surg, ICU, or clinic roles.
- **Linked Templates:** `classic`, `timeline`, `banner`, `executive`
- **Linked Examples:** `nurse`, `medicalAssistant`

---

## 3. 12-Article Next Wave Editorial Roadmap

| Priority | Working Title (EN · Sentence Case) | Locale Priority | Target Primary Keywords (EN / PT-BR / ES) | Linked Templates | Linked Resume Examples | Funnel Role |
|---:|---|---|---|---|---|---|
| **1** | Sales representative resume guide: quota attainment, CRM keywords and full example | EN · PT-BR · ES | `sales representative resume` / `currículo executivo de vendas` / `currículum ejecutivo de ventas` | `banner`, `slant`, `modern`, `executive` | `salesRepresentative` | ToFu/MoFu → Example + Job Match |
| **2** | Teacher resume guide: classroom outcomes, curriculum skills and full example | EN · PT-BR · ES | `teacher resume example` / `currículo professor ensino fundamental` / `currículum maestro primaria` | `timeline`, `classic`, `rail`, `editorial` | `teacher` | ToFu/MoFu → Example + Builder |
| **3** | Administrative assistant resume guide: office tools, metrics and full example | EN · PT-BR · ES | `administrative assistant resume` / `currículo assistente administrativo` / `currículum asistente administrativo` | `sidebar`, `modern`, `classic`, `solo` | `administrativeAssistant` | ToFu/MoFu → Example + Job Match |
| **4** | How Gupy reads your resume: PDF vs. DOCX, single-column layouts and reviewing prefilled fields *(EN/ES companion: How Workday, Greenhouse and Lever parse resumes)* | **PT-BR #1** · EN/ES companion | `how workday greenhouse parse resumes` / `como fazer currículo para gupy` / `cómo funciona workday greenhouse ats` | `classic`, `modern`, `compact`, `banner` | `customerService`, `administrativeAssistant`, `softwareEngineer` | High-intent MoFu → Job Match + Paid DOCX |
| **5** | Career changer and recent graduate resume guide: matching transferable skills honestly | EN · PT-BR · ES | `career change resume example` / `currículo transição de carreira` / `currículum cambio de carrera` | `modern`, `solo`, `cards`, `editorial` | `customerService`, `administrativeAssistant`, `teacher` | MoFu → Job Match (synonym proof) |
| **6** | How to turn one job description into a complete application kit (resume, cover letter and interview prep) | EN · PT-BR · ES | `job application workflow cover letter interview prep` / `kit de candidatura currículo carta entrevista` / `kit de candidatura currículum carta entrevista` | `slant`, `modern`, `classic`, `poster` | `customerSuccess`, `salesRepresentative` | BoFu → Paid Application Kit ($9.90 Pass) |
| **7** | Product manager resume guide: shipping metrics, roadmap scope and ATS keywords | EN · PT-BR · ES | `product manager resume example` / `currículo product manager` / `currículum product manager` | `modern`, `editorial`, `compact`, `block` | `productManager`, `softwareEngineer` | High-LTV Tech/Business expansion |
| **8** | Data analyst and BI resume guide: SQL, dashboards and measurable business impact | EN · PT-BR · ES | `data analyst resume example` / `currículo analista de dados` / `currículum analista de datos` | `compact`, `index`, `modern`, `split` | `dataAnalyst`, `softwareEngineer` | High-demand global + LATAM remote |
| **9** | Digital marketing resume guide: campaign ROI, tools and clean portfolio links | EN · PT-BR · ES | `digital marketing resume example` / `currículo marketing digital` / `currículum marketing digital` | `poster`, `slant`, `wave`, `cards` | `digitalMarketing`, `salesRepresentative` | Broad creative/business template showcase |
| **10** | Operations and project manager resume guide: process metrics, Agile/PMP acronyms and structure | EN · PT-BR · ES | `project manager resume example` / `currículo gerente de projetos` / `currículum gerente de proyectos` | `executive`, `timeline`, `banner`, `rail` | `projectManager`, `operationsManager` | High-volume corporate + international |
| **11** | Finance and accounting resume guide: compliance, FP&A keywords and formal layouts | EN · PT-BR · ES | `financial analyst resume example` / `currículo analista financeiro` / `currículum analista financiero` | `executive`, `classic`, `compact`, `editorial` | `financialAnalyst`, `accountant` | Formal serif templates (`executive`/`classic`) |
| **12** | What "free" resume builders actually charge at download (and how to spot auto-renewing trials) | EN · PT-BR · ES | `truly free pdf resume builder no trial` / `currículo grátis pdf sem pagar no final` / `hacer currículum gratis pdf sin suscripción` | All 22 templates hub | All live examples | High-conversion BoFu (honest pricing & 5-Day Pass differentiator) |

---

## 4. Strict Brand Guardrails Checklist

- **Zero outcome promises:** Never guarantee interviews, callbacks, offers, or passing every ATS.
- **Zero invented proof:** Never invent user counts, ratings, testimonials, employer logos, or unsourced lift stats.
- **Zero fake ATS myths or % scores:** Never repeat "75% rejected by bots" as fact; never claim CV Sapiens gives an "ATS score %". Always report deterministic counts (`"X of Y required shown"` — *Found*, *Found as a synonym*, *Not found as written*).
- **Zero exaggerated features:** Never claim auto-translation of body text; never claim a money-back guarantee; state clearly what Free includes (1 resume, 1 cover letter, all 22 templates, free PDF & TXT download, no account to start, no card) vs. Paid (5-Day Pass $9.90 one-time non-renewing, Monthly $24.90, 3 Months $59.90, 40 AI actions/day).
- **Zero fear-mongering or hype:** Calm, direct tone; sentence case on titles/headings/buttons; zero exclamation marks; follow `docs/i18n-glossary.md` strictly (*você* in PT-BR, neutral *tú* in ES, *currículum*/*oferta*/*puesto*/*candidatura* in ES, *modelo*/*plantilla* for template vs. *exemplo*/*ejemplo* for example, *IA* in running PT-BR/ES prose, template names kept in English).
