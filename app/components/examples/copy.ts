import type { Locale } from "../../lib/i18n/config";
import type { ProfessionTemplateMeta } from "../../lib/examples";

export const BUILDER_URL = "https://app.cvsapiens.com/builder";

export interface ExampleFaqItem {
  question: string;
  answer: string;
}

export interface ExamplesCopy {
  homeLabel: string;
  hubLabel: string;
  eyebrow: string;
  hubTitle: string;
  hubLead: string;
  primaryCta: string;
  secondaryTemplatesCta: string;
  secondaryJobMatchCta: string;
  allCategories: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  showingCount: (visible: number, total: number) => string;
  noMatchesTitle: string;
  noMatchesReset: string;
  templatePrefix: string;
  readExample: string;
  detailTitle: (role: string) => string;
  detailLead: (role: string, templateName: string) => string;
  detailPrimaryCta: string;
  detailJobMatchCta: string;
  sheetFootnote: string;
  recruiterScanTitle: string;
  keywordsTitle: string;
  highlightsLabel: string;
  searchTermsLabel: string;
  tailoringTitle: string;
  tailoringJobMatchCta: string;
  recommendedTemplateTitle: string;
  inspectTemplateLink: (name: string) => string;
  relatedTitle: string;
  relatedLead: string;
  crossTitle: string;
  crossBody: string;
  crossJobMatchCta: string;
  crossTemplatesCta: string;
  crossBlogCta: string;
  faqTitle: string;
  hubFaqs: readonly ExampleFaqItem[];
  detailFaqs: (
    meta: ProfessionTemplateMeta,
    templateName: string,
  ) => readonly ExampleFaqItem[];
}

export const EXAMPLES_COPY: Record<Locale, ExamplesCopy> = {
  en: {
    homeLabel: "Home",
    hubLabel: "Resume examples",
    eyebrow: "20 filled-in examples",
    hubTitle: "Resume examples by profession, ready to adapt to your own experience",
    hubLead:
      "Browse realistic, complete resumes across five career fields. Each example shows measurable bullet structure, core ATS keywords, and a paired CI-tested template you can start editing for free.",
    primaryCta: "Start your resume free",
    secondaryTemplatesCta: "Explore all 22 templates",
    secondaryJobMatchCta: "Check job match free",
    allCategories: "All fields",
    searchPlaceholder: "Search by role, tool, or skill (e.g. SQL, nurse, HubSpot)…",
    searchAriaLabel: "Search resume examples",
    showingCount: (visible, total) =>
      `Showing ${visible} of ${total} resume examples`,
    noMatchesTitle: "No resume examples match your search.",
    noMatchesReset: "Show all 20 examples",
    templatePrefix: "Template",
    readExample: "Read full example",
    detailTitle: (role) => `${role} resume example`,
    detailLead: (role, templateName) =>
      `A complete, realistic ${role.toLowerCase()} resume example paired with the ${templateName} layout. Use its structure, metrics, and keyword checklist as a starting point—then replace every line with your own real history.`,
    detailPrimaryCta: "Build your resume free",
    detailJobMatchCta: "Test against a job posting",
    sheetFootnote:
      "Fictional candidate sample from CV Sapiens’s built-in profession library. Always replace every detail with your own verified experience—never invent skills or numbers.",
    recruiterScanTitle: "What hiring managers scan first",
    keywordsTitle: "ATS keywords & role highlights",
    highlightsLabel: "Core highlights",
    searchTermsLabel: "Related terms recruiters search",
    tailoringTitle: "How to tailor this example to a job description",
    tailoringJobMatchCta: "Check match against a real job",
    recommendedTemplateTitle: "Recommended template",
    inspectTemplateLink: (name) => `Inspect ${name} template`,
    relatedTitle: "More resume examples in this field",
    relatedLead:
      "Compare bullet phrasing and skill grouping across neighbouring roles.",
    crossTitle: "Ready to tailor your own resume to a real posting?",
    crossBody:
      "Paste a job description into CV Sapiens’s free Job Match tool to see which requirements your draft already covers—and which ones are missing as written.",
    crossJobMatchCta: "Open free job match tool",
    crossTemplatesCta: "Compare 22 templates",
    crossBlogCta: "Read resume guides",
    faqTitle: "Common questions",
    hubFaqs: [
      {
        question: "Can I start from one of these resume examples in CV Sapiens?",
        answer:
          "Yes. CV Sapiens includes all 20 profession examples directly inside the editor in English, Brazilian Portuguese, and Spanish. Pick a starting example, replace the sample candidate’s history with your own experience, and download your PDF free.",
      },
      {
        question: "Should I copy bullets from a resume example word for word?",
        answer:
          "No. Use the example for structure—action verb, scope, and concrete outcome—then fill in your own projects, tools, and numbers. In CV Sapiens, tailoring suggestions only work from what is genuinely on your resume.",
      },
      {
        question: "How do I know which keywords to include for my role?",
        answer:
          "Start with the exact job description you are applying to. Paste the posting and your resume into the free Job Match tool to see which required skills appear verbatim, by synonym, or are not shown yet.",
      },
    ],
    detailFaqs: (meta, templateName) => [
      {
        question: `What is the best resume template for a ${meta.labels.en}?`,
        answer: `CV Sapiens pairs the ${meta.labels.en} example with the ${templateName} template because its layout balances readability and hierarchy for this role. You can switch between any of the 22 CI-tested templates in one click without retyping.`,
      },
      {
        question: `What should a ${meta.labels.en} put at the top of their resume?`,
        answer: `Lead with clear contact details, a 2–3 line summary naming your domain and years of experience, and your strongest relevant competencies (${meta.highlights.en.join(", ")}), followed by reverse-chronological achievements.`,
      },
      {
        question: `How can I check if my ${meta.labels.en} resume matches a specific job posting?`,
        answer: `Paste the job description and your resume text into CV Sapiens’s free Job Match checker. It counts exact terms and known synonyms without AI guesswork so you can see where your real experience needs clearer wording.`,
      },
    ],
  },

  "pt-BR": {
    homeLabel: "Início",
    hubLabel: "Exemplos de currículo",
    eyebrow: "20 exemplos preenchidos",
    hubTitle: "Exemplos de currículo por profissão prontos para adaptar à sua trajetória",
    hubLead:
      "Explore exemplos completos e realistas em cinco áreas profissionais. Cada exemplo mostra estrutura de conquistas com métricas, palavras-chave para ATS e um modelo testado em CI para começar grátis.",
    primaryCta: "Criar meu currículo grátis",
    secondaryTemplatesCta: "Ver todos os 22 modelos",
    secondaryJobMatchCta: "Testar compatibilidade com a vaga",
    allCategories: "Todas as áreas",
    searchPlaceholder: "Buscar por cargo, ferramenta ou área (ex.: SQL, enfermeiro, vendas)…",
    searchAriaLabel: "Buscar exemplos de currículo",
    showingCount: (visible, total) =>
      `Mostrando ${visible} de ${total} exemplos de currículo`,
    noMatchesTitle: "Nenhum exemplo corresponde à sua busca.",
    noMatchesReset: "Mostrar todos os 20 exemplos",
    templatePrefix: "Modelo",
    readExample: "Ver exemplo completo",
    detailTitle: (role) => `Exemplo de currículo para ${role}`,
    detailLead: (role, templateName) =>
      `Um exemplo completo e realista de currículo para ${role} usando o modelo ${templateName}. Use a estrutura, as métricas e o checklist de palavras-chave como referência — substituindo cada linha pela sua história real.`,
    detailPrimaryCta: "Criar currículo grátis",
    detailJobMatchCta: "Testar contra uma vaga",
    sheetFootnote:
      "Exemplo fictício da biblioteca de profissões do CV Sapiens. Substitua sempre cada informação pela sua experiência real — nunca invente cargos, ferramentas ou resultados.",
    recruiterScanTitle: "O que recrutadores observam primeiro",
    keywordsTitle: "Palavras-chave ATS e destaques do cargo",
    highlightsLabel: "Competências principais",
    searchTermsLabel: "Termos relacionados buscados em triagem",
    tailoringTitle: "Como adaptar este exemplo à descrição da vaga",
    tailoringJobMatchCta: "Verificar compatibilidade com uma vaga real",
    recommendedTemplateTitle: "Modelo recomendado",
    inspectTemplateLink: (name) => `Ver modelo ${name}`,
    relatedTitle: "Mais exemplos de currículo nesta área",
    relatedLead:
      "Compare redação de conquistas e organização de habilidades em cargos próximos.",
    crossTitle: "Quer adaptar seu currículo para uma vaga específica?",
    crossBody:
      "Cole a descrição da vaga no verificador ATS gratuito do CV Sapiens para ver quais requisitos já aparecem no seu currículo e quais ainda precisam ficar mais claros.",
    crossJobMatchCta: "Abrir verificador ATS gratuito",
    crossTemplatesCta: "Comparar 22 modelos",
    crossBlogCta: "Ler guias de currículo",
    faqTitle: "Perguntas frequentes",
    hubFaqs: [
      {
        question: "Posso começar a partir de um desses exemplos no CV Sapiens?",
        answer:
          "Sim. O CV Sapiens oferece todos os 20 exemplos de profissão diretamente no editor em português do Brasil, inglês e espanhol. Escolha um exemplo inicial, troque os dados pela sua experiência real e baixe o PDF gratuitamente.",
      },
      {
        question: "Devo copiar os textos do exemplo palavra por palavra?",
        answer:
          "Não. Use o exemplo para estruturar cada item — verbo de ação, escopo e resultado concreto — com seus próprios projetos, ferramentas e números. No CV Sapiens, as sugestões de adaptação partem apenas do que realmente está no seu currículo.",
      },
      {
        question: "Como saber quais palavras-chave incluir para o meu cargo?",
        answer:
          "Comece sempre pela descrição da vaga desejada. Cole a vaga e seu currículo no verificador ATS gratuito para conferir quais requisitos aparecem de forma exata, por sinônimo ou ainda não estão claros.",
      },
    ],
    detailFaqs: (meta, templateName) => [
      {
        question: `Qual é o melhor modelo de currículo para ${meta.labels["pt-BR"]}?`,
        answer: `No CV Sapiens, o exemplo de ${meta.labels["pt-BR"]} usa o modelo ${templateName} pelo equilíbrio entre hierarquia e clareza para a área. Você pode alternar entre os 22 modelos testados em CI em um clique sem redigitar nada.`,
      },
      {
        question: `O que colocar no topo de um currículo de ${meta.labels["pt-BR"]}?`,
        answer: `Comece com dados de contato claros, um resumo profissional de 2 a 3 linhas informando sua experiência e suas competências centrais (${meta.highlights["pt-BR"].join(", ")}), seguidos pelas experiências mais recentes com resultados mensuráveis.`,
      },
      {
        question: `Como testar se meu currículo de ${meta.labels["pt-BR"]} está aderente à vaga?`,
        answer: `Cole a descrição da vaga e seu currículo no verificador ATS gratuito do CV Sapiens. A ferramenta conta palavras exatas e sinônimos conhecidos sem IA para mostrar o que já está evidente e o que vale destacar melhor.`,
      },
    ],
  },

  es: {
    homeLabel: "Inicio",
    hubLabel: "Ejemplos de currículum",
    eyebrow: "20 ejemplos completos",
    hubTitle: "Ejemplos de currículum por profesión listos para adaptar a tu experiencia",
    hubLead:
      "Consulta ejemplos realistas y completos en cinco áreas profesionales. Cada ejemplo muestra logros con métricas, palabras clave para ATS y una plantilla probada en CI para empezar gratis.",
    primaryCta: "Crear tu currículum gratis",
    secondaryTemplatesCta: "Ver las 22 plantillas",
    secondaryJobMatchCta: "Comprobar encaje con la oferta",
    allCategories: "Todas las áreas",
    searchPlaceholder: "Buscar por puesto, herramienta o área (ej.: SQL, enfermero, ventas)…",
    searchAriaLabel: "Buscar ejemplos de currículum",
    showingCount: (visible, total) =>
      `Mostrando ${visible} de ${total} ejemplos de currículum`,
    noMatchesTitle: "Ningún ejemplo coincide con tu búsqueda.",
    noMatchesReset: "Ver los 20 ejemplos",
    templatePrefix: "Plantilla",
    readExample: "Ver ejemplo completo",
    detailTitle: (role) => `Ejemplo de currículum de ${role}`,
    detailLead: (role, templateName) =>
      `Un ejemplo completo y realista de currículum de ${role} con la plantilla ${templateName}. Usa su estructura, métricas y lista de palabras clave como base y sustituye cada dato por tu trayectoria real.`,
    detailPrimaryCta: "Crear currículum gratis",
    detailJobMatchCta: "Probar frente a una oferta",
    sheetFootnote:
      "Ejemplo ficticio de la biblioteca de profesiones de CV Sapiens. Sustituye siempre cada detalle por tu experiencia real: nunca inventes habilidades ni cifras.",
    recruiterScanTitle: "Qué revisan primero quienes seleccionan",
    keywordsTitle: "Palabras clave ATS y puntos fuertes del puesto",
    highlightsLabel: "Competencias clave",
    searchTermsLabel: "Términos relacionados en procesos de selección",
    tailoringTitle: "Cómo adaptar este ejemplo a la descripción de la oferta",
    tailoringJobMatchCta: "Comprobar encaje con una oferta real",
    recommendedTemplateTitle: "Plantilla recomendada",
    inspectTemplateLink: (name) => `Ver plantilla ${name}`,
    relatedTitle: "Más ejemplos de currículum en esta área",
    relatedLead:
      "Compara la redacción de logros y la agrupación de habilidades en puestos afines.",
    crossTitle: "¿Quieres adaptar tu currículum a una oferta concreta?",
    crossBody:
      "Pega la descripción de la oferta en el verificador ATS gratis de CV Sapiens para ver qué requisitos ya refleja tu borrador y cuáles faltan tal como están escritos.",
    crossJobMatchCta: "Abrir verificador ATS gratis",
    crossTemplatesCta: "Comparar 22 plantillas",
    crossBlogCta: "Leer guías de currículum",
    faqTitle: "Preguntas frecuentes",
    hubFaqs: [
      {
        question: "¿Puedo empezar desde uno de estos ejemplos en CV Sapiens?",
        answer:
          "Sí. CV Sapiens incluye los 20 ejemplos de profesión dentro del editor en español, inglés y portugués de Brasil. Elige un ejemplo inicial, sustituye la trayectoria de muestra por la tuya y descarga tu PDF gratis.",
      },
      {
        question: "¿Conviene copiar las viñetas del ejemplo palabra por palabra?",
        answer:
          "No. Aprovecha el ejemplo como referencia de estructura —verbo de acción, alcance y resultado concreto— con tus propios proyectos, herramientas y cifras. En CV Sapiens, las sugerencias de adaptación parten siempre de tu experiencia real.",
      },
      {
        question: "¿Cómo sé qué palabras clave incluir para mi puesto?",
        answer:
          "Parte siempre de la descripción de la oferta que te interesa. Pega la oferta y tu currículum en el verificador ATS gratis para ver qué requisitos aparecen exactos, por sinónimo o aún no figuran.",
      },
    ],
    detailFaqs: (meta, templateName) => [
      {
        question: `¿Qué plantilla de currículum encaja mejor para ${meta.labels.es}?`,
        answer: `En CV Sapiens, el ejemplo de ${meta.labels.es} utiliza la plantilla ${templateName} por su equilibrio entre claridad y jerarquía para este puesto. Puedes cambiar entre las 22 plantillas probadas en CI con un clic sin reescribir tu contenido.`,
      },
      {
        question: `¿Qué debe ir al principio de un currículum de ${meta.labels.es}?`,
        answer: `Incluye datos de contacto claros, un perfil profesional de 2 a 3 líneas con tu especialidad y tus competencias clave (${meta.highlights.es.join(", ")}), seguido de tu experiencia reciente con logros concretos.`,
      },
      {
        question: `¿Cómo comprobar si mi currículum de ${meta.labels.es} encaja con una oferta?`,
        answer: `Pega la descripción de la oferta y tu currículum en el verificador ATS gratis de CV Sapiens. Cuenta coincidencias exactas y sinónimos conocidos sin IA para mostrarte qué requisitos ya se ven y cuáles conviene redactar con mayor claridad.`,
      },
    ],
  },
};
