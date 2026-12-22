import { APP_URLS } from "./en";
import type { Content } from "./types";

export const content: Content = {
  meta: {
    title: "CV Sapiens | Crea tu currículum gratis y adáptalo a cada oferta",
    description:
      "Crea tu currículum gratis sin cuenta y pega la descripción de la oferta para adaptarlo con sus propias palabras. 22 plantillas probadas en ATS, PDF gratis y sin tarjeta.",
    ogImageAlt:
      "CV Sapiens — Pega la oferta y obtén tu currículum adaptado a ella. 22 plantillas probadas en ATS y descarga en PDF gratis.",
  },

  nav: {
    skip: "Ir al contenido",
    mainLabel: "Navegación principal",
    languageLabel: "Idioma",
    items: {
      templates: "Plantillas",
      examples: "Ejemplos",
      jobMatch: "Verificador ATS",
      blog: "Blog",
      pricing: "Precios",
    },
    links: [
      { label: "Cómo funciona", href: "#how-it-works" },
      { label: "Plantillas", href: "#templates" },
      { label: "Precios", href: "#pricing" },
      { label: "Preguntas", href: "#faq" },
    ],
    logIn: "Iniciar sesión",
    createResume: "Crear currículum",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    home: "Inicio de CV Sapiens",
  },

  hero: {
    title: "Pega la oferta. Obtén tu currículum adaptado a ella.",
    lead: "Crea tu currículum gratis sin cuenta y pega cualquier oferta para adaptarlo con las propias palabras del puesto.",
    primary: "Crear tu currículum",
    secondary: "Ver cómo funciona",
    trustLabel: "Incluido en el plan gratis",
    trust: ["Sin crear cuenta", "22 plantillas", "Descarga en PDF gratis"],
  },

  example: {
    scene: {
      label: "El kit de candidatura creándose a partir de la oferta de ejemplo",
      steps: [
        "Adaptando tu currículum a la oferta",
        "Escribiendo la carta de presentación",
        "Añadiendo la candidatura a tu tablero",
      ],
      done: "Kit listo: currículum, carta de presentación y una tarjeta en tu tablero",
      replay: "Ver de nuevo",
      applied: "Enviada",
      company: "Fieldnote",
    },
  },

  demo: {
    label:
      "Demostración del producto, 40 segundos: se pega una oferta en CV Sapiens y se convierte en un currículum adaptado, una carta de presentación, una tarjeta en el tablero y preparación para la entrevista",
    watch: "Ver demostración",
    length: "0:40",
    pause: "Pausar demostración",
    play: "Reproducir demostración",
    mute: "Silenciar",
    unmute: "Activar sonido",
    captions: "Inglés",
  },

  howItWorks: {
    title: "Entra una oferta. Sale un currículum adaptado.",
    lead: "Empieza con tu currículum base gratis y adapta una copia en tres pasos.",
    steps: [
      {
        title: "Pega la descripción de la oferta",
        body: "CV Sapiens lee lo que pide el puesto — títulos, herramientas y requisitos.",
      },
      {
        title: "Mantén solo lo que es cierto",
        body: "Cada sugerencia usa las palabras de la propia oferta. Nada cambia hasta que lo aceptes.",
      },
      {
        title: "Descarga en cualquier plantilla",
        body: "Exporta en PDF o Word. Tu currículum base original permanece intacto.",
      },
    ],
    paste: {
      label: "Descripción de la oferta",
      text: "Customer Success Manager, Fieldnote (Remoto). Qué necesitas: 3+ años en éxito del cliente, onboarding de nuevos clientes, HubSpot o Salesforce, renovaciones y expansión…",
      counts: "161 palabras pegadas",
    },
    suggestion: {
      where: "Experiencia · Bookwell",
      before: "Ayudaba a los nuevos clientes a empezar a usar la plataforma.",
      after: "Dirigí el onboarding de más de 40 nuevas cuentas por trimestre.",
      why: "Coincide con “onboarding de nuevos clientes” usando datos que ya están en tu resumen.",
      keep: "Mantener",
      skip: "Omitir",
      undo: "Deshacer",
      kept: "Mantenido",
      skipped: "Omitido",
      matchLabel: "Encaje con la oferta",
      matchOf: "de 6 obligatorios presentes",
      groupLabel: "Cambio sugerido",
    },
    download: {
      label: "Copia adaptada",
      file: "Rachel-Morgan-Fieldnote.pdf",
      formats: ["PDF", "DOCX", "TXT"],
    },
  },

  showcase: {
    title: "Un currículum con buena presencia.",
    lead: "22 plantillas probadas para que el software de selección lea cada palabra. Personaliza colores, tipografías y espaciado.",
    points: [
      "22 plantillas, de clásicas a audaces",
      "PDF y Word, por debajo de 2,5 MB",
      "Las 22 gratis — sin cuenta para empezar",
    ],
    primary: "Crear tu currículum",
    browseAll: "Ver las 22 plantillas",
    sample: "Descargar PDF de muestra",
    switcherLabel: "Vista previa de plantillas de currículum",
    showTemplatePrefix: "Ver plantilla:",
    templates: [
      {
        id: "slant",
        name: "Slant",
        tag: "Azul marino profesional",
        src: "/showcase/rachel-morgan-slant-navy.png",
        width: 1800,
        height: 2546,
        alt: "Currículum de una página de Rachel Morgan para Customer Success Manager con la plantilla Slant y encabezado azul marino",
      },
      {
        id: "poster",
        name: "Poster",
        tag: "Editorial con carácter",
        src: "/showcase/rachel-morgan-poster.png",
        width: 1800,
        height: 2546,
        alt: "Currículum de una página de Rachel Morgan para Customer Success Manager con la plantilla Poster",
      },
    ],
    pdf: "/showcase/rachel-morgan-slant-navy.pdf",
    thumbCaption: "Plantilla Slant · 1 página",
  },

  kit: {
    title: "Todo lo demás que pide esa oferta",
    lead: "En cualquier plan de pago, cada oferta se convierte en un kit de candidatura organizado.",
    tabsLabel: "Funciones del kit de candidatura",
    matchCta: "Probar verificador ATS gratis",
    items: [
      {
        id: "match",
        title: "Encaje con la oferta",
        body: "Cuenta qué requisitos aparecen en tu currículum — palabras exactas o sinónimos, sin conjeturas de IA.",
      },
      {
        id: "letter",
        title: "Carta de presentación",
        body: "Redactada para el puesto a partir de tu currículum, lista para editar y exportar.",
      },
      {
        id: "board",
        title: "Seguimiento de candidaturas",
        body: "Sigue cada puesto desde Enviada hasta Ronda final junto a los archivos exactos que enviaste.",
      },
      {
        id: "prep",
        title: "Preparación para la entrevista",
        body: "Preguntas probables, historias de tu currículum y práctica de respuestas con comentarios.",
      },
    ],
    match: {
      title: "Encaje con la oferta",
      found: "5",
      of: "de 6 obligatorios presentes",
      rows: [
        { requirement: "Gestión de cuentas", label: "Encontrado como sinónimo", status: "found" },
        { requirement: "Onboarding de clientes", label: "Encontrado", status: "found" },
        { requirement: "HubSpot", label: "Encontrado", status: "found" },
        {
          requirement: "Renovaciones y expansión",
          label: "No encontrado tal cual",
          status: "missing",
        },
      ],
      footnote: "Comparado con las palabras de la propia oferta y sinónimos conocidos, sin IA.",
    },
    letter: {
      title: "Carta de presentación · Fieldnote",
      greeting: "Estimado equipo de Fieldnote:",
      body: "Durante los últimos tres años he gestionado 120 cuentas de pequeñas empresas en una compañía de software de reservas, dirigiendo el onboarding de más de 40 nuevas cuentas cada trimestre.",
      signoff: "Saludos, Rachel Morgan",
    },
    board: {
      title: "Embudo de candidaturas",
      stagesLabel: "Etapas del embudo",
      stages: ["Guardada", "Enviada", "Preselección", "Ronda final"],
      activeStage: "Enviada",
      company: "Fieldnote",
      role: "Customer Success Manager",
      meta: "Currículum adaptado · Carta de presentación · Notas de entrevista",
      exports: ["PDF", "DOCX", "Paquete"],
    },
    prep: {
      title: "Preparación para la entrevista",
      question: "Cuéntanos sobre una cuenta que estaba a punto de marcharse. ¿Qué hiciste?",
      tip: "Historia de tu currículum: informes mensuales de abandono y retención que detectaron a tiempo las cuentas en riesgo.",
    },
  },

  trust: [
    {
      title: "Tú sigues siendo el autor",
      body: "Cada sugerencia parte de tu propio currículum, y nada cambia hasta que lo apruebes.",
    },
    {
      title: "Sin renovaciones sorpresa",
      body: "El pase de 5 días es un pago único y termina por sí solo.",
    },
    {
      title: "Privado por defecto",
      body: "Tu currículum nunca se vende ni se usa para entrenar modelos de IA.",
    },
  ],

  pricing: {
    title: "Crea tu currículum gratis. Paga solo cuando envíes candidaturas.",
    lead: "Diseña y descarga tu PDF gratis. Activa los kits de candidatura cuando tengas ofertas a las que responder.",
    trustLabel: "Nuestros compromisos",
    perDay: "al día",
    plans: [
      {
        id: "free",
        name: "Gratis",
        price: "$0",
        cadence: "para siempre",
        summary: "Crea tu currículum base y tu carta de presentación.",
        cta: "Crear tu currículum",
        terms: "Sin cuenta para empezar · sin tarjeta",
      },
      {
        id: "pass",
        name: "Pase de 5 días",
        price: "$9.90",
        cadence: "pago único",
        summary: "Acceso completo durante cinco días. Pensado para una semana de candidaturas.",
        cta: "Comprar pase de 5 días",
        terms: "Pago único · no se renueva",
        perDay: "$1.98",
        badge: "La forma más fácil de probar",
      },
      {
        id: "monthly",
        name: "Mensual",
        price: "$24.90",
        cadence: "al mes",
        summary: "Para una búsqueda que dura varias semanas.",
        cta: "Elegir Mensual",
        terms: "Renovación mensual · cancela cuando quieras",
        perDay: "$0.83",
      },
      {
        id: "quarterly",
        name: "3 meses",
        price: "$59.90",
        cadence: "/ 3 meses",
        summary: "$19.97/mes — 20% menos que el plan Mensual.",
        cta: "Elegir 3 meses",
        terms: "Renovación cada 3 meses · cancela cuando quieras",
        perDay: "$0.67",
        badge: "Menor precio al mes",
      },
    ],
    freeIncludesTitle: "El plan Gratis incluye",
    freeIncludes: [
      "1 currículum y 1 carta de presentación",
      "Las 22 plantillas y estilo personalizado",
      "Descargas en PDF y TXT",
      "Sin cuenta para empezar a editar",
    ],
    premiumTitle: "En todos los planes de pago, incluido el pase",
    premiumIncludes: [
      "Currículum adaptado y carta para cada oferta",
      "Encaje con la oferta en cada candidatura",
      "Preparación para la entrevista con comentarios",
      "Importar un currículum existente (PDF)",
      "Currículums y cartas ilimitados",
      "Word (DOCX), paquetes y 40 acciones de IA/día",
    ],
    note: "Crea una cuenta gratis solo cuando quieras descargar tu PDF o mejorar tu plan. Precios en dólares estadounidenses (USD).",
  },

  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿La descarga en PDF es realmente gratis?",
        answer:
          "Sí. Crea tu currículum sin cuenta y abre una cuenta gratis — sin tarjeta — para guardarlo y descargarlo en PDF o TXT. Los kits de candidatura, archivos Word y funciones de IA requieren un plan de pago.",
      },
      {
        question: "¿Se renueva el pase de 5 días?",
        answer:
          "No. Es un pago único de $9.90 USD y termina después de cinco días. Los planes Mensual y de 3 meses se pueden cancelar en cualquier momento desde tu cuenta.",
      },
      {
        question: "¿Puedo elegir qué sugerencias de adaptación conservar?",
        answer:
          "Sí. Cada cambio sugerido parte de lo que ya dice tu currículum, y nada cambia a menos que hagas clic en Mantener.",
      },
      {
        question: "¿Mi currículum pasará un ATS?",
        answer:
          "Ninguna herramienta puede garantizar entrevistas, pero las 22 plantillas se prueban en CI para que los lectores de PDF extraigan cada palabra, y el encaje con la oferta compara tu currículum con los términos exactos del anuncio.",
      },
      {
        question: "¿Qué pasa con la privacidad y otros idiomas?",
        answer:
          "Nunca vendemos tus datos ni entrenamos modelos de IA con tu currículum (las funciones de IA usan la API de OpenAI). Tanto los documentos como la aplicación admiten español, inglés y portugués de Brasil.",
      },
    ],
    privacyLink: "Leer la política de privacidad",
  },

  finalCta: {
    title: "Crea tu currículum gratis. Adáptalo a cada oferta.",
    body: "Empieza en el editor ahora mismo — no necesitas cuenta hasta descargar tu PDF.",
    primary: "Crear tu currículum",
    reassurance: "PDF gratis · Sin tarjeta.",
  },

  stickyCta: {
    text: "PDF gratis · sin cuenta para empezar",
    action: "Crear currículum",
  },

  footer: {
    tagline: "Crea tu currículum gratis. Adáptalo a cada oferta.",
    cast: "Los personajes de CV Sapiens",
    navLabel: "Pie de página",
    columns: {
      product: {
        title: "Producto",
        howItWorks: "Cómo funciona",
        pricing: "Precios",
        faq: "Preguntas frecuentes",
        builder: "Editor de currículum",
        logIn: "Iniciar sesión",
      },
      templatesAndExamples: {
        title: "Plantillas y ejemplos",
        allTemplates: "Las 22 plantillas",
        allExamples: "Ejemplos de currículum",
        templateClassic: "Plantilla Classic",
        templateModern: "Plantilla Modern",
        templateSlant: "Plantilla Slant",
        templatePoster: "Plantilla Poster",
        exampleProjectManager: "Currículum de Gestor de Proyectos",
        exampleDataAnalyst: "Currículum de Analista de Datos",
      },
      toolsAndBlog: {
        title: "Herramientas gratis y guías",
        jobMatch: "Verificador ATS gratis",
        blog: "Guías de búsqueda de empleo",
      },
      languages: {
        title: "Idiomas",
      },
    },
    links: [
      { label: "Cómo funciona", href: "#how-it-works" },
      { label: "Plantillas", href: "#templates" },
      { label: "Precios", href: "#pricing" },
      { label: "Preguntas", href: "#faq" },
      { label: "Iniciar sesión", href: APP_URLS.logIn },
    ],
    legal: [
      { label: "Términos", href: APP_URLS.terms },
      { label: "Privacidad", href: APP_URLS.privacy },
    ],
    copyright: "© 2026 CV Sapiens",
  },
};
