import type { MetadataRoute } from "next";
import {
  LOCALES,
  absoluteUrl,
  buildAllLocalePaths,
  examplesPath,
  type Locale,
} from "../i18n/config";
import type {
  ProfessionCategoryId,
  ProfessionTemplateId,
  ProfessionTemplateMeta,
} from "./types";

export const CATEGORY_LABELS: Record<
  ProfessionCategoryId,
  Record<Locale, string>
> = {
  techDesign: {
    en: "Tech & Design",
    "pt-BR": "Tecnologia e Design",
    es: "Tecnología y Diseño",
  },
  businessFinance: {
    en: "Business & Finance",
    "pt-BR": "Negócios e Finanças",
    es: "Negocios y Finanzas",
  },
  salesMarketing: {
    en: "Sales & Marketing",
    "pt-BR": "Vendas e Marketing",
    es: "Ventas y Marketing",
  },
  healthEducation: {
    en: "Health & Education",
    "pt-BR": "Saúde e Educação",
    es: "Salud y Educación",
  },
  operationsService: {
    en: "Operations & Service",
    "pt-BR": "Operações e Serviços",
    es: "Operaciones y Servicios",
  },
};

export const PROFESSION_CATALOG: readonly ProfessionTemplateMeta[] = [
  {
    id: "softwareEngineer",
    category: "techDesign",
    templateId: "compact",
    colorSchemeId: "corporate-blue",
    slugs: {
      en: "software-engineer",
      "pt-BR": "engenheiro-de-software",
      es: "ingeniero-de-software",
    },
    labels: {
      en: "Software Engineer",
      "pt-BR": "Engenheiro de Software",
      es: "Ingeniero de Software",
    },
    highlights: {
      en: ["TypeScript", "React", "Node.js"],
      "pt-BR": ["TypeScript", "React", "Node.js"],
      es: ["TypeScript", "React", "Node.js"],
    },
    keywords: {
      en: ["developer", "programmer", "full stack", "backend", "frontend", "web", "coding", "swe", "it"],
      "pt-BR": ["desenvolvedor", "programador", "full stack", "backend", "frontend", "ti", "dev", "web"],
      es: ["desarrollador", "programador", "full stack", "backend", "frontend", "ti", "dev", "web"],
    },
  },
  {
    id: "productManager",
    category: "techDesign",
    templateId: "modern",
    colorSchemeId: "navy-professional",
    slugs: {
      en: "product-manager",
      "pt-BR": "product-manager",
      es: "product-manager",
    },
    labels: {
      en: "Product Manager",
      "pt-BR": "Product Manager",
      es: "Product Manager",
    },
    highlights: {
      en: ["Roadmaps", "Discovery", "Analytics"],
      "pt-BR": ["Roadmap", "Discovery", "Métricas"],
      es: ["Roadmap", "Descubrimiento", "Analítica"],
    },
    keywords: {
      en: ["pm", "product owner", "agile", "scrum", "saas", "strategy", "backlog"],
      "pt-BR": ["gerente de produto", "product owner", "po", "agile", "scrum", "saas", "produto"],
      es: ["gerente de producto", "product owner", "po", "agile", "scrum", "saas", "producto"],
    },
  },
  {
    id: "dataAnalyst",
    category: "techDesign",
    templateId: "split",
    colorSchemeId: "slate",
    slugs: {
      en: "data-analyst",
      "pt-BR": "analista-de-dados",
      es: "analista-de-datos",
    },
    labels: {
      en: "Data Analyst",
      "pt-BR": "Analista de Dados",
      es: "Analista de Datos",
    },
    highlights: {
      en: ["SQL", "Python", "Power BI"],
      "pt-BR": ["SQL", "Python", "Power BI"],
      es: ["SQL", "Python", "Power BI"],
    },
    keywords: {
      en: ["bi", "business intelligence", "tableau", "excel", "analytics", "reporting", "data science"],
      "pt-BR": ["bi", "business intelligence", "tableau", "excel", "dados", "relatórios", "métricas"],
      es: ["bi", "business intelligence", "tableau", "excel", "datos", "informes", "métricas"],
    },
  },
  {
    id: "uxDesigner",
    category: "techDesign",
    templateId: "editorial",
    colorSchemeId: "charcoal-elegant",
    slugs: {
      en: "ux-ui-designer",
      "pt-BR": "designer-ux-ui",
      es: "disenador-ux-ui",
    },
    labels: {
      en: "UX/UI Designer",
      "pt-BR": "Designer UX/UI",
      es: "Diseñador UX/UI",
    },
    highlights: {
      en: ["Figma", "User Research", "Design Systems"],
      "pt-BR": ["Figma", "Pesquisa UX", "Design Systems"],
      es: ["Figma", "Investigación UX", "Design Systems"],
    },
    keywords: {
      en: ["product designer", "interface", "wireframes", "prototyping", "usability", "ux", "ui"],
      "pt-BR": ["product designer", "interface", "prototipação", "usabilidade", "ux", "ui"],
      es: ["product designer", "interfaz", "prototipado", "usabilidad", "diseño", "ux", "ui"],
    },
  },
  {
    id: "graphicDesigner",
    category: "techDesign",
    templateId: "poster",
    colorSchemeId: "charcoal-elegant",
    slugs: {
      en: "graphic-designer",
      "pt-BR": "designer-grafico",
      es: "disenador-grafico",
    },
    labels: {
      en: "Graphic Designer",
      "pt-BR": "Designer Gráfico",
      es: "Diseñador Gráfico",
    },
    highlights: {
      en: ["Brand Identity", "Illustrator", "Photoshop"],
      "pt-BR": ["Identidade Visual", "Illustrator", "Photoshop"],
      es: ["Identidad Visual", "Illustrator", "Photoshop"],
    },
    keywords: {
      en: ["branding", "visual", "creative", "indesign", "layout", "typography", "art director"],
      "pt-BR": ["branding", "visual", "criativo", "indesign", "direção de arte", "social media"],
      es: ["branding", "visual", "creativo", "indesign", "dirección de arte", "maquetación", "diseño"],
    },
  },
  {
    id: "projectManager",
    category: "businessFinance",
    templateId: "timeline",
    colorSchemeId: "navy-professional",
    slugs: {
      en: "project-manager",
      "pt-BR": "gerente-de-projetos",
      es: "gestor-de-proyectos",
    },
    labels: {
      en: "Project Manager",
      "pt-BR": "Gerente de Projetos",
      es: "Gestor de Proyectos",
    },
    highlights: {
      en: ["Agile & Scrum", "Risk Planning", "Stakeholders"],
      "pt-BR": ["Agile e Scrum", "Cronogramas", "Stakeholders"],
      es: ["Agile y Scrum", "Planificación", "Stakeholders"],
    },
    keywords: {
      en: ["pmp", "delivery", "scrum master", "jira", "budgets", "program manager", "pmo"],
      "pt-BR": ["pmp", "scrum master", "jira", "orçamento", "entregas", "pmo"],
      es: ["pmp", "scrum master", "jira", "presupuesto", "entregas", "pmo"],
    },
  },
  {
    id: "accountant",
    category: "businessFinance",
    templateId: "classic",
    colorSchemeId: "charcoal-elegant",
    slugs: {
      en: "accountant",
      "pt-BR": "contador",
      es: "contable",
    },
    labels: {
      en: "Accountant",
      "pt-BR": "Contador",
      es: "Contable",
    },
    highlights: {
      en: ["Financial Reporting", "Tax Compliance", "Auditing"],
      "pt-BR": ["Fechamento Contábil", "Fiscal", "Auditoria"],
      es: ["Cierre Contable", "Impuestos", "Auditoría"],
    },
    keywords: {
      en: ["cpa", "bookkeeper", "ledger", "gaap", "quickbooks", "reconciliation", "tax"],
      "pt-BR": ["contabilidade", "balanço", "impostos", "conciliação", "erp", "tributário"],
      es: ["contador", "contabilidad", "balances", "impuestos", "conciliación", "erp"],
    },
  },
  {
    id: "financialAnalyst",
    category: "businessFinance",
    templateId: "executive",
    colorSchemeId: "navy-professional",
    slugs: {
      en: "financial-analyst",
      "pt-BR": "analista-financeiro",
      es: "analista-financiero",
    },
    labels: {
      en: "Financial Analyst",
      "pt-BR": "Analista Financeiro",
      es: "Analista Financiero",
    },
    highlights: {
      en: ["FP&A", "Forecasting", "Excel Modeling"],
      "pt-BR": ["FP&A", "Orçamento", "Modelagem Excel"],
      es: ["FP&A", "Presupuestos", "Modelado Excel"],
    },
    keywords: {
      en: ["finance", "budgeting", "valuation", "variance", "banking", "investment", "cash flow"],
      "pt-BR": ["finanças", "fluxo de caixa", "dre", "planejamento financeiro", "investimentos"],
      es: ["finanzas", "flujo de caja", "planificación financiera", "banca", "inversiones"],
    },
  },
  {
    id: "humanResources",
    category: "businessFinance",
    templateId: "sidebar",
    colorSchemeId: "plum",
    slugs: {
      en: "human-resources-specialist",
      "pt-BR": "analista-de-recursos-humanos",
      es: "especialista-en-recursos-humanos",
    },
    labels: {
      en: "Human Resources Specialist",
      "pt-BR": "Analista de Recursos Humanos",
      es: "Especialista en Recursos Humanos",
    },
    highlights: {
      en: ["Recruiting", "Onboarding", "People Ops"],
      "pt-BR": ["Recrutamento", "Onboarding", "Gente e Gestão"],
      es: ["Selección", "Onboarding", "Gestión de Talento"],
    },
    keywords: {
      en: ["hr", "recruiter", "talent acquisition", "benefits", "employee relations", "people"],
      "pt-BR": ["rh", "recrutador", "seleção", "benefícios", "dp", "departamento pessoal", "talentos"],
      es: ["rrhh", "reclutador", "talento", "beneficios", "nómina", "personas"],
    },
  },
  {
    id: "digitalMarketing",
    category: "salesMarketing",
    templateId: "slant",
    colorSchemeId: "warm-terracotta",
    slugs: {
      en: "digital-marketing-specialist",
      "pt-BR": "analista-de-marketing-digital",
      es: "especialista-en-marketing-digital",
    },
    labels: {
      en: "Digital Marketing Specialist",
      "pt-BR": "Analista de Marketing Digital",
      es: "Especialista en Marketing Digital",
    },
    highlights: {
      en: ["Paid Ads", "SEO & Content", "Conversion"],
      "pt-BR": ["Tráfego Pago", "SEO e Conteúdo", "Conversão"],
      es: ["Publicidad Digital", "SEO y Contenido", "Conversión"],
    },
    keywords: {
      en: ["growth", "google ads", "meta ads", "social media", "email marketing", "campaigns"],
      "pt-BR": ["growth", "google ads", "meta ads", "redes sociais", "campanhas", "inbound"],
      es: ["growth", "google ads", "meta ads", "redes sociales", "campañas", "inbound"],
    },
  },
  {
    id: "salesRepresentative",
    category: "salesMarketing",
    templateId: "modern",
    colorSchemeId: "corporate-blue",
    slugs: {
      en: "sales-representative",
      "pt-BR": "executivo-de-vendas",
      es: "representante-de-ventas",
    },
    labels: {
      en: "Sales Representative",
      "pt-BR": "Executivo de Vendas",
      es: "Representante de Ventas",
    },
    highlights: {
      en: ["B2B Pipeline", "Negotiation", "CRM"],
      "pt-BR": ["Vendas B2B", "Negociação", "CRM"],
      es: ["Ventas B2B", "Negociación", "CRM"],
    },
    keywords: {
      en: ["account executive", "sdr", "bdr", "closing", "salesforce", "hubspot", "revenue", "commercial"],
      "pt-BR": ["vendedor", "comercial", "sdr", "bdr", "prospecção", "fechamento", "salesforce"],
      es: ["comercial", "vendedor", "sdr", "bdr", "prospección", "cierre", "salesforce"],
    },
  },
  {
    id: "customerSuccess",
    category: "salesMarketing",
    templateId: "slant",
    colorSchemeId: "navy-professional",
    slugs: {
      en: "customer-success-manager",
      "pt-BR": "gerente-de-sucesso-do-cliente",
      es: "customer-success-manager",
    },
    labels: {
      en: "Customer Success Manager",
      "pt-BR": "Gerente de Sucesso do Cliente",
      es: "Customer Success Manager",
    },
    highlights: {
      en: ["Onboarding", "Renewals", "Retention"],
      "pt-BR": ["Onboarding", "Renovações", "Retenção"],
      es: ["Onboarding", "Renovaciones", "Retención"],
    },
    keywords: {
      en: ["csm", "account manager", "churn", "upsell", "saas", "hubspot", "client retention"],
      "pt-BR": ["cs", "sucesso do cliente", "churn", "expansão", "carteira", "saas", "contas"],
      es: ["cs", "éxito del cliente", "churn", "retención", "cuentas", "saas", "fidelización"],
    },
  },
  {
    id: "customerService",
    category: "salesMarketing",
    templateId: "sidebar",
    colorSchemeId: "soft-teal",
    slugs: {
      en: "customer-service-representative",
      "pt-BR": "atendimento-ao-cliente",
      es: "atencion-al-cliente",
    },
    labels: {
      en: "Customer Service Representative",
      "pt-BR": "Especialista em Atendimento ao Cliente",
      es: "Especialista en Atención al Cliente",
    },
    highlights: {
      en: ["Omnichannel Support", "Zendesk", "CSAT"],
      "pt-BR": ["Atendimento Omnichannel", "Zendesk", "CSAT"],
      es: ["Soporte Omnicanal", "Zendesk", "CSAT"],
    },
    keywords: {
      en: ["support", "help desk", "call center", "tickets", "chat", "resolution", "client care"],
      "pt-BR": ["suporte", "sac", "chamados", "chat", "atendente", "relacionamento"],
      es: ["soporte", "call center", "tickets", "chat", "resolución", "servicio al cliente"],
    },
  },
  {
    id: "nurse",
    category: "healthEducation",
    templateId: "sidebar",
    colorSchemeId: "forest-green",
    slugs: {
      en: "nurse",
      "pt-BR": "enfermeiro",
      es: "enfermero",
    },
    labels: {
      en: "Registered Nurse",
      "pt-BR": "Enfermeiro",
      es: "Enfermero",
    },
    highlights: {
      en: ["Patient Care", "Triage", "EHR Charts"],
      "pt-BR": ["Cuidado ao Paciente", "Triagem", "Prontuário"],
      es: ["Cuidado al Paciente", "Triaje", "Historia Clínica"],
    },
    keywords: {
      en: ["rn", "nursing", "hospital", "clinical", "healthcare", "icu", "medical"],
      "pt-BR": ["enfermagem", "enfermeira", "hospital", "clínica", "saúde", "uti", "coren"],
      es: ["enfermería", "enfermera", "hospital", "clínica", "salud", "uci", "sanitario"],
    },
  },
  {
    id: "medicalAssistant",
    category: "healthEducation",
    templateId: "modern",
    colorSchemeId: "soft-teal",
    slugs: {
      en: "medical-assistant",
      "pt-BR": "tecnico-de-enfermagem",
      es: "auxiliar-de-clinica",
    },
    labels: {
      en: "Medical Assistant",
      "pt-BR": "Técnico de Enfermagem e Apoio Clínico",
      es: "Auxiliar de Clínica",
    },
    highlights: {
      en: ["Vital Signs", "Patient Intake", "Scheduling"],
      "pt-BR": ["Sinais Vitais", "Acolhimento", "Agendamento"],
      es: ["Signos Vitales", "Recepción Clínica", "Citas"],
    },
    keywords: {
      en: ["clinic", "healthcare", "phlebotomy", "vitals", "ehr", "front desk", "doctor office"],
      "pt-BR": ["clínica", "saúde", "consultório", "triagem", "exames", "auxiliar"],
      es: ["clínica", "salud", "consultorio", "asistente médico", "triaje", "sanidad"],
    },
  },
  {
    id: "teacher",
    category: "healthEducation",
    templateId: "classic",
    colorSchemeId: "burgundy",
    slugs: {
      en: "teacher",
      "pt-BR": "professor",
      es: "profesor",
    },
    labels: {
      en: "Teacher",
      "pt-BR": "Professor",
      es: "Profesor",
    },
    highlights: {
      en: ["Lesson Planning", "Classroom Leadership", "Assessment"],
      "pt-BR": ["Planejamento de Aulas", "Didática", "Avaliação"],
      es: ["Planificación Docente", "Aula", "Evaluación"],
    },
    keywords: {
      en: ["educator", "school", "tutor", "curriculum", "elementary", "high school", "teaching"],
      "pt-BR": ["professora", "educação", "escola", "ensino", "pedagogia", "docente", "aulas"],
      es: ["profesora", "docente", "maestro", "educación", "escuela", "enseñanza", "clases"],
    },
  },
  {
    id: "administrativeAssistant",
    category: "operationsService",
    templateId: "classic",
    colorSchemeId: "classic-white",
    slugs: {
      en: "administrative-assistant",
      "pt-BR": "assistente-administrativo",
      es: "asistente-administrativo",
    },
    labels: {
      en: "Administrative Assistant",
      "pt-BR": "Assistente Administrativo",
      es: "Asistente Administrativo",
    },
    highlights: {
      en: ["Scheduling", "Office Operations", "Spreadsheets"],
      "pt-BR": ["Agendas", "Rotinas de Escritório", "Planilhas"],
      es: ["Agenda", "Gestión de Oficina", "Hojas de Cálculo"],
    },
    keywords: {
      en: ["office", "executive assistant", "receptionist", "clerk", "coordination", "admin", "calendar"],
      "pt-BR": ["escritório", "secretária", "recepção", "administrativo", "auxiliar", "agenda"],
      es: ["oficina", "secretaria", "recepción", "administración", "auxiliar", "coordinación"],
    },
  },
  {
    id: "operationsManager",
    category: "operationsService",
    templateId: "banner",
    colorSchemeId: "slate",
    slugs: {
      en: "operations-manager",
      "pt-BR": "gerente-de-operacoes",
      es: "responsable-de-operaciones",
    },
    labels: {
      en: "Operations Manager",
      "pt-BR": "Gerente de Operações",
      es: "Responsable de Operaciones",
    },
    highlights: {
      en: ["Process Improvement", "Team Leadership", "KPIs"],
      "pt-BR": ["Melhoria de Processos", "Liderança", "KPIs"],
      es: ["Mejora de Procesos", "Liderazgo", "KPIs"],
    },
    keywords: {
      en: ["ops", "lean", "efficiency", "vendors", "budget", "management", "workflow"],
      "pt-BR": ["operações", "processos", "gestão", "fornecedores", "produtividade", "lean"],
      es: ["operaciones", "procesos", "gestión", "proveedores", "productividad", "lean"],
    },
  },
  {
    id: "logisticsCoordinator",
    category: "operationsService",
    templateId: "timeline",
    colorSchemeId: "slate",
    slugs: {
      en: "logistics-coordinator",
      "pt-BR": "coordenador-de-logistica",
      es: "coordinador-de-logistica",
    },
    labels: {
      en: "Logistics & Supply Chain Coordinator",
      "pt-BR": "Coordenador de Logística",
      es: "Coordinador de Logística",
    },
    highlights: {
      en: ["Inventory Control", "Freight & Carriers", "ERP"],
      "pt-BR": ["Controle de Estoque", "Fretes", "ERP"],
      es: ["Control de Inventario", "Transporte", "ERP"],
    },
    keywords: {
      en: ["supply chain", "warehouse", "shipping", "procurement", "distribution", "inventory"],
      "pt-BR": ["logística", "estoque", "armazém", "transporte", "suprimentos", "distribuição"],
      es: ["logística", "almacén", "envíos", "compras", "distribución", "cadena de suministro"],
    },
  },
  {
    id: "hospitalityManager",
    category: "operationsService",
    templateId: "duo",
    colorSchemeId: "warm-terracotta",
    slugs: {
      en: "hospitality-manager",
      "pt-BR": "gerente-de-hotelaria",
      es: "gerente-de-hosteleria",
    },
    labels: {
      en: "Hospitality & Restaurant Manager",
      "pt-BR": "Gerente de Hotelaria e Restaurante",
      es: "Gerente de Hostelería y Restaurante",
    },
    highlights: {
      en: ["Guest Experience", "Staff Scheduling", "Cost Control"],
      "pt-BR": ["Experiência do Cliente", "Escalas", "Controle de Custos"],
      es: ["Experiencia del Cliente", "Turnos", "Control de Costes"],
    },
    keywords: {
      en: ["hotel", "restaurant", "food service", "front desk", "events", "hospitality", "bar"],
      "pt-BR": ["hotel", "restaurante", "gastronomia", "eventos", "atendimento", "hotelaria"],
      es: ["hotel", "restaurante", "hostelería", "eventos", "recepción", "gastronomía"],
    },
  },
] as const;

export function getAllExamples(): readonly ProfessionTemplateMeta[] {
  return PROFESSION_CATALOG;
}

export function getExampleById(
  id: string,
): ProfessionTemplateMeta | undefined {
  return PROFESSION_CATALOG.find((item) => item.id === id);
}

export function getExampleBySlug(
  locale: Locale,
  slug: string,
): ProfessionTemplateMeta | undefined {
  return PROFESSION_CATALOG.find((item) => item.slugs[locale] === slug);
}

export function getExampleAlternatePaths(
  id?: ProfessionTemplateId,
): Record<Locale, string> {
  if (!id) {
    return buildAllLocalePaths((locale) => examplesPath(locale));
  }
  const meta = getExampleById(id);
  return buildAllLocalePaths((locale) =>
    examplesPath(locale, meta?.slugs[locale]),
  );
}

export function getRelatedExamples(
  current: ProfessionTemplateMeta,
  count = 4,
): ProfessionTemplateMeta[] {
  const sameCategory = PROFESSION_CATALOG.filter(
    (item) => item.id !== current.id && item.category === current.category,
  );
  const others = PROFESSION_CATALOG.filter(
    (item) => item.id !== current.id && item.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterProfessions(
  query: string,
  locale: Locale,
  category: ProfessionCategoryId | "all" = "all",
): ProfessionTemplateMeta[] {
  const normalizedQuery = normalizeSearchText(query);
  const tokens = normalizedQuery
    ? normalizedQuery.split(/\s+/).filter(Boolean)
    : [];

  const scoped =
    category === "all"
      ? PROFESSION_CATALOG
      : PROFESSION_CATALOG.filter((item) => item.category === category);

  if (tokens.length === 0) {
    return [...scoped];
  }

  const ranked: Array<{ item: ProfessionTemplateMeta; score: number }> = [];

  for (const item of scoped) {
    const primaryLabel = normalizeSearchText(item.labels[locale]);
    const allLabels = Object.values(item.labels)
      .map(normalizeSearchText)
      .join(" ");
    const allHighlights = Object.values(item.highlights)
      .flat()
      .map(normalizeSearchText)
      .join(" ");
    const allKeywords = Object.values(item.keywords)
      .flat()
      .map(normalizeSearchText)
      .join(" ");
    const haystack = `${allLabels} ${allHighlights} ${allKeywords}`;

    if (!tokens.every((token) => haystack.includes(token))) {
      continue;
    }

    let score = 1;
    if (primaryLabel.startsWith(normalizedQuery)) {
      score = 4;
    } else if (primaryLabel.includes(normalizedQuery)) {
      score = 3;
    } else if (tokens.every((token) => primaryLabel.includes(token))) {
      score = 2;
    }
    ranked.push({ item, score });
  }

  return ranked.sort((a, b) => b.score - a.score).map((entry) => entry.item);
}

/**
 * Sitemap entries for the Resume Examples hub and all 20 profession example pages across EN, PT-BR, and ES.
 */
export function getExampleSitemapEntries(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  const entries: MetadataRoute.Sitemap = [];

  const hubAlternates = getExampleAlternatePaths();
  const hubLanguages = {
    en: absoluteUrl(hubAlternates.en),
    "pt-BR": absoluteUrl(hubAlternates["pt-BR"]),
    es: absoluteUrl(hubAlternates.es),
    "x-default": absoluteUrl(hubAlternates.en),
  };

  for (const locale of LOCALES) {
    entries.push({
      url: absoluteUrl(examplesPath(locale)),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: hubLanguages },
    });
  }

  for (const profession of PROFESSION_CATALOG) {
    const alts = getExampleAlternatePaths(profession.id);
    const languages = {
      en: absoluteUrl(alts.en),
      "pt-BR": absoluteUrl(alts["pt-BR"]),
      es: absoluteUrl(alts.es),
      "x-default": absoluteUrl(alts.en),
    };

    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(examplesPath(locale, profession.slugs[locale])),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}
