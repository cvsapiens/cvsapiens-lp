import type { Locale } from "../../lib/i18n/config";
import type {
  HeaderPlacement,
  LayoutType,
  ParseabilityCheckId,
  ResumeTemplateSpec,
  SectionHeadingVariant,
  TemplateStyleGroup,
} from "../../lib/templates";

export const BUILDER_URL = "https://app.cvsapiens.com/builder";

export interface TemplateFaqItem {
  question: string;
  answer: string;
}

export interface TemplatesCopy {
  homeLabel: string;
  hubLabel: string;
  eyebrow: string;
  hubTitle: string;
  hubLead: string;
  trustPoints: readonly string[];
  primaryCta: string;
  secondaryExamplesCta: string;
  secondaryJobMatchCta: string;
  filterAllLayouts: string;
  filterSingleColumn: string;
  filterSidebar: string;
  filterAllStyles: string;
  styleGroupLabels: Record<TemplateStyleGroup, string>;
  layoutLabels: Record<LayoutType, string>;
  headerPlacementLabels: Record<HeaderPlacement, string>;
  headingVariantLabels: Record<SectionHeadingVariant, string>;
  skillsLayoutLabels: Record<"chips" | "grid" | "inline" | "underline", string>;
  searchPlaceholder: string;
  searchAriaLabel: string;
  colorPaletteLabel: string;
  colorDefaultLabel: string;
  showingCount: (visible: number, total: number) => string;
  noMatchesTitle: string;
  noMatchesReset: string;
  ciPassShort: string;
  showcaseBadge: string;
  inspectTemplate: string;
  useFree: string;
  freePill: string;
  builderReassure: string;
  specHeadingLayout: string;
  specHeadingHeader: string;
  specHeadingSectionTitles: string;
  specHeadingSkills: string;
  specHeadingFonts: string;
  specHeadingBestFor: string;
  modeRealPdf: string;
  modeInteractive: string;
  downloadSamplePdf: string;
  palettePickerLabel: string;
  ciSectionTitle: string;
  ciSectionLead: string;
  ciPassLabel: string;
  ciGeneralUrlTip: string;
  ciChecks: Record<ParseabilityCheckId, { title: string; description: string }>;
  recommendedProfessionsTitle: string;
  recommendedProfessionsLead: string;
  viewExample: string;
  relatedTemplatesTitle: string;
  relatedTemplatesLead: string;
  crossTitle: string;
  crossBody: string;
  crossJobMatchCta: string;
  crossExamplesCta: string;
  crossBlogCta: string;
  faqTitle: string;
  hubFaqs: readonly TemplateFaqItem[];
  detailTitle: (name: string) => string;
  detailPrimaryCta: (name: string) => string;
  detailFaqs: (template: ResumeTemplateSpec) => readonly TemplateFaqItem[];
}

export const TEMPLATES_COPY: Record<Locale, TemplatesCopy> = {
  en: {
    homeLabel: "Home",
    hubLabel: "Resume templates",
    eyebrow: "22 CI-tested layouts",
    hubTitle: "Resume templates tested so hiring software reads back every word",
    hubLead:
      "Every CV Sapiens template is a distinct layout archetype, rendered to PDF in CI and read back by a text parser. All 22 are free to start, customise, and download as PDF.",
    trustPoints: [
      "All 22 free — no account to start",
      "6 automated ATS parseability checks",
      "PDF under 2.5 MB, plus Word (DOCX) on paid plans",
    ],
    primaryCta: "Open resume builder",
    secondaryExamplesCta: "Browse 20 resume examples",
    secondaryJobMatchCta: "Try free job match checker",
    filterAllLayouts: "All layouts",
    filterSingleColumn: "Single-column",
    filterSidebar: "Two-column sidebar",
    filterAllStyles: "All styles",
    styleGroupLabels: {
      classic: "Classic",
      clean: "Clean",
      sidebar: "Sidebar",
      editorial: "Editorial",
      bold: "Bold & graphic",
    },
    layoutLabels: {
      "single-column": "Single-column",
      "left-sidebar": "Left sidebar",
      "right-sidebar": "Right sidebar",
    },
    headerPlacementLabels: {
      page: "Standard page header",
      band: "Full-width accent band",
      split: "Split left/right header",
      sidebar: "Header inside left sidebar",
      block: "Corner colour block beside summary",
      ribbon: "Left-edge pointed ribbon",
    },
    headingVariantLabels: {
      underline: "Full-width underline",
      line: "Heading with trailing rule",
      bar: "Short vertical accent bar",
      centered: "Centred between rules",
      column: "Left margin label column",
      plain: "Clean typographic heading",
      numbered: "Numbered section tabs (01, 02…)",
      card: "Rounded border card title",
      dash: "Accent dash prefix",
      slash: "Slanted accent slash",
      pill: "Rounded accent pill",
      ribbon: "Pointed left-edge ribbon",
    },
    skillsLayoutLabels: {
      chips: "Tinted skill chips",
      grid: "Three-column grid",
      inline: "Inline middot list",
      underline: "Underlined skill items",
    },
    searchPlaceholder: "Search template name, font, or style…",
    searchAriaLabel: "Filter resume templates",
    colorPaletteLabel: "Preview palette",
    colorDefaultLabel: "Template default",
    showingCount: (visible, total) =>
      `Showing ${visible} of ${total} templates`,
    noMatchesTitle: "No templates match those filters.",
    noMatchesReset: "Reset filters",
    ciPassShort: "6/6 CI checks",
    showcaseBadge: "Real PDF sample",
    inspectTemplate: "Inspect template",
    useFree: "Use free",
    freePill: "Free to start & download PDF",
    builderReassure:
      "Start in the public builder without creating an account. Sign in only when you download your PDF.",
    specHeadingLayout: "Layout archetype",
    specHeadingHeader: "Header design",
    specHeadingSectionTitles: "Section titles",
    specHeadingSkills: "Skills layout",
    specHeadingFonts: "Paired Google Fonts",
    specHeadingBestFor: "Well suited for",
    modeRealPdf: "Rendered PDF sample",
    modeInteractive: "Interactive palette preview",
    downloadSamplePdf: "Download real sample PDF",
    palettePickerLabel: "Preview this template in CV Sapiens colour schemes",
    ciSectionTitle: "ATS parseability checks run in CI",
    ciSectionLead:
      "Every time CV Sapiens changes a template, automated tests render a sample resume to PDF and extract the text like an applicant tracking system. Passing parseability checks helps software read your resume cleanly; no template can guarantee interviews or hiring outcomes.",
    ciPassLabel: "Passed in CI",
    ciGeneralUrlTip:
      "Tip from CI testing: keep contact and portfolio URLs visible (the default setting) so parsers read the full address in plain text, not only as a hidden hyperlink.",
    ciChecks: {
      roundTrip: {
        title: "100% word round-trip recovery",
        description:
          "Every word in the sample JSON must come back out of the rendered PDF text stream—catching dropped lines at page breaks or text turned into shapes.",
      },
      glyphs: {
        title: "Clean Unicode glyphs & tracking",
        description:
          "Verifies zero broken replacement characters, ligature errors, or overly wide letter spacing that splits headings like “E D U C A T I O N”.",
      },
      datesOnOneLine: {
        title: "Dates kept on one line",
        description:
          "Confirms employment and education date ranges stay on a single geometric line so date parsers link tenure to the right role.",
      },
      visibleUrls: {
        title: "Visible contact & portfolio URLs",
        description:
          "Checks that every clickable email, phone, LinkedIn, GitHub, or portfolio link appears in the extracted plain text.",
      },
      fileSize: {
        title: "PDF under 2.5 MB limit",
        description:
          "Ensures the rendered PDF stays comfortably under the 2.5 MB upload ceiling enforced by hiring platforms such as Greenhouse.",
      },
      repeatedText: {
        title: "No repeated headers or footers",
        description:
          "Checks multi-page resumes so running header or footer text is never injected into the middle of a split section.",
      },
    },
    recommendedProfessionsTitle: "Resume examples using this style",
    recommendedProfessionsLead:
      "See complete filled-in resumes with realistic bullet points, then open the same layout in the builder.",
    viewExample: "Read full example",
    relatedTemplatesTitle: "Compare similar resume templates",
    relatedTemplatesLead:
      "Switch layouts anytime in the Design tab without retyping a single word.",
    crossTitle: "Have a job description ready?",
    crossBody:
      "Check which requirements your resume already shows—exact words and known synonyms, counted without AI—before you pick your final layout.",
    crossJobMatchCta: "Open free job match tool",
    crossExamplesCta: "Explore resume examples",
    crossBlogCta: "Read resume guides",
    faqTitle: "Common questions",
    hubFaqs: [
      {
        question: "Are all 22 CV Sapiens resume templates free?",
        answer:
          "Yes. You can build your base resume in the public editor with any of the 22 templates without an account or credit card, and download your PDF or TXT file on the Free plan. Paid plans add unlimited tailored copies, application kits, job match, interview prep, and Word (DOCX) export.",
      },
      {
        question: "How are the templates tested for ATS readability?",
        answer:
          "Each template is rendered to PDF in continuous integration and read back with a text parser across six automated checks: full word recovery, clean Unicode glyphs without letter-spaced headings, single-line date ranges, visible URLs, file size under 2.5 MB, and no repeated running headers.",
      },
      {
        question: "Can I switch templates after writing my resume?",
        answer:
          "Yes. Your content stays separate from the visual design. You can switch between single-column, editorial, bold, and sidebar templates in one click and customise colour schemes, paired Google Fonts, spacing, and document language (English, Brazilian Portuguese, or Spanish).",
      },
      {
        question: "Should I pick a single-column or sidebar resume template?",
        answer:
          "Single-column layouts (16 templates) keep a strictly linear reading order across multi-page resumes and work well in conservative fields. Two-column sidebar layouts (6 templates) save vertical space when you have a long skills or credentials list and want to stay on one page.",
      },
    ],
    detailTitle: (name) => `${name} resume template`,
    detailPrimaryCta: (name) => `Build with ${name}`,
    detailFaqs: (template) => [
      {
        question: `Is the ${template.name} resume template free to download as PDF?`,
        answer: `Yes. You can start editing with ${template.name} in the public builder without creating an account, then download your resume as PDF or TXT for free with no credit card required.`,
      },
      {
        question: `Can hiring software read the ${template.name} template?`,
        answer: `In CV Sapiens’s automated CI tests, ${template.name} passes all six default parseability checks—including 100% sample word recovery, clean Unicode glyphs, single-line dates, visible links, no repeated page headers, and PDF size under 2.5 MB. While clean parsing removes formatting friction, no template can guarantee interviews or hiring decisions.`,
      },
      {
        question: `Can I customise colours, fonts, and language on ${template.name}?`,
        answer: `Yes. ${template.name} ships with paired Google Fonts (${template.fonts.join(", ")}), professional colour schemes, line-spacing controls, and document languages in English, Brazilian Portuguese, and Spanish (which automatically translate section headings and dates).`,
      },
    ],
  },

  "pt-BR": {
    homeLabel: "Início",
    hubLabel: "Modelos de currículo",
    eyebrow: "22 modelos testados em CI",
    hubTitle: "Modelos de currículo testados para leitura limpa por sistemas ATS",
    hubLead:
      "Cada modelo do CV Sapiens tem uma estrutura própria, renderizada em PDF no CI e lida de volta como um sistema de recrutamento faz. Todos os 22 são gratuitos para começar, personalizar e baixar em PDF.",
    trustPoints: [
      "Todos os 22 gratuitos — sem conta para começar",
      "6 verificações automáticas de leitura por ATS",
      "PDF abaixo de 2,5 MB e Word (DOCX) nos planos pagos",
    ],
    primaryCta: "Abrir editor de currículo",
    secondaryExamplesCta: "Ver 20 exemplos de currículo",
    secondaryJobMatchCta: "Testar compatibilidade com a vaga",
    filterAllLayouts: "Todos os layouts",
    filterSingleColumn: "Coluna única",
    filterSidebar: "Coluna lateral",
    filterAllStyles: "Todos os estilos",
    styleGroupLabels: {
      classic: "Clássico",
      clean: "Limpo",
      sidebar: "Coluna lateral",
      editorial: "Editorial",
      bold: "Marcante",
    },
    layoutLabels: {
      "single-column": "Coluna única",
      "left-sidebar": "Coluna à esquerda",
      "right-sidebar": "Coluna à direita",
    },
    headerPlacementLabels: {
      page: "Cabeçalho na página",
      band: "Faixa larga na cor de destaque",
      split: "Cabeçalho dividido esquerda/direita",
      sidebar: "Cabeçalho na coluna lateral",
      block: "Bloco sólido ao lado do resumo",
      ribbon: "Faixa apontada na borda esquerda",
    },
    headingVariantLabels: {
      underline: "Sublinhado em toda a largura",
      line: "Título seguido de linha fina",
      bar: "Barra vertical curta de destaque",
      centered: "Centralizado entre filetes",
      column: "Coluna lateral de títulos",
      plain: "Título tipográfico limpo",
      numbered: "Abas numeradas (01, 02…)",
      card: "Título encaixado em moldura",
      dash: "Traço de destaque à esquerda",
      slash: "Barra inclinada à esquerda",
      pill: "Etiqueta arredondada (pílula)",
      ribbon: "Fita apontada na borda esquerda",
    },
    skillsLayoutLabels: {
      chips: "Etiquetas suaves",
      grid: "Grade em três colunas",
      inline: "Lista contínua em linha",
      underline: "Itens sublinhados",
    },
    searchPlaceholder: "Buscar por nome do modelo, fonte ou estilo…",
    searchAriaLabel: "Filtrar modelos de currículo",
    colorPaletteLabel: "Testar paleta",
    colorDefaultLabel: "Padrão do modelo",
    showingCount: (visible, total) =>
      `Mostrando ${visible} de ${total} modelos`,
    noMatchesTitle: "Nenhum modelo corresponde a esses filtros.",
    noMatchesReset: "Limpar filtros",
    ciPassShort: "6/6 testes em CI",
    showcaseBadge: "PDF real",
    inspectTemplate: "Ver detalhes",
    useFree: "Usar grátis",
    freePill: "Gratuito para editar e baixar PDF",
    builderReassure:
      "Comece no editor público sem criar conta. O cadastro só é pedido na hora de baixar o PDF.",
    specHeadingLayout: "Estrutura",
    specHeadingHeader: "Cabeçalho",
    specHeadingSectionTitles: "Títulos das seções",
    specHeadingSkills: "Exibição de habilidades",
    specHeadingFonts: "Fontes Google pareadas",
    specHeadingBestFor: "Indicado para",
    modeRealPdf: "Amostra real em PDF",
    modeInteractive: "Prévia interativa de cores",
    downloadSamplePdf: "Baixar PDF real de exemplo",
    palettePickerLabel: "Veja este modelo nas paletas de cores do CV Sapiens",
    ciSectionTitle: "Verificações de leitura por ATS executadas em CI",
    ciSectionLead:
      "Sempre que um modelo é atualizado no CV Sapiens, testes automáticos geram um PDF de amostra e extraem o texto como um sistema de recrutamento. Passar nas verificações evita falhas de leitura; nenhum modelo garante entrevista ou aprovação.",
    ciPassLabel: "Aprovado em CI",
    ciGeneralUrlTip:
      "Dica dos testes de CI: mantenha as URLs de contato e portfólio visíveis (configuração padrão) para que os sistemas ATS leiam o endereço completo em texto simples.",
    ciChecks: {
      roundTrip: {
        title: "Recuperação de 100% das palavras",
        description:
          "Cada palavra do currículo de teste precisa sair intacta do texto extraído do PDF — evitando linhas cortadas em quebras de página ou texto transformado em desenho.",
      },
      glyphs: {
        title: "Caracteres Unicode e espaçamento limpos",
        description:
          "Confirma ausência de caracteres corrompidos, falhas de ligadura ou espaçamento excessivo que separa títulos como “E D U C A Ç Ã O”.",
      },
      datesOnOneLine: {
        title: "Datas em uma única linha",
        description:
          "Garante que períodos de experiência e formação fiquem em uma linha geométrica para que leitores associem cada data ao cargo certo.",
      },
      visibleUrls: {
        title: "Links de contato e portfólio visíveis",
        description:
          "Confirma que todo e-mail, telefone, LinkedIn, GitHub ou site clicável também aparece no texto extraído do arquivo.",
      },
      fileSize: {
        title: "PDF abaixo do limite de 2,5 MB",
        description:
          "Mantém o arquivo PDF com folga abaixo do teto de 2,5 MB adotado por plataformas de candidatura como Greenhouse.",
      },
      repeatedText: {
        title: "Sem cabeçalhos ou rodapés repetidos",
        description:
          "Verifica currículos de duas páginas para que texto fixo de topo ou rodapé nunca apareça no meio de uma seção quebrada.",
      },
    },
    recommendedProfessionsTitle: "Exemplos de currículo com este estilo",
    recommendedProfessionsLead:
      "Veja exemplos preenchidos com conquistas reais e depois abra o mesmo modelo no editor.",
    viewExample: "Ver exemplo completo",
    relatedTemplatesTitle: "Compare modelos de currículo parecidos",
    relatedTemplatesLead:
      "Você pode trocar de modelo a qualquer momento na aba Design sem redigitar nada.",
    crossTitle: "Já tem a descrição da vaga em mãos?",
    crossBody:
      "Veja quais requisitos da vaga já aparecem no seu currículo — com palavras exatas e sinônimos, sem IA — antes de escolher o modelo final.",
    crossJobMatchCta: "Abrir verificador ATS gratuito",
    crossExamplesCta: "Explorar exemplos de currículo",
    crossBlogCta: "Ler guias de currículo",
    faqTitle: "Perguntas frequentes",
    hubFaqs: [
      {
        question: "Todos os 22 modelos do CV Sapiens são gratuitos?",
        answer:
          "Sim. Você pode montar seu currículo base no editor público com qualquer um dos 22 modelos sem criar conta nem informar cartão, e baixar em PDF ou TXT no plano Gratuito. Os planos pagos liberam cópias adaptadas ilimitadas, kit de candidatura, compatibilidade com a vaga, preparação para entrevista e exportação em Word (DOCX).",
      },
      {
        question: "Como os modelos são testados para leitura por ATS?",
        answer:
          "Cada modelo é renderizado em PDF na integração contínua (CI) e lido por um extrator de texto em seis verificações automáticas: recuperação total de palavras, caracteres Unicode limpos, datas em uma linha, URLs visíveis, arquivo abaixo de 2,5 MB e ausência de texto repetido entre páginas.",
      },
      {
        question: "Posso trocar de modelo depois de escrever o currículo?",
        answer:
          "Sim. O conteúdo fica separado do visual. Você troca entre modelos de coluna única, editoriais, marcantes ou com coluna lateral em um clique, e ajusta cores, fontes, espaçamento e idioma do documento (português, inglês ou espanhol).",
      },
      {
        question: "Devo escolher um modelo de coluna única ou com coluna lateral?",
        answer:
          "Modelos de coluna única (16 opções) mantêm leitura estritamente linear em currículos de uma ou duas páginas e são ideais para áreas tradicionais. Modelos com coluna lateral (6 opções) economizam espaço vertical quando você tem muitas habilidades ou certificações.",
      },
    ],
    detailTitle: (name) => `Modelo de currículo ${name}`,
    detailPrimaryCta: (name) => `Criar com ${name}`,
    detailFaqs: (template) => [
      {
        question: `O modelo de currículo ${template.name} é gratuito para baixar em PDF?`,
        answer: `Sim. Você pode começar a editar com o modelo ${template.name} no editor público sem criar conta e baixar seu currículo em PDF ou TXT gratuitamente, sem cartão de crédito.`,
      },
      {
        question: `O modelo ${template.name} funciona bem na leitura por ATS?`,
        answer: `Nos testes automáticos de CI do CV Sapiens, o modelo ${template.name} passa nas seis verificações padrão de leitura: recuperação de 100% das palavras, caracteres Unicode limpos, datas em uma linha, links visíveis, ausência de cabeçalhos repetidos e PDF abaixo de 2,5 MB. Uma boa estrutura evita falhas técnicas de leitura, mas nenhum modelo garante entrevistas.`,
      },
      {
        question: `Posso personalizar cores, fontes e idioma do documento no ${template.name}?`,
        answer: `Sim. O ${template.name} oferece fontes Google pareadas (${template.fonts.join(", ")}), esquemas de cores profissionais, ajuste de espaçamento e idioma do documento em português do Brasil, inglês ou espanhol, traduzindo automaticamente títulos de seção e datas.`,
      },
    ],
  },

  es: {
    homeLabel: "Inicio",
    hubLabel: "Plantillas de currículum",
    eyebrow: "22 plantillas probadas en CI",
    hubTitle: "Plantillas de currículum probadas para una lectura limpia por ATS",
    hubLead:
      "Cada plantilla de CV Sapiens tiene una estructura propia, generada en PDF en CI y leída de vuelta como lo hace un sistema de selección. Las 22 son gratis para empezar, personalizar y descargar en PDF.",
    trustPoints: [
      "Las 22 gratis — sin cuenta para empezar",
      "6 comprobaciones automáticas de lectura por ATS",
      "PDF menor de 2,5 MB y Word (DOCX) en planes de pago",
    ],
    primaryCta: "Abrir editor de currículum",
    secondaryExamplesCta: "Ver 20 ejemplos de currículum",
    secondaryJobMatchCta: "Comprobar encaje con la oferta",
    filterAllLayouts: "Todos los diseños",
    filterSingleColumn: "Una columna",
    filterSidebar: "Dos columnas",
    filterAllStyles: "Todos los estilos",
    styleGroupLabels: {
      classic: "Clásica",
      clean: "Limpia",
      sidebar: "Columna lateral",
      editorial: "Editorial",
      bold: "Con carácter",
    },
    layoutLabels: {
      "single-column": "Una columna",
      "left-sidebar": "Columna izquierda",
      "right-sidebar": "Columna derecha",
    },
    headerPlacementLabels: {
      page: "Encabezado estándar en página",
      band: "Banda superior de ancho completo",
      split: "Encabezado dividido izquierda/derecha",
      sidebar: "Encabezado dentro de la columna lateral",
      block: "Bloque de color junto al perfil",
      ribbon: "Cinta en punta desde el borde izquierdo",
    },
    headingVariantLabels: {
      underline: "Subrayado de ancho completo",
      line: "Título con línea continua",
      bar: "Barra vertical corta de acento",
      centered: "Centrado entre líneas",
      column: "Columna marginal de títulos",
      plain: "Título tipográfico limpio",
      numbered: "Pestañas numeradas (01, 02…)",
      card: "Título integrado en marco redondeado",
      dash: "Guion de acento a la izquierda",
      slash: "Barra inclinada a la izquierda",
      pill: "Pastilla redondeada de color",
      ribbon: "Cinta en punta desde el borde izquierdo",
    },
    skillsLayoutLabels: {
      chips: "Etiquetas suaves",
      grid: "Cuadrícula de tres columnas",
      inline: "Lista continua en línea",
      underline: "Elementos subrayados",
    },
    searchPlaceholder: "Buscar por nombre de plantilla, fuente o estilo…",
    searchAriaLabel: "Filtrar plantillas de currículum",
    colorPaletteLabel: "Probar paleta",
    colorDefaultLabel: "Color predeterminado",
    showingCount: (visible, total) =>
      `Mostrando ${visible} de ${total} plantillas`,
    noMatchesTitle: "Ninguna plantilla coincide con esos filtros.",
    noMatchesReset: "Restablecer filtros",
    ciPassShort: "6/6 pruebas en CI",
    showcaseBadge: "PDF real",
    inspectTemplate: "Ver detalles",
    useFree: "Usar gratis",
    freePill: "Gratis para empezar y descargar PDF",
    builderReassure:
      "Empieza en el editor público sin crear cuenta. Solo inicias sesión al descargar tu PDF.",
    specHeadingLayout: "Estructura",
    specHeadingHeader: "Encabezado",
    specHeadingSectionTitles: "Títulos de sección",
    specHeadingSkills: "Diseño de habilidades",
    specHeadingFonts: "Fuentes Google combinadas",
    specHeadingBestFor: "Recomendada para",
    modeRealPdf: "Muestra real en PDF",
    modeInteractive: "Vista previa interactiva",
    downloadSamplePdf: "Descargar PDF real de muestra",
    palettePickerLabel: "Prueba esta plantilla con las paletas de color de CV Sapiens",
    ciSectionTitle: "Comprobaciones de lectura por ATS ejecutadas en CI",
    ciSectionLead:
      "Cada vez que actualizamos una plantilla en CV Sapiens, las pruebas automáticas generan un PDF de muestra y extraen su texto como un sistema ATS. Superar estas pruebas evita errores técnicos de lectura; ninguna plantilla garantiza entrevistas.",
    ciPassLabel: "Superada en CI",
    ciGeneralUrlTip:
      "Consejo de las pruebas de CI: mantén visibles las URL de contacto y portafolio (opción predeterminada) para que el lector extraiga la dirección completa como texto plano.",
    ciChecks: {
      roundTrip: {
        title: "Recuperación del 100 % de las palabras",
        description:
          "Cada palabra del currículum de prueba debe recuperarse íntegra del flujo de texto del PDF, evitando líneas perdidas al cambiar de página o texto convertido en trazos.",
      },
      glyphs: {
        title: "Glifos Unicode y espaciado limpios",
        description:
          "Comprueba que no existan caracteres rotos, ligaduras problemáticas ni espaciado excesivo que divida encabezados como “F O R M A C I Ó N”.",
      },
      datesOnOneLine: {
        title: "Fechas en una sola línea",
        description:
          "Verifica que los rangos de fechas de empleo y formación permanezcan en una línea geométrica para asociarlos al puesto correcto.",
      },
      visibleUrls: {
        title: "URL de contacto y portafolio visibles",
        description:
          "Comprueba que cada enlace de correo, teléfono, LinkedIn, GitHub o web aparezca en el texto plano extraído.",
      },
      fileSize: {
        title: "PDF por debajo de 2,5 MB",
        description:
          "Asegura que el archivo PDF se mantenga por debajo del límite de 2,5 MB exigido por plataformas de selección como Greenhouse.",
      },
      repeatedText: {
        title: "Sin encabezados ni pies repetidos",
        description:
          "Verifica currículums de varias páginas para evitar que textos fijos repetidos se mezclen en mitad de una sección.",
      },
    },
    recommendedProfessionsTitle: "Ejemplos de currículum con este estilo",
    recommendedProfessionsLead:
      "Explora ejemplos completos con logros concretos y abre la misma plantilla en el editor.",
    viewExample: "Ver ejemplo completo",
    relatedTemplatesTitle: "Compara plantillas de currículum similares",
    relatedTemplatesLead:
      "Puedes cambiar de plantilla en cualquier momento desde la pestaña Diseño sin volver a escribir nada.",
    crossTitle: "¿Ya tienes la descripción de la oferta?",
    crossBody:
      "Comprueba qué requisitos de la oferta ya muestra tu currículum —palabras exactas y sinónimos, sin IA— antes de elegir tu plantilla final.",
    crossJobMatchCta: "Abrir verificador ATS gratis",
    crossExamplesCta: "Explorar ejemplos de currículum",
    crossBlogCta: "Leer guías de currículum",
    faqTitle: "Preguntas frecuentes",
    hubFaqs: [
      {
        question: "¿Son gratis las 22 plantillas de currículum de CV Sapiens?",
        answer:
          "Sí. Puedes crear tu currículum base en el editor público con cualquiera de las 22 plantillas sin crear cuenta ni añadir tarjeta, y descargar tu PDF o TXT en el plan Gratis. Los planes de pago añaden copias adaptadas ilimitadas, kit de candidatura, encaje con la oferta, preparación para la entrevista y exportación a Word (DOCX).",
      },
      {
        question: "¿Cómo se prueban las plantillas para la lectura por ATS?",
        answer:
          "Cada plantilla se genera en PDF en integración continua (CI) y se lee con un extractor de texto en seis comprobaciones automáticas: recuperación completa de palabras, glifos Unicode limpios, fechas en una línea, URL visibles, peso menor de 2,5 MB y ausencia de encabezados repetidos.",
      },
      {
        question: "¿Puedo cambiar de plantilla después de escribir mi currículum?",
        answer:
          "Sí. Tu contenido está separado del diseño visual. Puedes alternar entre plantillas de una columna, editoriales, con carácter o de columna lateral en un clic y personalizar colores, fuentes, espaciado e idioma del documento (español, inglés o portugués de Brasil).",
      },
      {
        question: "¿Conviene elegir una plantilla de una columna o con columna lateral?",
        answer:
          "Las plantillas de una columna (16 opciones) conservan un orden de lectura estrictamente lineal en documentos de una o dos páginas y funcionan muy bien en sectores tradicionales. Las de columna lateral (6 opciones) aprovechan mejor el espacio vertical si tienes muchas habilidades o certificaciones.",
      },
    ],
    detailTitle: (name) => `Plantilla de currículum ${name}`,
    detailPrimaryCta: (name) => `Crear con ${name}`,
    detailFaqs: (template) => [
      {
        question: `¿La plantilla de currículum ${template.name} es gratis para descargar en PDF?`,
        answer: `Sí. Puedes empezar a editar con la plantilla ${template.name} en el editor público sin registrarte y descargar tu currículum en PDF o TXT gratis, sin tarjeta de crédito.`,
      },
      {
        question: `¿Pueden leer la plantilla ${template.name} los sistemas ATS?`,
        answer: `En las pruebas automáticas de CI de CV Sapiens, ${template.name} supera las seis comprobaciones predeterminadas: recuperación del 100 % de las palabras de prueba, glifos Unicode limpios, fechas en una línea, enlaces visibles, sin encabezados repetidos y archivo PDF por debajo de 2,5 MB. Una lectura limpia evita fallos de formato, pero ninguna plantilla garantiza entrevistas.`,
      },
      {
        question: `¿Puedo personalizar colores, fuentes e idioma del documento en ${template.name}?`,
        answer: `Sí. ${template.name} incluye fuentes Google combinadas (${template.fonts.join(", ")}), paletas profesionales, ajuste de interlineado e idioma del documento en español, inglés o portugués de Brasil, adaptando automáticamente los títulos de sección y las fechas.`,
      },
    ],
  },
};
