import type { Locale } from "../i18n/config";
import type { BlogCategoryId } from "./types";

export type BlogUiCopy = {
  hubMetaTitle: string;
  hubMetaDescription: string;
  eyebrow: string;
  hubHeading: string;
  hubLead: string;
  filterAriaLabel: string;
  allCategories: string;
  categories: Record<BlogCategoryId, string>;
  featuredLabel: string;
  readGuide: string;
  minRead: (minutes: number) => string;
  updatedLabel: string;
  homeBreadcrumb: string;
  blogBreadcrumb: string;
  breadcrumbAria: string;
  tocHeading: string;
  tocMobileToggle: string;
  quickJumpJobMatch: string;
  quickJumpExample: (roleLabel: string) => string;
  beforeLabel: string;
  afterLabel: string;
  whyItWorksLabel: string;
  calloutLabels: {
    info: string;
    warning: string;
    proof: string;
  };
  walkthroughEyebrow: string;
  walkthroughTemplateLabel: string;
  walkthroughOpenExample: string;
  singleColumnBadge: string;
  twoColumnBadge: string;
  templatesStripHeading: string;
  templatesStripLead: string;
  allTemplatesLink: string;
  examplesStripHeading: string;
  examplesStripLead: string;
  allExamplesLink: string;
  faqHeading: string;
  sidebarCardEyebrow: string;
  sidebarCardHeading: string;
  sidebarCardBody: string;
  sidebarCardPrimaryCta: string;
  sidebarCardSecondaryCta: string;
  bottomCtaEyebrow: string;
  bottomCtaHeading: string;
  bottomCtaBody: string;
  bottomCtaPrimary: string;
  bottomCtaSecondary: string;
  bottomCtaReassure: string;
  hubUtilityHeading: string;
  hubUtilityJobMatchTitle: string;
  hubUtilityJobMatchBody: string;
  hubUtilityJobMatchCta: string;
  hubUtilityTemplatesTitle: string;
  hubUtilityTemplatesBody: string;
  hubUtilityTemplatesCta: string;
  relatedHeading: string;
  emptyFilterMessage: string;
  articleCount: (count: number) => string;
};

export const BLOG_UI_COPY: Record<Locale, BlogUiCopy> = {
  en: {
    hubMetaTitle: "Resume & ATS guides | CV Sapiens blog",
    hubMetaDescription:
      "Practical guides on ATS PDF parseability, honest resume tailoring, international remote applications and role-specific resume examples.",
    eyebrow: "Editorial guides",
    hubHeading: "Practical guides on ATS parsing, honest tailoring and resumes by role",
    hubLead:
      "Every guide here is grounded in how hiring software actually extracts PDFs and compares requirements—with before-and-after edits you can verify yourself, not invented ATS scores.",
    filterAriaLabel: "Filter guides by topic",
    allCategories: "All guides",
    categories: {
      "ats-parsing": "ATS & formatting",
      tailoring: "Tailoring",
      international: "International remote",
      "profession-guides": "By profession",
    },
    featuredLabel: "Featured guide",
    readGuide: "Read guide",
    minRead: (m) => `${m} min read`,
    updatedLabel: "Updated",
    homeBreadcrumb: "Home",
    blogBreadcrumb: "Blog",
    breadcrumbAria: "Breadcrumb",
    tocHeading: "On this page",
    tocMobileToggle: "Jump to a section",
    quickJumpJobMatch: "Check a job description free",
    quickJumpExample: (role) => `Open ${role.toLowerCase()} example`,
    beforeLabel: "Before",
    afterLabel: "After",
    whyItWorksLabel: "Why it works",
    calloutLabels: {
      info: "Key note",
      warning: "Watch out",
      proof: "Tested in CV Sapiens",
    },
    walkthroughEyebrow: "Resume walkthrough",
    walkthroughTemplateLabel: "Template",
    walkthroughOpenExample: "Open full interactive example",
    singleColumnBadge: "Single column",
    twoColumnBadge: "Two columns",
    templatesStripHeading: "Templates verified for this workflow",
    templatesStripLead:
      "Every template below is rendered to PDF in CI and checked with pdf.js across six parseability checks. Free PDF and TXT download included.",
    allTemplatesLink: "Browse all 22 templates",
    examplesStripHeading: "Matching resume examples",
    examplesStripLead:
      "Start from a filled-in resume for a related role and edit every line to match your own work.",
    allExamplesLink: "See all 20 resume examples",
    faqHeading: "Common questions",
    sidebarCardEyebrow: "Free tool",
    sidebarCardHeading: "Check your resume against a real posting",
    sidebarCardBody:
      "See which required terms appear as written, which match as synonyms and which are absent—without fake percentage scores.",
    sidebarCardPrimaryCta: "Check job match free",
    sidebarCardSecondaryCta: "Open resume builder",
    bottomCtaEyebrow: "Start with a real job description",
    bottomCtaHeading: "Check your match or build a clean PDF in minutes",
    bottomCtaBody:
      "Build a base resume with all 22 CI-tested templates and download PDF or TXT free with no card. When you apply to several roles, a one-time $9.90 5-Day Pass unlocks full application kits and human-approved tailoring suggestions.",
    bottomCtaPrimary: "Check job match free",
    bottomCtaSecondary: "Open public builder",
    bottomCtaReassure:
      "No account needed to start in the builder. 5-Day Pass is a one-time payment that does not renew.",
    hubUtilityHeading: "Put these guides into practice",
    hubUtilityJobMatchTitle: "Free deterministic job match checker",
    hubUtilityJobMatchBody:
      "Paste any job description and your resume text to see exact matches, synonyms and keyword-stuffing warnings in seconds.",
    hubUtilityJobMatchCta: "Open job match checker",
    hubUtilityTemplatesTitle: "22 CI-tested resume templates",
    hubUtilityTemplatesBody:
      "Compare single-column and two-column layouts with transparent parseability checks and free PDF and TXT download.",
    hubUtilityTemplatesCta: "Explore all 22 templates",
    relatedHeading: "Continue reading",
    emptyFilterMessage: "No guides in this category yet.",
    articleCount: (count) => (count === 1 ? "1 guide" : `${count} guides`),
  },
  "pt-BR": {
    hubMetaTitle: "Guias de currículo e ATS | Blog CV Sapiens",
    hubMetaDescription:
      "Guias práticos sobre leitura por ATS em PDF, como adaptar currículo à vaga sem inventar experiência, vagas internacionais em inglês e exemplos por profissão.",
    eyebrow: "Guias editoriais",
    hubHeading: "Guias práticos sobre leitura por ATS, adaptação à vaga e currículos por profissão",
    hubLead:
      "Cada guia parte de como sistemas de recrutamento realmente extraem texto de PDFs e comparam requisitos, com exemplos de antes e depois que você pode conferir por conta própria, sem notas percentuais inventadas.",
    filterAriaLabel: "Filtrar guias por tema",
    allCategories: "Todos os guias",
    categories: {
      "ats-parsing": "ATS e formatação",
      tailoring: "Adaptação à vaga",
      international: "Remoto internacional",
      "profession-guides": "Por profissão",
    },
    featuredLabel: "Guia em destaque",
    readGuide: "Ler guia",
    minRead: (m) => `${m} min de leitura`,
    updatedLabel: "Atualizado em",
    homeBreadcrumb: "Início",
    blogBreadcrumb: "Blog",
    breadcrumbAria: "Navegação estrutural",
    tocHeading: "Neste guia",
    tocMobileToggle: "Ir para uma seção",
    quickJumpJobMatch: "Verificar compatibilidade grátis",
    quickJumpExample: (role) => `Ver exemplo de ${role.toLowerCase()}`,
    beforeLabel: "Antes",
    afterLabel: "Depois",
    whyItWorksLabel: "Por que funciona",
    calloutLabels: {
      info: "Ponto importante",
      warning: "Atenção",
      proof: "Testado no CV Sapiens",
    },
    walkthroughEyebrow: "Estrutura comentada",
    walkthroughTemplateLabel: "Modelo",
    walkthroughOpenExample: "Abrir exemplo interativo completo",
    singleColumnBadge: "Coluna única",
    twoColumnBadge: "Duas colunas",
    templatesStripHeading: "Modelos verificados para este caso",
    templatesStripLead:
      "Todos os modelos abaixo são gerados em PDF no CI e validados com pdf.js em seis verificações de leitura por ATS. Download grátis em PDF e TXT.",
    allTemplatesLink: "Ver todos os 22 modelos",
    examplesStripHeading: "Exemplos de currículo relacionados",
    examplesStripLead:
      "Comece a partir de um exemplo preenchido para um cargo parecido e edite cada linha com a sua experiência real.",
    allExamplesLink: "Ver todos os 20 exemplos",
    faqHeading: "Perguntas frequentes",
    sidebarCardEyebrow: "Ferramenta gratuita",
    sidebarCardHeading: "Compare seu currículo com uma vaga real",
    sidebarCardBody:
      "Veja quais requisitos obrigatórios aparecem exatamente como escritos, quais batem como sinônimo e quais ainda não aparecem, sem notas percentuais inventadas.",
    sidebarCardPrimaryCta: "Testar compatibilidade grátis",
    sidebarCardSecondaryCta: "Abrir editor de currículo",
    bottomCtaEyebrow: "Comece pela descrição da vaga",
    bottomCtaHeading: "Teste sua compatibilidade ou gere um PDF limpo em minutos",
    bottomCtaBody:
      "Monte seu currículo base nos 22 modelos testados em CI e baixe PDF ou TXT de graça, sem cartão. Para várias candidaturas, o Passe de 5 dias custa US$ 9,90 em pagamento único sem renovação e libera kits de candidatura e sugestões revisadas por você.",
    bottomCtaPrimary: "Testar compatibilidade grátis",
    bottomCtaSecondary: "Abrir editor público",
    bottomCtaReassure:
      "Não precisa de conta para começar no editor. O Passe de 5 dias não renova automaticamente.",
    hubUtilityHeading: "Coloque os guias em prática",
    hubUtilityJobMatchTitle: "Verificador gratuito de compatibilidade com a vaga",
    hubUtilityJobMatchBody:
      "Cole a descrição da vaga e o texto do seu currículo para ver correspondências exatas, sinônimos e alertas de excesso de palavras-chave.",
    hubUtilityJobMatchCta: "Abrir verificador grátis",
    hubUtilityTemplatesTitle: "22 modelos de currículo testados em CI",
    hubUtilityTemplatesBody:
      "Compare modelos de coluna única e duas colunas com verificações transparentes de leitura por ATS e download grátis em PDF e TXT.",
    hubUtilityTemplatesCta: "Explorar os 22 modelos",
    relatedHeading: "Continue lendo",
    emptyFilterMessage: "Ainda não há guias nesta categoria.",
    articleCount: (count) => (count === 1 ? "1 guia" : `${count} guias`),
  },
  es: {
    hubMetaTitle: "Guías de currículum y ATS | Blog CV Sapiens",
    hubMetaDescription:
      "Guías prácticas sobre lectura por ATS en PDF, cómo adaptar el currículum a cada oferta sin inventar experiencia, puestos remotos en inglés y ejemplos por profesión.",
    eyebrow: "Guías editoriales",
    hubHeading: "Guías prácticas sobre lectura por ATS, adaptación a ofertas y currículums por puesto",
    hubLead:
      "Cada guía explica cómo el software de selección extrae realmente el texto de un PDF y compara requisitos, con ediciones de antes y después comprobables y sin porcentajes inventados.",
    filterAriaLabel: "Filtrar guías por tema",
    allCategories: "Todas las guías",
    categories: {
      "ats-parsing": "ATS y formato",
      tailoring: "Adaptación a ofertas",
      international: "Remoto internacional",
      "profession-guides": "Por profesión",
    },
    featuredLabel: "Guía destacada",
    readGuide: "Leer guía",
    minRead: (m) => `${m} min de lectura`,
    updatedLabel: "Actualizado el",
    homeBreadcrumb: "Inicio",
    blogBreadcrumb: "Blog",
    breadcrumbAria: "Ruta de navegación",
    tocHeading: "En esta guía",
    tocMobileToggle: "Ir a una sección",
    quickJumpJobMatch: "Comprobar encaje gratis",
    quickJumpExample: (role) => `Ver ejemplo de ${role.toLowerCase()}`,
    beforeLabel: "Antes",
    afterLabel: "Después",
    whyItWorksLabel: "Por qué funciona",
    calloutLabels: {
      info: "Nota clave",
      warning: "Ten en cuenta",
      proof: "Probado en CV Sapiens",
    },
    walkthroughEyebrow: "Estructura comentada",
    walkthroughTemplateLabel: "Plantilla",
    walkthroughOpenExample: "Abrir ejemplo interactivo completo",
    singleColumnBadge: "Una columna",
    twoColumnBadge: "Dos columnas",
    templatesStripHeading: "Plantillas verificadas para este caso",
    templatesStripLead:
      "Cada plantilla se genera en PDF en CI y se comprueba con pdf.js en seis controles de lectura por ATS. Descarga gratis en PDF y TXT.",
    allTemplatesLink: "Ver las 22 plantillas",
    examplesStripHeading: "Ejemplos de currículum relacionados",
    examplesStripLead:
      "Parte de un ejemplo completo de un puesto similar y edita cada línea con tu experiencia real.",
    allExamplesLink: "Ver los 20 ejemplos",
    faqHeading: "Preguntas frecuentes",
    sidebarCardEyebrow: "Herramienta gratuita",
    sidebarCardHeading: "Compara tu currículum con una oferta real",
    sidebarCardBody:
      "Comprueba qué requisitos obligatorios aparecen tal cual, cuáles coinciden por sinónimo y cuáles faltan por escribir, sin porcentajes artificiales.",
    sidebarCardPrimaryCta: "Comprobar encaje gratis",
    sidebarCardSecondaryCta: "Abrir editor de currículum",
    bottomCtaEyebrow: "Empieza por la descripción de la oferta",
    bottomCtaHeading: "Comprueba el encaje o genera un PDF limpio en minutos",
    bottomCtaBody:
      "Crea tu currículum base con las 22 plantillas probadas en CI y descarga PDF o TXT gratis, sin tarjeta. Si preparas varias candidaturas, el Pase de 5 días cuesta 9,90 USD en un pago único sin renovación y desbloquea kits de candidatura y sugerencias revisadas por ti.",
    bottomCtaPrimary: "Comprobar encaje gratis",
    bottomCtaSecondary: "Abrir editor público",
    bottomCtaReassure:
      "No hace falta cuenta para empezar en el editor. El Pase de 5 días no se renueva.",
    hubUtilityHeading: "Lleva estas guías a la práctica",
    hubUtilityJobMatchTitle: "Comprobador gratuito de encaje con la oferta",
    hubUtilityJobMatchBody:
      "Pega la descripción de la oferta y el texto de tu currículum para ver coincidencias exactas, sinónimos y avisos por exceso de palabras clave.",
    hubUtilityJobMatchCta: "Abrir comprobador gratis",
    hubUtilityTemplatesTitle: "22 plantillas de currículum probadas en CI",
    hubUtilityTemplatesBody:
      "Compara plantillas de una y dos columnas con comprobaciones transparentes de lectura por ATS y descarga gratis en PDF y TXT.",
    hubUtilityTemplatesCta: "Explorar las 22 plantillas",
    relatedHeading: "Sigue leyendo",
    emptyFilterMessage: "Todavía no hay guías en esta categoría.",
    articleCount: (count) => (count === 1 ? "1 guía" : `${count} guías`),
  },
};

export function formatBlogDate(isoDate: string, locale: Locale): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, (month || 1) - 1, day || 1));
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
