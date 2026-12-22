import {
  examplesPath,
  templatesPath,
  type Locale,
} from "../i18n/config";
import type { RelatedExampleId, RelatedTemplateId } from "./types";

export const BUILDER_URL = "https://app.cvsapiens.com/builder";

export type TemplateLinkMeta = {
  id: RelatedTemplateId;
  name: string;
  layout: "single-column" | "two-column";
  tagline: Record<Locale, string>;
};

export type ExampleLinkMeta = {
  id: RelatedExampleId;
  slugs: Record<Locale, string>;
  labels: Record<Locale, string>;
};

export const TEMPLATE_LINK_META: Record<RelatedTemplateId, TemplateLinkMeta> = {
  classic: {
    id: "classic",
    name: "Classic",
    layout: "single-column",
    tagline: {
      en: "Centred serif header, single column",
      "pt-BR": "Cabeçalho serifado centralizado, coluna única",
      es: "Encabezado serif centrado, una columna",
    },
  },
  modern: {
    id: "modern",
    name: "Modern",
    layout: "single-column",
    tagline: {
      en: "Clean sans-serif header with ruled sections",
      "pt-BR": "Cabeçalho sem serifa limpo com seções delimitadas",
      es: "Encabezado sin serifa limpio con líneas de sección",
    },
  },
  compact: {
    id: "compact",
    name: "Compact",
    layout: "single-column",
    tagline: {
      en: "Dense single-column layout built for one page",
      "pt-BR": "Coluna única compacta pensada para uma página",
      es: "Una columna compacta pensada para una página",
    },
  },
  slant: {
    id: "slant",
    name: "Slant",
    layout: "single-column",
    tagline: {
      en: "Angled header band with single-column body",
      "pt-BR": "Faixa diagonal no topo com corpo em coluna única",
      es: "Banda diagonal superior con cuerpo en una columna",
    },
  },
  banner: {
    id: "banner",
    name: "Banner",
    layout: "single-column",
    tagline: {
      en: "Full-width header banner, single column",
      "pt-BR": "Faixa ampla no cabeçalho, coluna única",
      es: "Banda superior de ancho completo, una columna",
    },
  },
  sidebar: {
    id: "sidebar",
    name: "Sidebar",
    layout: "two-column",
    tagline: {
      en: "Left sidebar for skills and contact details",
      "pt-BR": "Barra lateral esquerda para habilidades e contato",
      es: "Columna lateral izquierda para habilidades y contacto",
    },
  },
  timeline: {
    id: "timeline",
    name: "Timeline",
    layout: "single-column",
    tagline: {
      en: "Dates column alongside a single-column career track",
      "pt-BR": "Coluna de datas ao lado do histórico em coluna única",
      es: "Columna de fechas junto a la trayectoria en una columna",
    },
  },
  executive: {
    id: "executive",
    name: "Executive",
    layout: "single-column",
    tagline: {
      en: "Formal serif typography for senior and clinical roles",
      "pt-BR": "Tipografia serifada formal para cargos sêniores e clínicos",
      es: "Tipografía serif formal para puestos sénior y clínicos",
    },
  },
  solo: {
    id: "solo",
    name: "Solo",
    layout: "single-column",
    tagline: {
      en: "Minimal single column focused on readable bullets",
      "pt-BR": "Coluna única minimalista focada nos tópicos",
      es: "Una columna minimalista centrada en los logros",
    },
  },
  editorial: {
    id: "editorial",
    name: "Editorial",
    layout: "single-column",
    tagline: {
      en: "Side headings paired with a spacious prose column",
      "pt-BR": "Títulos laterais com coluna principal espaçosa",
      es: "Títulos laterales con columna principal amplia",
    },
  },
  index: {
    id: "index",
    name: "Index",
    layout: "single-column",
    tagline: {
      en: "Numbered sections for structured technical scans",
      "pt-BR": "Seções numeradas para leitura técnica estruturada",
      es: "Secciones numeradas para lectura técnica rápida",
    },
  },
  split: {
    id: "split",
    name: "Split",
    layout: "two-column",
    tagline: {
      en: "Right-hand summary rail with main work column",
      "pt-BR": "Coluna lateral direita para habilidades e resumo",
      es: "Columna lateral derecha para habilidades y resumen",
    },
  },
  duo: {
    id: "duo",
    name: "Duo",
    layout: "two-column",
    tagline: {
      en: "Two-tone sidebar paired with clear experience blocks",
      "pt-BR": "Barra lateral contrastante com experiência em destaque",
      es: "Columna lateral contrastada con experiencia clara",
    },
  },
};

export const EXAMPLE_LINK_META: Record<RelatedExampleId, ExampleLinkMeta> = {
  softwareEngineer: {
    id: "softwareEngineer",
    slugs: {
      en: "software-engineer",
      "pt-BR": "engenheiro-de-software",
      es: "ingeniero-de-software",
    },
    labels: {
      en: "Software engineer",
      "pt-BR": "Engenheiro de software",
      es: "Ingeniero de software",
    },
  },
  customerService: {
    id: "customerService",
    slugs: {
      en: "customer-service-representative",
      "pt-BR": "atendimento-ao-cliente",
      es: "atencion-al-cliente",
    },
    labels: {
      en: "Customer service representative",
      "pt-BR": "Especialista em atendimento ao cliente",
      es: "Especialista en atención al cliente",
    },
  },
  customerSuccess: {
    id: "customerSuccess",
    slugs: {
      en: "customer-success-manager",
      "pt-BR": "gerente-de-sucesso-do-cliente",
      es: "customer-success-manager",
    },
    labels: {
      en: "Customer success manager",
      "pt-BR": "Gerente de sucesso do cliente",
      es: "Customer success manager",
    },
  },
  nurse: {
    id: "nurse",
    slugs: {
      en: "nurse",
      "pt-BR": "enfermeiro",
      es: "enfermero",
    },
    labels: {
      en: "Registered nurse",
      "pt-BR": "Enfermeiro",
      es: "Enfermero",
    },
  },
  salesRepresentative: {
    id: "salesRepresentative",
    slugs: {
      en: "sales-representative",
      "pt-BR": "executivo-de-vendas",
      es: "representante-de-ventas",
    },
    labels: {
      en: "Sales representative",
      "pt-BR": "Executivo de vendas",
      es: "Representante de ventas",
    },
  },
  administrativeAssistant: {
    id: "administrativeAssistant",
    slugs: {
      en: "administrative-assistant",
      "pt-BR": "assistente-administrativo",
      es: "asistente-administrativo",
    },
    labels: {
      en: "Administrative assistant",
      "pt-BR": "Assistente administrativo",
      es: "Asistente administrativo",
    },
  },
  dataAnalyst: {
    id: "dataAnalyst",
    slugs: {
      en: "data-analyst",
      "pt-BR": "analista-de-dados",
      es: "analista-de-datos",
    },
    labels: {
      en: "Data analyst",
      "pt-BR": "Analista de dados",
      es: "Analista de datos",
    },
  },
  productManager: {
    id: "productManager",
    slugs: {
      en: "product-manager",
      "pt-BR": "product-manager",
      es: "product-manager",
    },
    labels: {
      en: "Product manager",
      "pt-BR": "Product manager",
      es: "Product manager",
    },
  },
  medicalAssistant: {
    id: "medicalAssistant",
    slugs: {
      en: "medical-assistant",
      "pt-BR": "tecnico-de-enfermagem",
      es: "auxiliar-de-clinica",
    },
    labels: {
      en: "Medical assistant",
      "pt-BR": "Técnico de enfermagem e apoio clínico",
      es: "Auxiliar de clínica",
    },
  },
};

export function templateHref(locale: Locale, id: RelatedTemplateId): string {
  return templatesPath(locale, id);
}

export function exampleHref(locale: Locale, id: RelatedExampleId): string {
  return examplesPath(locale, EXAMPLE_LINK_META[id].slugs[locale]);
}

export function getTemplateMeta(id: RelatedTemplateId): TemplateLinkMeta {
  return TEMPLATE_LINK_META[id];
}

export function getExampleMeta(id: RelatedExampleId): ExampleLinkMeta {
  return EXAMPLE_LINK_META[id];
}
