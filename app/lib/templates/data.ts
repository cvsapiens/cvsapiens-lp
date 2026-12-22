import type { MetadataRoute } from "next";
import {
  LOCALES,
  absoluteUrl,
  buildAllLocalePaths,
  templatesPath,
  type Locale,
} from "../i18n/config";
import type {
  ParseabilityCheckId,
  ResumeTemplateSpec,
  ResumeTemplateStyle,
} from "./types";

const BASE_STYLE: ResumeTemplateStyle = {
  margin: 36,
  sectionGap: 1.4,
  header: {
    placement: "page",
    align: "left",
    nameScale: 2.6,
    nameWeight: 700,
    nameColor: "text",
    titleColor: "accent",
    rule: "none",
  },
  heading: {
    variant: "line",
    uppercase: true,
    scale: 1,
    weight: 700,
    tracking: 0.06,
    color: "accent",
  },
  entry: { dates: "right", organization: "below" },
  skills: "chips",
  skillLevel: "dots",
};

function style(overrides: {
  margin?: number;
  sectionGap?: number;
  header?: Partial<ResumeTemplateStyle["header"]>;
  heading?: Partial<ResumeTemplateStyle["heading"]>;
  entry?: Partial<ResumeTemplateStyle["entry"]>;
  skills?: ResumeTemplateStyle["skills"];
  skillLevel?: ResumeTemplateStyle["skillLevel"];
  summary?: ResumeTemplateStyle["summary"];
  display?: ResumeTemplateStyle["display"];
  decor?: ResumeTemplateStyle["decor"];
  sidebar?: ResumeTemplateStyle["sidebar"];
}): ResumeTemplateStyle {
  return {
    ...BASE_STYLE,
    ...overrides,
    header: { ...BASE_STYLE.header, ...overrides.header },
    heading: { ...BASE_STYLE.heading, ...overrides.heading },
    entry: { ...BASE_STYLE.entry, ...overrides.entry },
  };
}

const ALL_CHECKS_PASSED: Record<ParseabilityCheckId, boolean> = {
  roundTrip: true,
  glyphs: true,
  datesOnOneLine: true,
  visibleUrls: true,
  fileSize: true,
  repeatedText: true,
};

export const PARSEABILITY_CHECK_IDS: readonly ParseabilityCheckId[] = [
  "roundTrip",
  "glyphs",
  "datesOnOneLine",
  "visibleUrls",
  "fileSize",
  "repeatedText",
] as const;

export const RESUME_TEMPLATES: readonly ResumeTemplateSpec[] = [
  {
    id: "classic",
    name: "Classic",
    layout: "single-column",
    styleGroup: "classic",
    defaultColorSchemeId: "charcoal-elegant",
    fonts: ["Lora", "Libre Baskerville", "EB Garamond", "Merriweather"],
    style: style({
      margin: 40,
      header: { align: "center", nameScale: 2.5, titleColor: "muted" },
      heading: { variant: "underline", scale: 1.05 },
      entry: { organizationItalic: true },
      skills: "inline",
    }),
    shortDescription: {
      en: "Centred serif header and ruled section titles, the career-office standard.",
      "pt-BR": "Cabeçalho serifado centralizado com títulos sublinhados, o padrão tradicional de carreira.",
      es: "Encabezado serif centrado y títulos con línea inferior, el estándar clásico de carrera.",
    },
    longDescription: {
      en: "Classic keeps every section in one clean vertical reading order with generous 40 pt page margins, centred name and contact line, italic company names, and inline skills separated by middots. It reads effortlessly in both human review and hiring-software text extraction.",
      "pt-BR": "O Classic organiza todas as seções em uma única coluna com margens equilibradas, nome centralizado, empresas em itálico e habilidades em linha contínua. Funciona bem tanto na leitura humana quanto na extração de texto por sistemas ATS.",
      es: "Classic mantiene cada sección en una sola columna de lectura vertical, con márgenes amplios, nombre centrado, empresas en cursiva y habilidades en línea. Facilita tanto la revisión humana como la extracción de texto por sistemas ATS.",
    },
    bestForSummary: {
      en: "Accounting, education, administration, legal, and traditional corporate hiring.",
      "pt-BR": "Contabilidade, educação, rotinas administrativas, jurídico e empresas tradicionais.",
      es: "Contabilidad, docencia, administración, sector jurídico y empresas tradicionales.",
    },
    recommendedProfessions: ["accountant", "teacher", "administrativeAssistant"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "modern",
    name: "Modern",
    layout: "single-column",
    styleGroup: "clean",
    defaultColorSchemeId: "navy-professional",
    fonts: ["Inter", "DM Sans", "Figtree", "Source Sans 3"],
    style: style({
      header: { nameScale: 2.8 },
      skills: "chips",
    }),
    shortDescription: {
      en: "Large left-aligned name and small capitals that run into a crisp rule.",
      "pt-BR": "Nome grande alinhado à esquerda e títulos em caixa alta que seguem em uma linha fina.",
      es: "Nombre amplio alineado a la izquierda y títulos en mayúsculas que continúan con una línea.",
    },
    longDescription: {
      en: "Modern pairs a confident left-aligned sans-serif header with uppercase section titles that extend into a subtle horizontal rule. Skills sit in clean pill chips so technical tools and domain strengths can be scanned in seconds.",
      "pt-BR": "O Modern combina um cabeçalho sem serifa alinhado à esquerda com títulos de seção que se prolongam em uma linha sutil. As habilidades aparecem em etiquetas limpas para facilitar a leitura rápida de ferramentas e competências.",
      es: "Modern combina un encabezado sin serifa alineado a la izquierda con títulos de sección seguidos de una línea horizontal sutil. Las habilidades se muestran en etiquetas limpias para que herramientas y competencias destaquen de un vistazo.",
    },
    bestForSummary: {
      en: "Product management, sales, healthcare support, and cross-functional business roles.",
      "pt-BR": "Produto, vendas B2B, apoio clínico e cargos corporativos multidisciplinares.",
      es: "Producto, ventas B2B, apoyo clínico y puestos corporativos transversales.",
    },
    recommendedProfessions: ["productManager", "salesRepresentative", "medicalAssistant"],
    parseability: {
      checks: ALL_CHECKS_PASSED,
      cautionNote: {
        en: "Keep body text at standard sizes (10–14 pt); CI flags minor word clipping only at extreme 18 pt sizing.",
        "pt-BR": "Mantenha o corpo de texto nos tamanhos usuais (10–14 pt); nos testes de CI, tamanhos extremos como 18 pt podem cortar palavras isoladas.",
        es: "Mantén el texto en tamaños habituales (10–14 pt); las pruebas de CI solo muestran pérdida puntual en tamaños extremos de 18 pt.",
      },
    },
  },
  {
    id: "sidebar",
    name: "Sidebar",
    layout: "left-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "forest-green",
    fonts: ["Work Sans", "Inter", "Karla", "Open Sans"],
    style: style({
      margin: 32,
      header: { nameScale: 2.5 },
      heading: { variant: "underline", uppercase: false, scale: 1.3, weight: 600, tracking: 0 },
      skillLevel: "bars",
      sidebar: { width: 32, fill: "tint", holdsContact: true },
    }),
    shortDescription: {
      en: "Contact, skills and languages in a tinted column beside the experience.",
      "pt-BR": "Contato, habilidades e idiomas em uma coluna lateral suave ao lado da experiência.",
      es: "Contacto, habilidades e idiomas en una columna lateral suave junto a la experiencia.",
    },
    longDescription: {
      en: "Sidebar separates reference details—contact info, skills, and languages—into a soft 32% left wash so your summary, employment history, and education keep full breathing room on the right without wasting page height.",
      "pt-BR": "O Sidebar organiza contato, habilidades e idiomas em uma coluna lateral de 32% com fundo suave, deixando a coluna principal livre para o resumo, a experiência profissional e a formação ocuparem menos páginas.",
      es: "Sidebar agrupa contacto, habilidades e idiomas en una columna izquierda del 32 % con fondo suave, dejando espacio limpio a la derecha para tu perfil, experiencia laboral y formación.",
    },
    bestForSummary: {
      en: "Nursing, human resources, customer service, and roles with dense skill or credential lists.",
      "pt-BR": "Enfermagem, recursos humanos, atendimento ao cliente e áreas com muitas habilidades ou certificações.",
      es: "Enfermería, recursos humanos, atención al cliente y puestos con varias certificaciones o habilidades.",
    },
    recommendedProfessions: ["nurse", "humanResources", "customerService"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "compact",
    name: "Compact",
    layout: "single-column",
    styleGroup: "clean",
    defaultColorSchemeId: "corporate-blue",
    fonts: ["Source Sans 3", "IBM Plex Sans", "Roboto", "Open Sans"],
    style: style({
      margin: 28,
      sectionGap: 1,
      header: { align: "center", nameScale: 2.3, titleColor: "muted" },
      heading: { variant: "underline", scale: 1, tracking: 0.04, color: "text" },
      entry: { organization: "inline" },
      skills: "inline",
    }),
    shortDescription: {
      en: "Dense one-page layout with one-line entries, the format engineers share.",
      "pt-BR": "Layout compacto de uma página com cargo e empresa na mesma linha, muito usado em tecnologia.",
      es: "Diseño compacto de una página con puesto y empresa en una línea, habitual en perfiles técnicos.",
    },
    longDescription: {
      en: "Compact trims outer margins to 28 pt, tightens section spacing, and puts role title, company, and dates on a single line. It fits rich project history, metrics, and technical stacks cleanly onto one page without shrinking body type.",
      "pt-BR": "O Compact reduz as margens para 28 pt, aproxima as seções e coloca cargo, empresa e datas na mesma linha. Permite encaixar mais resultados, projetos e stack técnica em uma única página sem diminuir demais a fonte.",
      es: "Compact ajusta los márgenes a 28 pt, reduce el espacio entre secciones y reúne puesto, empresa y fechas en una misma línea. Permite incluir más logros y herramientas en una página sin sacrificar legibilidad.",
    },
    bestForSummary: {
      en: "Software engineering, data roles, early-career one-pagers, and high-density technical resumes.",
      "pt-BR": "Engenharia de software, dados, currículos técnicos densos e quem quer manter tudo em uma página.",
      es: "Ingeniería de software, datos, perfiles técnicos densos y currículums de una sola página.",
    },
    recommendedProfessions: ["softwareEngineer", "dataAnalyst", "productManager"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "timeline",
    name: "Timeline",
    layout: "single-column",
    styleGroup: "clean",
    defaultColorSchemeId: "navy-professional",
    fonts: ["IBM Plex Sans", "DM Sans", "Inter", "Karla"],
    style: style({
      header: { nameScale: 2.6, nameWeight: 600, titleColor: "muted", rule: "hairline" },
      heading: { variant: "plain", uppercase: false, scale: 1.35, weight: 600, tracking: 0 },
      entry: { dates: "column" },
      skills: "grid",
    }),
    shortDescription: {
      en: "Dates in their own column so the career reads cleanly top to bottom.",
      "pt-BR": "Datas em coluna própria à esquerda para mostrar a progressão de carreira de cima a baixo.",
      es: "Fechas en su propia columna para seguir la trayectoria profesional de arriba abajo.",
    },
    longDescription: {
      en: "Timeline places every date range in a dedicated left column beside each role and degree, paired with clean sentence-case headings and a three-column skill grid. Recruiters immediately see tenure and career progression.",
      "pt-BR": "O Timeline posiciona os períodos em uma coluna dedicada à esquerda de cada experiência e formação, combinado a títulos limpos e grade de habilidades em três colunas. Facilita enxergar rapidamente tempo de casa e evolução.",
      es: "Timeline coloca cada periodo en una columna fija a la izquierda junto al puesto o título, con encabezados claros y habilidades en cuadrícula. Permite ver de inmediato la progresión y permanencia en cada etapa.",
    },
    bestForSummary: {
      en: "Project management, logistics, operations, and steady multi-year career ladders.",
      "pt-BR": "Gestão de projetos, logística, operações e trajetórias com evolução contínua.",
      es: "Gestión de proyectos, logística, operaciones y trayectorias con progresión sostenida.",
    },
    recommendedProfessions: ["projectManager", "logisticsCoordinator", "operationsManager"],
    parseability: {
      checks: ALL_CHECKS_PASSED,
      cautionNote: {
        en: "Works best at body font sizes up to 12 pt so date ranges stay on a single line inside the left date column.",
        "pt-BR": "Funciona melhor com corpo de texto até 12 pt para manter as datas em uma única linha na coluna de datas.",
        es: "Funciona mejor con tamaño de texto hasta 12 pt para que los rangos de fechas no se dividan en dos líneas.",
      },
    },
  },
  {
    id: "editorial",
    name: "Editorial",
    layout: "single-column",
    styleGroup: "editorial",
    defaultColorSchemeId: "charcoal-elegant",
    fonts: ["Spectral", "Lora", "Crimson Pro", "EB Garamond"],
    style: style({
      margin: 40,
      header: {
        placement: "split",
        nameScale: 2.9,
        nameWeight: 400,
        nameColor: "accent",
        titleColor: "muted",
        rule: "hairline",
      },
      heading: { variant: "column", scale: 0.9, weight: 700 },
      entry: { organizationItalic: true },
      skills: "grid",
    }),
    shortDescription: {
      en: "Section titles in a margin column and a serif name set large.",
      "pt-BR": "Títulos das seções na margem esquerda e nome serifado em destaque.",
      es: "Títulos de sección en la columna marginal y nombre serif en gran tamaño.",
    },
    longDescription: {
      en: "Editorial draws from book and magazine typography: a split header with a light serif name on the left and stacked contact lines on the right, followed by uppercase section labels in a quiet left margin column.",
      "pt-BR": "O Editorial segue a tradição tipográfica de livros e publicações: cabeçalho dividido com nome serifado leve à esquerda, contatos empilhados à direita e títulos de seção na coluna lateral esquerda.",
      es: "Editorial bebe de la maquetación editorial: encabezado dividido con nombre serif ligero a la izquierda, datos de contacto a la derecha y títulos de sección alineados en el margen izquierdo.",
    },
    bestForSummary: {
      en: "UX/UI design, editorial, content strategy, consulting, and architecture.",
      "pt-BR": "Design UX/UI, conteúdo, estratégia, consultoria e áreas criativas discretas.",
      es: "Diseño UX/UI, contenido, estrategia, consultoría y perfiles creativos sobrios.",
    },
    recommendedProfessions: ["uxDesigner", "graphicDesigner", "productManager"],
    parseability: {
      checks: ALL_CHECKS_PASSED,
      cautionNote: {
        en: "Keep body text at standard sizes (10–14 pt); CI flags slight word clipping only at 18 pt body text.",
        "pt-BR": "Use tamanhos padrão de texto (10–14 pt); os testes de CI só registram perda pontual em tamanho extremo de 18 pt.",
        es: "Usa tamaños estándar de texto (10–14 pt); las pruebas de CI solo muestran un ajuste mínimo en 18 pt.",
      },
    },
  },
  {
    id: "executive",
    name: "Executive",
    layout: "single-column",
    styleGroup: "editorial",
    defaultColorSchemeId: "navy-professional",
    fonts: ["Libre Baskerville", "Crimson Pro", "EB Garamond", "Playfair Display"],
    style: style({
      margin: 44,
      header: {
        align: "center",
        nameScale: 2.4,
        nameWeight: 600,
        nameUppercase: true,
        nameTracking: 0.06,
        titleUppercase: true,
        rule: "double",
      },
      heading: { variant: "centered", scale: 0.95, weight: 600 },
      entry: { organizationItalic: true },
      skills: "grid",
    }),
    shortDescription: {
      en: "Spaced capitals, centred titles between rules, a formal serif.",
      "pt-BR": "Maiúsculas bem espaçadas, títulos centralizados entre filetes e serifa formal.",
      es: "Mayúsculas medidas, títulos centrados entre líneas y tipografía serif formal.",
    },
    longDescription: {
      en: "Executive uses wide 44 pt margins, a double accent hairline under the header, and centred section headings flanked by symmetrical rules. Letter spacing stays capped at 0.06 em so PDF parsers never break headings into isolated letters.",
      "pt-BR": "O Executive traz margens amplas de 44 pt, linha dupla sob o cabeçalho e títulos centralizados entre filetes simétricos. O espaçamento entre letras respeita o limite de 0,06 em para que sistemas ATS não quebrem os títulos em letras soltas.",
      es: "Executive combina márgenes amplios de 44 pt, doble línea bajo el encabezado y títulos centrados entre filetes simétricos. El espaciado entre letras se limita a 0,06 em para que los lectores ATS no separen las palabras.",
    },
    bestForSummary: {
      en: "Finance, FP&A, senior leadership, director roles, and advisory boards.",
      "pt-BR": "Finanças, FP&A, liderança sênior, gerência executiva e consultoria.",
      es: "Finanzas, FP&A, dirección, liderazgo sénior y consultoría estratégica.",
    },
    recommendedProfessions: ["financialAnalyst", "accountant", "operationsManager"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "banner",
    name: "Banner",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "slate",
    fonts: ["Manrope", "Plus Jakarta Sans", "Figtree", "Rubik"],
    style: style({
      header: { placement: "band", nameScale: 2.6, titleColor: "muted" },
      heading: { variant: "bar", uppercase: false, scale: 1.3, weight: 700, tracking: 0, color: "text" },
      skills: "chips",
    }),
    shortDescription: {
      en: "Name and contact on a full-width band in the accent colour.",
      "pt-BR": "Nome e contato em uma faixa larga na cor de destaque sobre uma coluna única.",
      es: "Nombre y contacto en una banda superior de ancho completo sobre una sola columna.",
    },
    longDescription: {
      en: "Banner anchors the top of the page with a crisp full-width accent band (automatically darkened to maintain 4.5:1 white-text contrast) while keeping every section below in a straightforward single-column flow with short accent bars before each heading.",
      "pt-BR": "O Banner ancora o topo da página com uma faixa cheia na cor de destaque (escurecida automaticamente para manter contraste de 4,5:1 com texto branco), mantendo o restante do currículo em coluna única com barras verticais curtas nos títulos.",
      es: "Banner abre la página con una banda de color de borde a borde (ajustada para garantizar contraste 4,5:1 con texto blanco) y mantiene debajo una lectura lineal de una sola columna con barras cortas junto a cada título.",
    },
    bestForSummary: {
      en: "Operations leadership, general management, sales, and customer-facing roles.",
      "pt-BR": "Gerência de operações, gestão geral, área comercial e cargos de liderança.",
      es: "Responsables de operaciones, gestión general, ventas y puestos de liderazgo.",
    },
    recommendedProfessions: ["operationsManager", "salesRepresentative", "projectManager"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "contrast",
    name: "Contrast",
    layout: "left-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "corporate-blue",
    fonts: ["Figtree", "Poppins", "Raleway", "Nunito"],
    style: style({
      margin: 32,
      header: { placement: "sidebar", nameScale: 2.3, titleColor: "muted" },
      skillLevel: "progress",
      sidebar: { width: 34, fill: "solid", holdsContact: true },
    }),
    shortDescription: {
      en: "A solid accent column holding the name, contact and skills.",
      "pt-BR": "Uma coluna lateral sólida na cor de destaque com nome, contato e habilidades.",
      es: "Una columna lateral sólida en el color principal con nombre, contacto y habilidades.",
    },
    longDescription: {
      en: "Contrast moves the entire header—name, role title, contact details, skills, and languages—into a full-height solid accent sidebar on the left, leaving the right 66% crisp white for summary, work history, and education.",
      "pt-BR": "O Contrast reúne nome, cargo, contato, habilidades e idiomas em uma coluna lateral sólida de altura total à esquerda, deixando os 66% da direita em branco limpo para resumo, experiência e formação.",
      es: "Contrast coloca el nombre, el puesto, el contacto, las habilidades y los idiomas en una columna lateral sólida de altura completa, dejando el 66 % derecho en blanco limpio para la experiencia y la formación.",
    },
    bestForSummary: {
      en: "Sales, customer success, marketing, and profiles that want immediate visual structure.",
      "pt-BR": "Vendas, sucesso do cliente, marketing e perfis que buscam forte contraste visual.",
      es: "Ventas, éxito del cliente, marketing y perfiles que buscan contraste visual claro.",
    },
    recommendedProfessions: ["salesRepresentative", "digitalMarketing", "customerService"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "split",
    name: "Split",
    layout: "right-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "slate",
    fonts: ["Rubik", "Inter", "Plus Jakarta Sans", "Manrope"],
    style: style({
      header: { nameScale: 2.8, nameWeight: 700 },
      heading: { variant: "underline", scale: 1.05, tracking: 0.03, color: "text", ruleWidth: 1.5 },
      skills: "chips",
      sidebar: { width: 34, fill: "none", holdsContact: false },
    }),
    shortDescription: {
      en: "Full-width header over a main column and a narrow column on the right.",
      "pt-BR": "Cabeçalho largo acima da coluna principal à esquerda e coluna auxiliar à direita.",
      es: "Encabezado ancho sobre una columna principal a la izquierda y una columna auxiliar a la derecha.",
    },
    longDescription: {
      en: "Split keeps the header across the full width of the page, then divides the body with a crisp vertical hairline: experience and summary take the left 66%, while skills and languages sit cleanly in the unfilled right column.",
      "pt-BR": "O Split mantém o cabeçalho em toda a largura da página e divide o corpo com uma linha vertical fina: resumo e experiência ficam nos 66% da esquerda, enquanto habilidades e idiomas ocupam a coluna direita sem fundo colorido.",
      es: "Split extiende el encabezado a todo lo ancho y divide el contenido con una línea vertical fina: resumen y experiencia ocupan el 66 % izquierdo, mientras habilidades e idiomas quedan en la columna derecha sin relleno.",
    },
    bestForSummary: {
      en: "Data analytics, business intelligence, engineering, and analytical roles.",
      "pt-BR": "Análise de dados, BI, tecnologia e perfis analíticos.",
      es: "Análisis de datos, BI, ingeniería y perfiles analíticos.",
    },
    recommendedProfessions: ["dataAnalyst", "softwareEngineer", "financialAnalyst"],
    parseability: {
      checks: ALL_CHECKS_PASSED,
      cautionNote: {
        en: "Keep body text at standard sizes (10–14 pt); CI flags minor clipping in narrow links only at 18 pt.",
        "pt-BR": "Mantenha o texto entre 10 e 14 pt; nos testes de CI, links longos só sofrem corte no tamanho extremo de 18 pt.",
        es: "Mantén el texto entre 10 y 14 pt; en CI los enlaces largos solo se recortan en el tamaño extremo de 18 pt.",
      },
    },
  },
  {
    id: "index",
    name: "Index",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "slate",
    fonts: ["Roboto", "Inter", "Work Sans", "IBM Plex Sans"],
    style: style({
      header: { nameScale: 2.5, titleColor: "muted" },
      heading: { variant: "numbered", scale: 1.1, weight: 700, tracking: 0.02, color: "text" },
      skills: "underline",
    }),
    shortDescription: {
      en: "Numbered section tabs on every section title.",
      "pt-BR": "Abas numeradas (01, 02, 03) em cada título de seção.",
      es: "Pestañas numeradas (01, 02, 03) en cada título de sección.",
    },
    longDescription: {
      en: "Index gives a single-column resume an architectural, dossier-like cadence: each section begins with a solid numbered tab (01, 02, 03) resting on a dark baseline rule, paired with underlined skill labels.",
      "pt-BR": "O Index dá ritmo técnico e organizado a um currículo de coluna única: cada seção abre com uma etiqueta numerada (01, 02, 03) sobre uma linha firme, acompanhada por habilidades sublinhadas.",
      es: "Index aporta un orden técnico a un currículum de una columna: cada sección comienza con una etiqueta numerada (01, 02, 03) sobre una línea continua y habilidades subrayadas.",
    },
    bestForSummary: {
      en: "Project management, software engineering, logistics, and structured operations.",
      "pt-BR": "Gestão de projetos, engenharia de software, logística e operações estruturadas.",
      es: "Gestión de proyectos, ingeniería de software, logística y operaciones estructuradas.",
    },
    recommendedProfessions: ["softwareEngineer", "projectManager", "logisticsCoordinator"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "rail",
    name: "Rail",
    layout: "single-column",
    styleGroup: "clean",
    defaultColorSchemeId: "navy-professional",
    fonts: ["Plus Jakarta Sans", "Inter", "DM Sans", "Figtree"],
    style: style({
      header: { align: "center", nameScale: 2.6, nameWeight: 600, titleColor: "muted" },
      heading: { variant: "plain", uppercase: false, scale: 1.4, weight: 600, tracking: 0 },
      entry: { marker: "rail" },
      skills: "chips",
    }),
    shortDescription: {
      en: "A vertical rail down each section with a ring at every role.",
      "pt-BR": "Uma linha vertical guiando cada seção com um anel marcando cada experiência.",
      es: "Una guía vertical en cada sección con un aro señalando cada puesto.",
    },
    longDescription: {
      en: "Rail combines a centred clean header with an accent rail running down the left edge of every section and an open ring marking each job or degree. It reads like a guided timeline while keeping full width for bullet points.",
      "pt-BR": "O Rail combina um cabeçalho centralizado com um trilho vertical na cor de destaque ao longo de cada seção e um anel em cada cargo ou formação. Guia o olhar sem tirar largura das conquistas.",
      es: "Rail combina un encabezado centrado con una línea vertical en el color principal y un aro en cada puesto o titulación. Guía la lectura como una cronología sin restar ancho a los logros.",
    },
    bestForSummary: {
      en: "Product managers, consultants, operations leads, and mid-career professionals.",
      "pt-BR": "Product managers, consultores, líderes de operações e profissionais em crescimento.",
      es: "Product managers, consultores, responsables de operaciones y perfiles intermedios.",
    },
    recommendedProfessions: ["productManager", "projectManager", "customerSuccess"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "cards",
    name: "Cards",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "charcoal-elegant",
    fonts: ["IBM Plex Sans", "Inter", "Source Sans 3", "Karla"],
    style: style({
      margin: 32,
      header: { nameScale: 2.5, nameWeight: 600, titleColor: "muted", boxed: true },
      heading: { variant: "card", uppercase: false, scale: 1.35, weight: 600, tracking: 0, color: "text" },
      skills: "grid",
      display: { family: "Spectral", name: true, headings: true },
    }),
    shortDescription: {
      en: "Every section in a rounded box with its serif title set into the border.",
      "pt-BR": "Cada seção em uma moldura arredondada com título serifado encaixado na borda.",
      es: "Cada sección en un marco redondeado con el título serif integrado en el borde.",
    },
    longDescription: {
      en: "Cards frames the header and every section inside fine rounded hairline borders, setting Spectral serif section titles right into the top rule while keeping body copy crisp in IBM Plex Sans.",
      "pt-BR": "O Cards enquadra o cabeçalho e cada seção em bordas finas arredondadas, inserindo os títulos em serifa Spectral diretamente na linha superior e mantendo o texto principal nítido em IBM Plex Sans.",
      es: "Cards enmarca el encabezado y cada sección en bordes finos redondeados, integrando títulos serif en la línea superior y cuerpo limpio en IBM Plex Sans.",
    },
    bestForSummary: {
      en: "UX designers, product specialists, HR, and organized multi-section profiles.",
      "pt-BR": "Designers UX, especialistas de produto, RH e currículos com várias seções bem delimitadas.",
      es: "Diseñadores UX, producto, recursos humanos y currículums con varias secciones definidas.",
    },
    recommendedProfessions: ["uxDesigner", "humanResources", "administrativeAssistant"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "poster",
    name: "Poster",
    layout: "single-column",
    styleGroup: "editorial",
    defaultColorSchemeId: "charcoal-elegant",
    fonts: ["Inter", "Work Sans", "Rubik", "Poppins"],
    style: style({
      margin: 42,
      header: {
        nameScale: 4.4,
        nameWeight: 800,
        nameUppercase: true,
        stacked: true,
        nameTracking: -0.02,
        titleColor: "text",
        titleScale: 1.75,
        titleItalic: true,
        rule: "heavy",
      },
      heading: { variant: "dash", scale: 1.05, weight: 800, tracking: 0.04, color: "text" },
      entry: { organizationItalic: true },
      skills: "inline",
      summary: "quote",
      display: { family: "Lora", title: true, summary: true },
    }),
    shortDescription: {
      en: "A huge stacked name, a serif headline and the summary as a pull quote.",
      "pt-BR": "Nome grande em duas linhas, subtítulo serifado em itálico e resumo em destaque editorial.",
      es: "Nombre en dos líneas de gran formato, subtítulo serif en cursiva y perfil tipo cita editorial.",
    },
    longDescription: {
      en: "Poster makes typography do the heavy lifting without cluttering the page: your first and last name stack bold and uppercase above an italic Lora job title, a heavy rule, and a generous pull-quote summary—all in one clean parseable column.",
      "pt-BR": "O Poster usa tipografia marcante sem poluir a página: nome e sobrenome empilhados em caixa alta e negrito sobre o cargo em itálico Lora, uma linha forte e o resumo em estilo de destaque editorial — tudo em uma coluna única.",
      es: "Poster logra presencia solo con tipografía, sin recargar la página: nombre y apellido apilados en negrita sobre el puesto en cursiva Lora, línea gruesa y perfil destacado en una sola columna legible por ATS.",
    },
    bestForSummary: {
      en: "Graphic design, creative direction, brand marketing, and senior individual contributors.",
      "pt-BR": "Design gráfico, direção de arte, marketing de marca e profissionais criativos.",
      es: "Diseño gráfico, dirección de arte, marketing de marca y perfiles creativos.",
    },
    recommendedProfessions: ["graphicDesigner", "uxDesigner", "digitalMarketing"],
    parseability: { checks: ALL_CHECKS_PASSED },
    showcase: {
      pngSrc: "/showcase/rachel-morgan-poster.png",
      pngAlt: {
        en: "One-page Customer Success Manager resume rendered in CV Sapiens using the Poster template",
        "pt-BR": "Currículo de uma página renderizado no CV Sapiens com o modelo Poster",
        es: "Currículum de una página generado en CV Sapiens con la plantilla Poster",
      },
      width: 1800,
      height: 2546,
    },
  },
  {
    id: "diagonal",
    name: "Diagonal",
    layout: "left-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "soft-teal",
    fonts: ["Nunito", "Figtree", "Open Sans", "Rubik"],
    style: style({
      margin: 32,
      header: {
        placement: "band",
        nameScale: 2.7,
        nameWeight: 700,
        titleColor: "muted",
        monogram: "circle",
        bandEdge: "diagonal",
      },
      heading: { variant: "plain", uppercase: false, scale: 1.35, weight: 700, tracking: 0, color: "text" },
      entry: { marker: "stem" },
      skillLevel: "bars",
      decor: "wedge",
      sidebar: { width: 34, fill: "tint", holdsContact: true, matchHeadings: true },
    }),
    shortDescription: {
      en: "An angled accent band over a tinted column, with a monogram in a ring.",
      "pt-BR": "Faixa superior diagonal sobre coluna lateral suave, com iniciais em círculo.",
      es: "Banda superior en diagonal sobre columna lateral suave, con monograma circular.",
    },
    longDescription: {
      en: "Diagonal pairs a full-width angled top band and circular initials badge with a tinted left column for contact and skills. Each role in the main column is anchored by a fine stem marker, balanced by a subtle corner wedge at the bottom.",
      "pt-BR": "O Diagonal combina faixa superior cortada em ângulo e monograma circular com coluna esquerda suave para contato e habilidades. Na área principal, cada cargo ganha um marcador vertical limpo.",
      es: "Diagonal combina una banda superior en ángulo y monograma circular con columna izquierda suave para contacto y habilidades. En el bloque principal, cada puesto lleva un marcador vertical limpio.",
    },
    bestForSummary: {
      en: "Marketing, hospitality, customer success, and modern service roles.",
      "pt-BR": "Marketing, hotelaria, sucesso do cliente e áreas comerciais modernas.",
      es: "Marketing, hostelería, éxito del cliente y puestos comerciales modernos.",
    },
    recommendedProfessions: ["digitalMarketing", "customerSuccess", "hospitalityManager"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "duo",
    name: "Duo",
    layout: "left-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "warm-terracotta",
    fonts: ["Source Sans 3", "Open Sans", "Nunito", "Figtree"],
    style: style({
      margin: 32,
      header: { placement: "sidebar", nameScale: 2.4, nameWeight: 600, titleColor: "muted" },
      heading: { variant: "underline", uppercase: false, scale: 1.3, weight: 600, tracking: 0 },
      entry: { marker: "flag" },
      skillLevel: "dots",
      summary: "band",
      sidebar: { width: 34, fill: "tint", holdsContact: true, headBlock: true, matchHeadings: true },
    }),
    shortDescription: {
      en: "A solid name block over a tinted column and the summary on a band beside it.",
      "pt-BR": "Bloco sólido com nome sobre coluna lateral suave e resumo em destaque ao lado.",
      es: "Bloque sólido con el nombre sobre columna suave y el perfil destacado al lado.",
    },
    longDescription: {
      en: "Duo creates a crisp top-row balance: name and contact sit on a solid accent block above a tinted skills sidebar, while your professional summary sits on a matching tinted panel across the top of the experience column.",
      "pt-BR": "O Duo cria um equilíbrio visual no topo: nome e contato ficam em um bloco sólido acima da coluna lateral de habilidades, enquanto o resumo profissional abre a coluna principal sobre uma faixa suave.",
      es: "Duo equilibra la parte superior de la página: nombre y contacto ocupan un bloque sólido sobre la columna de habilidades, mientras tu perfil profesional abre la columna derecha sobre un panel suave.",
    },
    bestForSummary: {
      en: "Hospitality, HR, customer service, and people-centred leadership roles.",
      "pt-BR": "Hotelaria, RH, atendimento ao cliente e cargos de gestão de pessoas.",
      es: "Hostelería, recursos humanos, atención al cliente y gestión de equipos.",
    },
    recommendedProfessions: ["hospitalityManager", "humanResources", "customerService"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "spine",
    name: "Spine",
    layout: "left-sidebar",
    styleGroup: "sidebar",
    defaultColorSchemeId: "classic-white",
    fonts: ["Poppins", "Raleway", "Work Sans", "Figtree"],
    style: style({
      margin: 40,
      header: {
        nameScale: 2.5,
        nameWeight: 700,
        nameUppercase: true,
        nameTracking: 0.04,
        stacked: true,
        titleColor: "text",
        titleScale: 1.35,
        titleBeside: true,
      },
      heading: { variant: "plain", scale: 1.2, weight: 700, tracking: 0.04, color: "text" },
      sidebar: { width: 40, fill: "none", holdsContact: true, holdsSummary: true, divider: "spine" },
    }),
    shortDescription: {
      en: "Two columns joined by a dark spine, a diamond where each side section starts.",
      "pt-BR": "Duas colunas unidas por uma linha central escura com losango no início de cada seção.",
      es: "Dos columnas unidas por una línea central oscura con rombo al inicio de cada sección.",
    },
    longDescription: {
      en: "Spine uses an unfilled 40/60 split with a crisp ink central divider punctuated by tiny geometric diamonds where contact, summary, and skills begin—ideal when you want editorial polish with minimal ink coverage for printing.",
      "pt-BR": "O Spine divide a página em 40/60 sem preenchimentos pesados, usando uma linha central escura marcada por pequenos losangos no início de cada bloco lateral — ótima opção para impressão limpa.",
      es: "Spine divide la página en proporción 40/60 sin fondos rellenos, con una línea central marcada por pequeños rombos en cada sección lateral: limpio en pantalla y sobrio al imprimir.",
    },
    bestForSummary: {
      en: "Design, consulting, architecture, and senior specialists who print resumes.",
      "pt-BR": "Design, consultoria, arquitetura e especialistas que priorizam visual limpo na impressão.",
      es: "Diseño, consultoría, arquitectura y especialistas que priorizan limpieza al imprimir.",
    },
    recommendedProfessions: ["uxDesigner", "graphicDesigner", "financialAnalyst"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "slant",
    name: "Slant",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "navy-professional",
    fonts: ["Figtree", "Nunito", "Open Sans", "Rubik"],
    style: style({
      header: { placement: "band", nameScale: 2.8, nameWeight: 700, titleColor: "muted", bandEdge: "diagonal" },
      heading: { variant: "slash", uppercase: false, scale: 1.35, weight: 700, tracking: 0, color: "text" },
      entry: { marker: "stem" },
      skills: "grid",
      skillLevel: "bars",
      decor: "wedge",
    }),
    shortDescription: {
      en: "An angled accent band, slashed section titles and a wedge at the foot of each page.",
      "pt-BR": "Faixa superior inclinada, títulos com barra diagonal e detalhe angular no rodapé.",
      es: "Banda superior inclinada, títulos con barra diagonal y detalle angular al pie.",
    },
    longDescription: {
      en: "Slant brings bold visual momentum to a single-column layout. An angled top accent band introduces your name and contact line, diagonal slashes mark every section heading, and vertical stem bars frame each role cleanly for both recruiters and text parsers.",
      "pt-BR": "O Slant traz personalidade visual mantendo a segurança de uma coluna única. A faixa diagonal destaca nome e contato, barras inclinadas marcam cada seção e hastes verticais organizam cada experiência com clareza.",
      es: "Slant combina impacto visual con la claridad de una sola columna. La banda diagonal encuadra nombre y contacto, barras inclinadas abren cada sección y líneas verticales ordenan cada puesto.",
    },
    bestForSummary: {
      en: "Customer success, digital marketing, sales, and growth-focused business roles.",
      "pt-BR": "Sucesso do cliente, marketing digital, vendas e cargos orientados a crescimento.",
      es: "Éxito del cliente, marketing digital, ventas y puestos orientados a crecimiento.",
    },
    recommendedProfessions: ["customerSuccess", "digitalMarketing", "salesRepresentative"],
    parseability: { checks: ALL_CHECKS_PASSED },
    showcase: {
      pngSrc: "/showcase/rachel-morgan-slant-navy.png",
      pngAlt: {
        en: "One-page Customer Success Manager resume rendered in CV Sapiens using the Slant template in Navy Professional",
        "pt-BR": "Currículo de uma página renderizado no CV Sapiens com o modelo Slant em Navy Professional",
        es: "Currículum de una página generado en CV Sapiens con la plantilla Slant en Navy Professional",
      },
      width: 1800,
      height: 2546,
      pdfSrc: "/showcase/rachel-morgan-slant-navy.pdf",
    },
  },
  {
    id: "wave",
    name: "Wave",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "soft-teal",
    fonts: ["DM Sans", "Poppins", "Nunito", "Plus Jakarta Sans"],
    style: style({
      header: {
        placement: "band",
        align: "center",
        nameScale: 2.7,
        nameWeight: 600,
        titleColor: "muted",
        bandEdge: "wave",
      },
      heading: { variant: "pill", uppercase: true, scale: 0.95, weight: 700, tracking: 0.05, color: "text" },
      skills: "chips",
      skillLevel: "dots",
      decor: "waves",
    }),
    shortDescription: {
      en: "A centred band ending in layered waves, section titles on pills and waves along the foot.",
      "pt-BR": "Faixa centralizada com ondas em camadas, títulos em pílulas e ondas suaves no rodapé.",
      es: "Banda centrada con ondas en capas, títulos en pastillas y ondas al pie de página.",
    },
    longDescription: {
      en: "Wave softens a single-column layout with layered curved edges at the top and bottom of the page and rounded pill badges for every section title—friendly and approachable while keeping every word extractable in linear order.",
      "pt-BR": "O Wave suaviza o formato de coluna única com curvas em camadas no topo e no rodapé e títulos de seção em pílulas arredondadas — visual acolhedor mantendo leitura linear limpa para ATS.",
      es: "Wave suaviza el formato de una sola columna con curvas en capas arriba y abajo y títulos de sección en etiquetas redondeadas: un tono cercano que conserva lectura lineal limpia.",
    },
    bestForSummary: {
      en: "Education, healthcare clinics, customer service, and community-facing roles.",
      "pt-BR": "Educação, clínicas de saúde, atendimento ao cliente e áreas de relacionamento.",
      es: "Educación, clínicas, atención al cliente y puestos centrados en personas.",
    },
    recommendedProfessions: ["teacher", "medicalAssistant", "customerService"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "block",
    name: "Block",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "warm-terracotta",
    fonts: ["Work Sans", "Source Sans 3", "Open Sans", "Figtree"],
    style: style({
      margin: 34,
      header: { placement: "block", nameScale: 2.5, nameWeight: 700, stacked: true, titleColor: "muted" },
      heading: { variant: "underline", uppercase: false, scale: 1.3, weight: 600, tracking: 0 },
      entry: { marker: "flag" },
      skills: "grid",
      skillLevel: "dots",
    }),
    shortDescription: {
      en: "Name and contact on a solid corner block with the summary on a tinted panel beside it.",
      "pt-BR": "Nome e contato em bloco sólido no canto superior e resumo em painel suave ao lado.",
      es: "Nombre y contacto en un bloque sólido superior con el perfil en un panel suave al lado.",
    },
    longDescription: {
      en: "Block places your stacked name and contact info inside a bold top-left colour block right beside your summary panel, then opens the rest of the page to full-width single-column experience entries marked with crisp accent flags.",
      "pt-BR": "O Block posiciona nome e contato em um bloco sólido no canto superior esquerdo ao lado do resumo profissional, liberando toda a largura abaixo para experiências em coluna única com marcadores laterais.",
      es: "Block sitúa tu nombre y contacto en un bloque superior izquierdo junto al panel del perfil profesional, dejando debajo todo el ancho para la experiencia en una sola columna.",
    },
    bestForSummary: {
      en: "Operations, hospitality, marketing, and roles where your summary pitch leads.",
      "pt-BR": "Operações, hotelaria, marketing e currículos em que o resumo profissional abre a conversa.",
      es: "Operaciones, hostelería, marketing y puestos donde tu perfil inicial marca la diferencia.",
    },
    recommendedProfessions: ["operationsManager", "hospitalityManager", "digitalMarketing"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "solo",
    name: "Solo",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "burgundy",
    fonts: ["Source Sans 3", "Open Sans", "Nunito", "Figtree"],
    style: style({
      margin: 32,
      header: { placement: "band", nameScale: 2.4, nameWeight: 600, titleColor: "muted" },
      heading: { variant: "underline", uppercase: false, scale: 1.3, weight: 600, tracking: 0 },
      entry: { marker: "flag" },
      skills: "grid",
      skillLevel: "dots",
      summary: "band",
    }),
    shortDescription: {
      en: "Duo in one column: a solid name band over the summary on a tinted band.",
      "pt-BR": "O estilo do Duo em coluna única: faixa sólida para o nome sobre faixa suave para o resumo.",
      es: "El estilo de Duo en una sola columna: banda sólida para el nombre sobre banda suave para el perfil.",
    },
    longDescription: {
      en: "Solo pairs a solid top header band directly above a softly tinted summary band, keeping every section below in one crisp vertical stream with accent flag bars beside each job title.",
      "pt-BR": "O Solo combina uma faixa sólida no cabeçalho logo acima de uma faixa suave para o resumo profissional, mantendo todas as demais seções em coluna única com marcadores sutis em cada cargo.",
      es: "Solo coloca una banda sólida de encabezado justo sobre una banda suave para el perfil profesional, manteniendo debajo todas las secciones en una sola columna con marcadores junto a cada puesto.",
    },
    bestForSummary: {
      en: "Account management, teaching, healthcare, and straightforward corporate applications.",
      "pt-BR": "Gestão de contas, docência, saúde e candidaturas corporativas diretas.",
      es: "Gestión de cuentas, docencia, salud y candidaturas corporativas claras.",
    },
    recommendedProfessions: ["customerSuccess", "teacher", "nurse"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
  {
    id: "ribbon",
    name: "Ribbon",
    layout: "single-column",
    styleGroup: "bold",
    defaultColorSchemeId: "plum",
    fonts: ["Karla", "Work Sans", "Manrope", "Rubik"],
    style: style({
      margin: 40,
      header: { placement: "ribbon", nameScale: 2.5, nameWeight: 700, titleColor: "accent", titleScale: 1.3 },
      heading: { variant: "ribbon", uppercase: true, scale: 0.95, weight: 700, tracking: 0.05, color: "text" },
      skills: "grid",
      skillLevel: "circles",
      decor: "edge",
    }),
    shortDescription: {
      en: "The name and every section title on ribbons running in from an accent strip down the page edge.",
      "pt-BR": "Nome e títulos de seção em faixas apontadas saindo de uma barra lateral na borda da página.",
      es: "Nombre y títulos de sección en cintas que nacen de una franja vertical en el borde de la página.",
    },
    longDescription: {
      en: "Ribbon anchors the left edge of every page with a slim vertical accent strip and extends pointed ribbon tags for your name and each section title—distinctive at a glance while keeping a pure single-column text flow underneath.",
      "pt-BR": "O Ribbon marca a borda esquerda de cada página com uma tira vertical de destaque de onde saem etiquetas em formato de fita para o nome e cada título de seção — visual marcante sobre fluxo de texto em coluna única.",
      es: "Ribbon recorre el borde izquierdo con una fina franja vertical de color de la que nacen cintas para el nombre y cada título de sección: un diseño reconocible sobre una sola columna limpia.",
    },
    bestForSummary: {
      en: "HR, marketing, hospitality, and candidates who want personality without two-column complexity.",
      "pt-BR": "RH, marketing, hotelaria e quem quer destaque visual mantendo uma única coluna.",
      es: "Recursos humanos, marketing, hostelería y quienes buscan personalidad en una sola columna.",
    },
    recommendedProfessions: ["humanResources", "digitalMarketing", "hospitalityManager"],
    parseability: { checks: ALL_CHECKS_PASSED },
  },
] as const;

export function getAllTemplates(): readonly ResumeTemplateSpec[] {
  return RESUME_TEMPLATES;
}

export function getTemplateById(id: string): ResumeTemplateSpec | undefined {
  return RESUME_TEMPLATES.find((template) => template.id === id);
}

export function getTemplateAlternatePaths(id?: string): Record<Locale, string> {
  return buildAllLocalePaths((locale) => templatesPath(locale, id));
}

export function getRelatedTemplates(
  current: ResumeTemplateSpec,
  count = 4,
): ResumeTemplateSpec[] {
  const sameLayout = RESUME_TEMPLATES.filter(
    (item) => item.id !== current.id && item.layout === current.layout,
  );
  const sameGroup = RESUME_TEMPLATES.filter(
    (item) =>
      item.id !== current.id &&
      item.layout !== current.layout &&
      item.styleGroup === current.styleGroup,
  );
  const others = RESUME_TEMPLATES.filter(
    (item) =>
      item.id !== current.id &&
      item.layout !== current.layout &&
      item.styleGroup !== current.styleGroup,
  );
  return [...sameLayout, ...sameGroup, ...others].slice(0, count);
}

/**
 * Sitemap entries for the Templates hub and all 22 template detail pages across EN, PT-BR, and ES.
 */
export function getTemplateSitemapEntries(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21");
  const entries: MetadataRoute.Sitemap = [];

  const hubAlternates = getTemplateAlternatePaths();
  const hubLanguages = {
    en: absoluteUrl(hubAlternates.en),
    "pt-BR": absoluteUrl(hubAlternates["pt-BR"]),
    es: absoluteUrl(hubAlternates.es),
    "x-default": absoluteUrl(hubAlternates.en),
  };

  for (const locale of LOCALES) {
    entries.push({
      url: absoluteUrl(templatesPath(locale)),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: hubLanguages },
    });
  }

  for (const template of RESUME_TEMPLATES) {
    const alts = getTemplateAlternatePaths(template.id);
    const languages = {
      en: absoluteUrl(alts.en),
      "pt-BR": absoluteUrl(alts["pt-BR"]),
      es: absoluteUrl(alts.es),
      "x-default": absoluteUrl(alts.en),
    };

    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(templatesPath(locale, template.id)),
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}
