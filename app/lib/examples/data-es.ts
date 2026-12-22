import type { ProfessionResumeDataset } from './types';

export const PROFESSION_SEEDS_ES: ProfessionResumeDataset = {
  softwareEngineer: {
    personalDetails: { firstName: 'Lucía', lastName: 'Fernández', jobTitle: 'Ingeniera de Software' },
    contactInformation: {
      email: 'lucia.fernandez@example.com',
      phone: '+34 612 345 678',
      location: 'Madrid, España',
      linkedin: 'lucia-fernandez',
      github: 'luciafernandez',
    },
    summary:
      'Ingeniera de software con seis años de experiencia creando aplicaciones web y API para comercio electrónico y medios de pago. Enfocada en servicios fiables en TypeScript, interfaces ágiles y revisiones de código claras.',
    employmentHistory: [
      {
        position: 'Ingeniera de Software',
        company: 'Cestalia',
        location: 'Madrid',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Desarrollé la API de pago en TypeScript y Node.js, gestionando 40.000 pedidos al día con un 99,95 % de disponibilidad.',
          'Reduje un 35 % el tiempo de carga de las páginas de producto con renderizado en el servidor y caché en Redis.',
          'Acompaño a dos desarrolladores júnior y reviso más de 15 pull requests cada semana.',
        ],
      },
      {
        position: 'Desarrolladora de Software',
        company: 'Pagos Ágiles',
        location: 'Valencia',
        startDate: '2019-06',
        endDate: '2022-02',
        bullets: [
          'Creé funciones en React para el panel de comercios utilizado a diario por 8.000 pequeñas empresas.',
          'Aumenté la cobertura de pruebas automatizadas del 45 % al 80 %, reduciendo a la mitad los fallos en producción.',
          'Automaticé los informes mensuales de facturación y ahorré dos jornadas al mes al equipo financiero.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Ingeniería Informática',
        institution: 'Universidad Politécnica del Sur',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'TypeScript', level: 'Expert' },
      { name: 'React', level: 'Advanced' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'PostgreSQL', level: 'Advanced' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'Docker', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  productManager: {
    personalDetails: { firstName: 'Javier', lastName: 'Serrano', jobTitle: 'Product Manager' },
    contactInformation: {
      email: 'javier.serrano@example.com',
      phone: '+34 622 418 902',
      location: 'Barcelona, España',
      linkedin: 'javierserrano-pm',
    },
    summary:
      'Product Manager con cinco años de experiencia liderando equipos de onboarding, facturación y flujos B2B SaaS. Convierte entrevistas con clientes y datos de embudo en hojas de ruta que elevan activación y retención.',
    employmentHistory: [
      {
        position: 'Product Manager',
        company: 'Norte Digital SaaS',
        location: 'Barcelona',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Rediseñé el onboarding autogestionado junto a diseño e ingeniería, subiendo la activación a 14 días del 29 % al 44 %.',
          'Lancé planes de equipo por uso que aportaron 1,2 M€ en ingresos recurrentes netos en nueve meses.',
          'Realicé más de 45 entrevistas de descubrimiento y alineé OKR trimestrales en dos equipos.',
        ],
      },
      {
        position: 'Associate Product Manager',
        company: 'Puerto Cloud',
        location: 'Madrid',
        startDate: '2020-01',
        endDate: '2022-04',
        bullets: [
          'Gestioné el backlog de informes para 12.000 cuentas activas, reduciendo consultas de soporte en un 38 %.',
          'Definí experimentos A/B y análisis SQL para priorizar entregas con impacto medible.',
          'Elaboré guías de lanzamiento junto a ventas y atención al cliente.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Administración y Dirección de Empresas',
        institution: 'Universidad Autónoma de Barcelona',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Estrategia de Producto', level: 'Expert' },
      { name: 'Descubrimiento de Producto', level: 'Advanced' },
      { name: 'SQL y Analítica de Embudo', level: 'Advanced' },
      { name: 'Priorización de Roadmap', level: 'Expert' },
      { name: 'Pruebas A/B', level: 'Advanced' },
      { name: 'Jira y Linear', level: 'Advanced' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  dataAnalyst: {
    personalDetails: { firstName: 'Valeria', lastName: 'Gómez', jobTitle: 'Analista de Datos' },
    contactInformation: {
      email: 'valeria.gomez@example.com',
      phone: '+52 55 4123 8890',
      location: 'Ciudad de México, México',
      linkedin: 'valeriagomez-datos',
    },
    summary:
      'Analista de datos con cuatro años de experiencia transformando datos de producto, marketing e ingresos en cuadros de mando claros y recomendaciones ejecutivas. Sólida base en SQL, Python y Power BI.',
    employmentHistory: [
      {
        position: 'Analista de Datos',
        company: 'Comercio Central',
        location: 'Ciudad de México',
        startDate: '2022-08',
        current: true,
        bullets: [
          'Construí tableros en Power BI y SQL para seguir adquisición, retención y margen en seis canales.',
          'Detecté una caída en el flujo de pago cuya corrección recuperó 380.000 USD en ingresos anuales.',
          'Automaticé reportes semanales en Python, ahorrando 12 horas semanales de trabajo manual.',
        ],
      },
      {
        position: 'Analista Júnior de Business Intelligence',
        company: 'Grupo Comercial Norte',
        location: 'Monterrey',
        startDate: '2020-07',
        endDate: '2022-07',
        bullets: [
          'Mantuve vistas SQL estandarizadas para 140 tiendas, mejorando un 11 % la precisión del pronóstico.',
          'Analicé el retorno de campañas estacionales para asignar el presupuesto trimestral de marketing.',
          'Concilié tablas de pedidos y devoluciones con finanzas logrando un 99,9 % de precisión.',
        ],
      },
    ],
    education: [
      {
        degree: 'Licenciatura',
        field: 'Matemáticas Aplicadas y Estadística',
        institution: 'Universidad Nacional Autónoma de México',
        startDate: '2016-08',
        endDate: '2020-06',
      },
    ],
    skills: [
      { name: 'SQL', level: 'Expert' },
      { name: 'Python', level: 'Advanced' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'Tableau', level: 'Advanced' },
      { name: 'Excel Avanzado', level: 'Expert' },
      { name: 'Análisis Estadístico', level: 'Advanced' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  uxDesigner: {
    personalDetails: { firstName: 'Paula', lastName: 'Morales', jobTitle: 'Diseñadora UX/UI' },
    contactInformation: {
      email: 'paula.morales@example.com',
      phone: '+34 633 219 844',
      location: 'Madrid, España',
      linkedin: 'paulamorales-ux',
    },
    summary:
      'Diseñadora UX/UI con cinco años de experiencia creando productos web y móviles desde la investigación hasta sistemas de diseño en Figma. Combina pruebas de usabilidad con una jerarquía visual clara.',
    employmentHistory: [
      {
        position: 'Product Designer Sénior',
        company: 'SaludClara Digital',
        location: 'Madrid',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Rediseñé la reserva de citas en móvil y escritorio, elevando la tasa de finalización en un 26 %.',
          'Creé y documenté un sistema de diseño de 90 componentes en Figma usado por tres equipos.',
          'Realicé pruebas de usabilidad quincenales con más de 60 pacientes y coordinadores de clínica.',
        ],
      },
      {
        position: 'Diseñadora UX/UI',
        company: 'Estudio Faro',
        location: 'Valencia',
        startDate: '2019-09',
        endDate: '2022-03',
        bullets: [
          'Entregué flujos completos, prototipos interactivos y especificaciones para 10 clientes SaaS.',
          'Mejoré el contraste WCAG AA y la navegación con teclado en aplicaciones web.',
          'Reduje un 40 % los ajustes de interfaz durante los sprints junto a desarrollo front-end.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Diseño Digital e Interacción',
        institution: 'Universidad Complutense de Madrid',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Figma', level: 'Expert' },
      { name: 'Investigación UX', level: 'Advanced' },
      { name: 'Design Systems', level: 'Expert' },
      { name: 'Prototipado Interactivo', level: 'Advanced' },
      { name: 'Accesibilidad (WCAG)', level: 'Advanced' },
      { name: 'Arquitectura de Información', level: 'Advanced' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  graphicDesigner: {
    personalDetails: { firstName: 'Mateo', lastName: 'Vargas', jobTitle: 'Diseñador Gráfico' },
    contactInformation: {
      email: 'mateo.vargas@example.com',
      phone: '+57 310 555 8124',
      location: 'Bogotá, Colombia',
      linkedin: 'mateovargas-diseno',
    },
    summary:
      'Diseñador gráfico con cinco años de experiencia en identidad visual, empaques y campañas digitales. Equilibra tipografía cuidada y narrativa visual con producción ágil para impresión y web.',
    employmentHistory: [
      {
        position: 'Diseñador Gráfico',
        company: 'Brisa Natural Marca',
        location: 'Bogotá',
        startDate: '2021-10',
        current: true,
        bullets: [
          'Desarrollé la identidad y empaques de cuatro líneas distribuidas en más de 1.200 puntos de venta.',
          'Creé plantillas para anuncios y boletines que incrementaron un 22 % la tasa de clics.',
          'Gestioné artes finales y pruebas de imprenta en más de 30 catálogos y materiales de feria.',
        ],
      },
      {
        position: 'Diseñador Gráfico Júnior',
        company: 'Agencia Cordillera',
        location: 'Bogotá',
        startDate: '2019-07',
        endDate: '2021-09',
        bullets: [
          'Diseñé manuales de marca, presentaciones comerciales y piezas digitales para 15 clientes.',
          'Organicé librerías de recursos en Adobe Creative Cloud, reduciendo un 30 % el tiempo de cambios.',
          'Realicé retoque fotográfico y preparación de archivos CMYK y RGB.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Diseño Gráfico',
        institution: 'Universidad Nacional de Colombia',
        startDate: '2015-02',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Adobe Illustrator', level: 'Expert' },
      { name: 'Adobe Photoshop', level: 'Expert' },
      { name: 'Adobe InDesign', level: 'Advanced' },
      { name: 'Identidad Visual', level: 'Advanced' },
      { name: 'Tipografía y Maquetación', level: 'Expert' },
      { name: 'Figma', level: 'Intermediate' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  projectManager: {
    personalDetails: { firstName: 'Andrés', lastName: 'Navarro', jobTitle: 'Gestor de Proyectos' },
    contactInformation: {
      email: 'andres.navarro@example.com',
      phone: '+34 644 301 772',
      location: 'Madrid, España',
      linkedin: 'andresnavarro-pmp',
    },
    summary:
      'Gestor de proyectos certificado PMP con seis años de experiencia liderando implantaciones de software y mejoras operativas en plazo y presupuesto.',
    employmentHistory: [
      {
        position: 'Gestor de Proyectos',
        company: 'Sistemas Ibéricos',
        location: 'Madrid',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Entregué 14 implantaciones corporativas con un 96 % de cumplimiento en plazo y presupuesto.',
          'Instauré revisiones semanales de riesgos y dependencias, reduciendo escalados tardíos en un 40 %.',
          'Coordiné proveedores, presupuestos e informes ejecutivos para cinco áreas funcionales.',
        ],
      },
      {
        position: 'Coordinador de Proyectos',
        company: 'Consultoría Cumbre',
        location: 'Bilbao',
        startDate: '2019-04',
        endDate: '2021-12',
        bullets: [
          'Seguí hitos, recursos y presupuestos en ocho frentes simultáneos de migración de ERP.',
          'Estandaricé tableros en Jira y Asana, reduciendo la preparación inicial de cinco días a uno.',
          'Facilité ceremonias ágiles y planes de mejora para 25 profesionales.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Ingeniería de Organización Industrial',
        institution: 'Universidad Carlos III de Madrid',
        startDate: '2014-09',
        endDate: '2018-06',
      },
    ],
    skills: [
      { name: 'Planificación de Proyectos', level: 'Expert' },
      { name: 'Agile y Scrum', level: 'Advanced' },
      { name: 'Control de Riesgos y Presupuesto', level: 'Advanced' },
      { name: 'Comunicación con Stakeholders', level: 'Expert' },
      { name: 'Jira y Asana', level: 'Advanced' },
      { name: 'Mejora de Procesos', level: 'Advanced' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  accountant: {
    personalDetails: { firstName: 'Clara', lastName: 'Herrera', jobTitle: 'Contable' },
    contactInformation: {
      email: 'clara.herrera@example.com',
      phone: '+34 655 128 490',
      location: 'Sevilla, España',
      linkedin: 'claraherrera-contable',
    },
    summary:
      'Contable con seis años de experiencia en cierres mensuales, conciliaciones bancarias, obligaciones fiscales y preparación de estados financieros para empresas medianas.',
    employmentHistory: [
      {
        position: 'Contable Sénior',
        company: 'Suministros del Sur',
        location: 'Sevilla',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Reduje el cierre contable mensual de nueve a cinco días laborables estandarizando listas de verificación.',
          'Concilié cuentas a pagar, cobrar y saldos intragrupo sin incidencias en auditoría externa.',
          'Elaboré balances trimestrales, cuentas de resultados y soporte documental para auditores.',
        ],
      },
      {
        position: 'Técnica Contable',
        company: 'Asesoría Guadalquivir',
        location: 'Sevilla',
        startDate: '2019-07',
        endDate: '2022-01',
        bullets: [
          'Gestioné contabilidad, nóminas e impuestos trimestrales para una cartera de 22 pymes.',
          'Detecté cargos duplicados de proveedores en revisiones trimestrales ahorrando 58.000 €.',
          'Migré la contabilidad de 12 clientes a ERP en la nube con conciliación histórica completa.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Finanzas y Contabilidad',
        institution: 'Universidad de Sevilla',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Cierre Contable y NIIF', level: 'Expert' },
      { name: 'Conciliación Bancaria', level: 'Expert' },
      { name: 'Fiscalidad e Impuestos', level: 'Advanced' },
      { name: 'SAP y A3ERP', level: 'Advanced' },
      { name: 'Auditoría Interna', level: 'Advanced' },
      { name: 'Microsoft Excel', level: 'Expert' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  financialAnalyst: {
    personalDetails: { firstName: 'Diego', lastName: 'Castillo', jobTitle: 'Analista Financiero' },
    contactInformation: {
      email: 'diego.castillo@example.com',
      phone: '+52 55 3290 4418',
      location: 'Ciudad de México, México',
      linkedin: 'diegocastillo-finanzas',
    },
    summary:
      'Analista financiero con cinco años de experiencia en FP&A, presupuestos anuales, modelado en Excel y análisis de desviaciones para respaldar decisiones directivas.',
    employmentHistory: [
      {
        position: 'Analista Financiero Sénior',
        company: 'Soluciones Nube Latam',
        location: 'Ciudad de México',
        startDate: '2022-06',
        current: true,
        bullets: [
          'Elaboré el presupuesto operativo anual y la proyección móvil de flujo de caja a 12 meses para seis áreas.',
          'Diseñé modelos de rentabilidad por segmento que impulsaron ajustes de tarifas, elevando el margen bruto en 3,2 puntos.',
          'Preparé informes mensuales de presupuesto frente a real para dirección y consejo.',
        ],
      },
      {
        position: 'Analista Financiero',
        company: 'Logística Andina',
        location: 'Ciudad de México',
        startDate: '2020-02',
        endDate: '2022-05',
        bullets: [
          'Evalué proyectos de inversión mediante modelos de VAN, TIR y sensibilidad.',
          'Automaticé reportes regionales de resultados en Excel y Power BI, reduciendo un 50 % el tiempo de cierre.',
          'Apoyé la renegociación de contratos de transporte con ahorros anuales de 320.000 USD.',
        ],
      },
    ],
    education: [
      {
        degree: 'Licenciatura',
        field: 'Finanzas',
        institution: 'Instituto Tecnológico de México',
        startDate: '2016-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'FP&A y Presupuestos', level: 'Expert' },
      { name: 'Modelado Financiero', level: 'Expert' },
      { name: 'Análisis de Desviaciones', level: 'Advanced' },
      { name: 'Excel Avanzado', level: 'Expert' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'SQL', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  humanResources: {
    personalDetails: {
      firstName: 'Sofía',
      lastName: 'Méndez',
      jobTitle: 'Especialista en Recursos Humanos',
    },
    contactInformation: {
      email: 'sofia.mendez@example.com',
      phone: '+34 661 890 314',
      location: 'Barcelona, España',
      linkedin: 'sofiamendez-rrhh',
    },
    summary:
      'Especialista en Recursos Humanos con cinco años de experiencia en selección de talento de principio a fin, onboarding, administración de personal y gestión de beneficios.',
    employmentHistory: [
      {
        position: 'Especialista en Recursos Humanos',
        company: 'Horizonte Tech',
        location: 'Barcelona',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Gestioné más de 65 procesos de selección anuales, reduciendo el tiempo medio de cobertura de 48 a 31 días.',
          'Rediseñé el plan de acogida de 30-60-90 días, logrando un 94 % de satisfacción entre nuevas incorporaciones.',
          'Administré altas, permisos, beneficios y registros en HRIS para una plantilla de 240 personas.',
        ],
      },
      {
        position: 'Técnica de Selección y Personas',
        company: 'Grupo Clínico Mediterráneo',
        location: 'Barcelona',
        startDate: '2019-08',
        endDate: '2022-02',
        bullets: [
          'Coordiné más de 400 entrevistas y mantuve actualizados los procesos en el ATS.',
          'Atendí consultas diarias de nómina, vacaciones y políticas internas en menos de 24 horas.',
          'Acompañé ciclos semestrales de evaluación del desempeño con un 98 % de participación.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Relaciones Laborales y Recursos Humanos',
        institution: 'Universidad de Barcelona',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Selección de Talento', level: 'Expert' },
      { name: 'Onboarding', level: 'Expert' },
      { name: 'HRIS (Workday, Factorial)', level: 'Advanced' },
      { name: 'Compensación y Beneficios', level: 'Advanced' },
      { name: 'Evaluación del Desempeño', level: 'Advanced' },
      { name: 'Normativa Laboral', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  digitalMarketing: {
    personalDetails: {
      firstName: 'Camila',
      lastName: 'Rojas',
      jobTitle: 'Especialista en Marketing Digital',
    },
    contactInformation: {
      email: 'camila.rojas@example.com',
      phone: '+56 9 8234 5510',
      location: 'Santiago, Chile',
      linkedin: 'camilarojas-mkt',
    },
    summary:
      'Especialista en marketing digital con cinco años de experiencia escalando campañas de pago, SEO y correo automatizado para comercio electrónico y software SaaS.',
    employmentHistory: [
      {
        position: 'Especialista en Marketing Digital',
        company: 'Costa Viva Tienda',
        location: 'Santiago',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Gestioné campañas en Google Ads y Meta Ads mejorando el retorno publicitario de 2,8x a 4,1x.',
          'Incrementé el tráfico orgánico no de marca en un 78 % anual mediante SEO técnico y páginas de categoría.',
          'Creé flujos automatizados de bienvenida y carrito abandonado que generaron el 24 % de los ingresos mensuales.',
        ],
      },
      {
        position: 'Coordinadora de Marketing',
        company: 'Agencia Pacífico Digital',
        location: 'Santiago',
        startDate: '2019-10',
        endDate: '2022-03',
        bullets: [
          'Ejecuté pruebas A/B en páginas de destino de 12 clientes, elevando la conversión media un 19 %.',
          'Configuré informes semanales de atribución en GA4 y Looker Studio.',
          'Coordiné más de 40 campañas estacionales junto a redacción y diseño.',
        ],
      },
    ],
    education: [
      {
        degree: 'Licenciatura',
        field: 'Marketing y Publicidad',
        institution: 'Universidad de Chile',
        startDate: '2015-03',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Google Ads y Meta Ads', level: 'Expert' },
      { name: 'SEO y Estrategia de Contenidos', level: 'Advanced' },
      { name: 'Google Analytics 4', level: 'Advanced' },
      { name: 'Email Marketing', level: 'Advanced' },
      { name: 'Optimización de Conversión', level: 'Advanced' },
      { name: 'Looker Studio', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  salesRepresentative: {
    personalDetails: {
      firstName: 'Martín',
      lastName: 'Silva',
      jobTitle: 'Representante de Ventas',
    },
    contactInformation: {
      email: 'martin.silva@example.com',
      phone: '+34 677 412 098',
      location: 'Madrid, España',
      linkedin: 'martinsilva-ventas',
    },
    summary:
      'Representante de ventas B2B con cinco años de experiencia gestionando el ciclo comercial completo, negociando contratos de mediana empresa y superando objetivos trimestrales.',
    employmentHistory: [
      {
        position: 'Ejecutivo de Cuentas B2B',
        company: 'NubeFactura',
        location: 'Madrid',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Superé la cuota anual durante tres años consecutivos (118 % de cumplimiento medio), cerrando 1,1 M€ en nuevos contratos.',
          'Reduje el ciclo medio de venta de 54 a 36 días con reuniones de diagnóstico y planes de cierre claros.',
          'Impulsé un programa de referidos con clientes actuales que aportó el 22 % del pipeline trimestral.',
        ],
      },
      {
        position: 'Sales Development Representative (SDR)',
        company: 'RutaClara Tecnología',
        location: 'Madrid',
        startDate: '2019-09',
        endDate: '2021-12',
        bullets: [
          'Concerté más de 35 demostraciones cualificadas por trimestre mediante prospección saliente.',
          'Mantuve el CRM actualizado en Salesforce y HubSpot con un 74 % de conversión a oportunidad.',
          'Formé a cuatro nuevos SDR en técnicas de prospección y manejo de objeciones.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Comercio y Marketing',
        institution: 'Universidad Rey Juan Carlos',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Ventas Consultivas B2B', level: 'Expert' },
      { name: 'Prospección y Pipeline', level: 'Expert' },
      { name: 'Negociación y Cierre', level: 'Advanced' },
      { name: 'Salesforce y HubSpot', level: 'Advanced' },
      { name: 'Previsión de Ventas', level: 'Advanced' },
      { name: 'Presentaciones Comerciales', level: 'Expert' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  customerSuccess: {
    personalDetails: {
      firstName: 'Elena',
      lastName: 'Vega',
      jobTitle: 'Customer Success Manager',
    },
    contactInformation: {
      email: 'elena.vega@example.com',
      phone: '+34 688 509 213',
      location: 'Madrid, España',
      linkedin: 'elenavega-cs',
    },
    summary:
      'Customer Success Manager con seis años de experiencia en software B2B gestionando carteras recurrentes desde la puesta en marcha hasta la renovación y expansión.',
    employmentHistory: [
      {
        position: 'Customer Success Manager',
        company: 'AgendaPro Software',
        location: 'Madrid',
        startDate: '2021-03',
        current: true,
        bullets: [
          'Gestioné una cartera de 120 cuentas B2B en HubSpot logrando un 94 % de retención bruta y 112 % neta.',
          'Lideré el onboarding de más de 40 cuentas por trimestre, reduciendo un 30 % el tiempo hasta el primer valor.',
          'Creé informes mensuales de salud de cuenta que alertaban sobre riesgos 60 días antes de la renovación.',
        ],
      },
      {
        position: 'Especialista de Cuentas',
        company: 'CampoNota SaaS',
        location: 'Madrid',
        startDate: '2018-09',
        endDate: '2021-02',
        bullets: [
          'Dirigí revisiones trimestrales de negocio (QBR) y sesiones formativas para 85 pequeñas empresas.',
          'Trasladé peticiones clave al equipo de producto, elevando el NPS en 14 puntos.',
          'Detecté oportunidades de ampliación que generaron 190.000 € en ingresos adicionales.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Comunicación Corporativa',
        institution: 'Universidad Autónoma de Madrid',
        startDate: '2014-09',
        endDate: '2018-06',
      },
    ],
    skills: [
      { name: 'Onboarding de Clientes', level: 'Expert' },
      { name: 'Renovaciones y Upsell', level: 'Expert' },
      { name: 'HubSpot y Salesforce', level: 'Advanced' },
      { name: 'Control de Churn y NPS', level: 'Advanced' },
      { name: 'Revisiones Trimestrales (QBR)', level: 'Advanced' },
      { name: 'Fidelización B2B', level: 'Expert' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  customerService: {
    personalDetails: {
      firstName: 'Natalia',
      lastName: 'Cruz',
      jobTitle: 'Especialista en Atención al Cliente',
    },
    contactInformation: {
      email: 'natalia.cruz@example.com',
      phone: '+57 315 555 4920',
      location: 'Medellín, Colombia',
      linkedin: 'nataliacruz-soporte',
    },
    summary:
      'Especialista en atención al cliente con cuatro años de experiencia resolviendo consultas de chat, correo y teléfono con alta satisfacción (CSAT) y resolución en el primer contacto.',
    employmentHistory: [
      {
        position: 'Especialista Sénior de Atención al Cliente',
        company: 'Hogar Práctico Online',
        location: 'Medellín',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Resolví más de 65 consultas diarias en Zendesk por chat, correo y voz con un 97 % de satisfacción (CSAT).',
          'Mantuve un 86 % de resolución en el primer contacto en incidencias de facturación, envíos y garantías.',
          'Redacté 28 artículos de centro de ayuda que redujeron en un 21 % las preguntas repetitivas.',
        ],
      },
      {
        position: 'Agente de Soporte al Cliente',
        company: 'Claridad Telecom',
        location: 'Medellín',
        startDate: '2020-04',
        endDate: '2022-04',
        bullets: [
          'Acompañé a clientes en altas y resolución de incidencias manteniendo tiempos medios bajo 6 minutos.',
          'Gestioné reclamaciones de facturación logrando retener más de 180 clientes al año.',
          'Apoyé la formación de cinco nuevos agentes mediante escuchas y seguimiento de calidad.',
        ],
      },
    ],
    education: [
      {
        degree: 'Técnico Superior',
        field: 'Gestión Comercial y Servicio al Cliente',
        institution: 'Instituto Tecnológico Metropolitano',
        startDate: '2018-02',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'Soporte Omnicanal', level: 'Expert' },
      { name: 'Zendesk e Intercom', level: 'Advanced' },
      { name: 'Gestión de Reclamaciones', level: 'Expert' },
      { name: 'Base de Conocimiento', level: 'Advanced' },
      { name: 'Pedidos y Facturación', level: 'Advanced' },
      { name: 'Control de Calidad', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Conversational' },
    ],
  },

  nurse: {
    personalDetails: { firstName: 'Isabel', lastName: 'Romero', jobTitle: 'Enfermera' },
    contactInformation: {
      email: 'isabel.romero@example.com',
      phone: '+34 619 884 321',
      location: 'Valencia, España',
      linkedin: 'isabelromero-enf',
    },
    summary:
      'Enfermera titulada con seis años de experiencia en hospitalización médico-quirúrgica y consulta ambulatoria. Especializada en valoración clínica, seguridad farmacológica y educación a pacientes.',
    employmentHistory: [
      {
        position: 'Enfermera — Planta Médico-Quirúrgica',
        company: 'Hospital Parque Turia',
        location: 'Valencia',
        startDate: '2021-06',
        current: true,
        bullets: [
          'Gestioné planes de cuidados, terapia intravenosa y seguimiento posoperatorio en turnos de 12 horas.',
          'Reduje un 24 % las incidencias de registro de medicación tras impulsar auditorías de verificación.',
          'Tutoricé a seis enfermeros recién incorporados en triaje, alta segura e historia clínica electrónica.',
        ],
      },
      {
        position: 'Enfermera de Atención Primaria',
        company: 'Centro de Salud Levante',
        location: 'Valencia',
        startDate: '2019-07',
        endDate: '2021-05',
        bullets: [
          'Realicé triaje y valoración de más de 30 pacientes diarios en coordinación con medicina familiar.',
          'Administré vacunaciones, curas complejas y seguimiento de pacientes crónicos.',
          'Coordiné derivaciones y análisis, incrementando en un 15 % las revisiones preventivas.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Enfermería',
        institution: 'Universidad de Valencia',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Valoración Clínica y Triaje', level: 'Expert' },
      { name: 'Administración Segura de Medicación', level: 'Expert' },
      { name: 'Historia Clínica Electrónica', level: 'Advanced' },
      { name: 'Curas y Terapia Intravenosa', level: 'Advanced' },
      { name: 'Educación al Paciente', level: 'Expert' },
      { name: 'Soporte Vital Básico y Avanzado', level: 'Expert' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  medicalAssistant: {
    personalDetails: { firstName: 'Laura', lastName: 'Paredes', jobTitle: 'Auxiliar de Clínica' },
    contactInformation: {
      email: 'laura.paredes@example.com',
      phone: '+34 629 441 756',
      location: 'Málaga, España',
      linkedin: 'lauraparedes-clinica',
    },
    summary:
      'Auxiliar de clínica con cuatro años de experiencia apoyando consultas de medicina familiar y especialidades. Combina toma precisa de constantes y apoyo en pruebas con gestión ágil de citas.',
    employmentHistory: [
      {
        position: 'Auxiliar de Clínica',
        company: 'Clínica Sol y Salud',
        location: 'Málaga',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Atendí a más de 35 pacientes al día tomando constantes vitales y registrando antecedentes en historia clínica.',
          'Apoyé en extracciones, electrocardiogramas y esterilización cumpliendo protocolos de higiene y privacidad.',
          'Agilicé la preparación de consultas y reposición de material, reduciendo un 18 % la espera media.',
        ],
      },
      {
        position: 'Recepcionista y Apoyo Sanitario',
        company: 'Centro Pediátrico Costa',
        location: 'Málaga',
        startDate: '2020-06',
        endDate: '2022-01',
        bullets: [
          'Verifiqué autorizaciones de aseguradoras y coordiné agendas para más de 200 consultas semanales.',
          'Orienté a familias sobre preparación de pruebas diagnósticas y documentación clínica.',
          'Reduje las ausencias a consulta en un 22 % mediante recordatorios estructurados.',
        ],
      },
    ],
    education: [
      {
        degree: 'Ciclo Formativo de Grado Medio',
        field: 'Cuidados Auxiliares de Enfermería',
        institution: 'Instituto Sanitario de Málaga',
        startDate: '2018-09',
        endDate: '2020-06',
      },
    ],
    skills: [
      { name: 'Toma de Constantes Vitales', level: 'Expert' },
      { name: 'Apoyo en Pruebas y Esterilización', level: 'Advanced' },
      { name: 'Historia Clínica Digital', level: 'Advanced' },
      { name: 'Gestión de Aseguradoras', level: 'Advanced' },
      { name: 'Protección de Datos Sanitarios', level: 'Expert' },
      { name: 'Gestión de Citas', level: 'Expert' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Conversational' },
    ],
  },

  teacher: {
    personalDetails: { firstName: 'Sergio', lastName: 'Domínguez', jobTitle: 'Profesor' },
    contactInformation: {
      email: 'sergio.dominguez@example.com',
      phone: '+34 638 902 145',
      location: 'Zaragoza, España',
      linkedin: 'sergiodominguez-docente',
    },
    summary:
      'Profesor titulado con seis años de experiencia en educación secundaria, diseñando unidades didácticas participativas y evaluación formativa que fortalecen la comprensión lectora y escrita.',
    employmentHistory: [
      {
        position: 'Profesor de Lengua y Literatura',
        company: 'Instituto Parque del Ebro',
        location: 'Zaragoza',
        startDate: '2021-09',
        current: true,
        bullets: [
          'Impartí clase a cinco grupos de secundaria y bachillerato (135 alumnos), mejorando un 16 % los resultados de redacción.',
          'Apliqué adaptaciones curriculares y talleres de lectura en coordinación con orientación escolar.',
          'Realicé tutorías y seguimiento con familias logrando un 95 % de asistencia.',
        ],
      },
      {
        position: 'Docente de Educación Secundaria',
        company: 'Colegio Valle Nuevo',
        location: 'Zaragoza',
        startDate: '2019-09',
        endDate: '2021-06',
        bullets: [
          'Diseñé proyectos interdisciplinares y rúbricas de evaluación continua para 110 estudiantes.',
          'Integré Google Classroom y portafolios digitales para registrar el progreso semanal.',
          'Dirigí el club escolar de debate durante dos cursos académicos.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado y Máster en Profesorado',
        field: 'Filología Hispánica y Educación Secundaria',
        institution: 'Universidad de Zaragoza',
        startDate: '2014-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Planificación Didáctica', level: 'Expert' },
      { name: 'Gestión del Aula', level: 'Expert' },
      { name: 'Atención a la Diversidad', level: 'Advanced' },
      { name: 'Evaluación Formativa', level: 'Advanced' },
      { name: 'Google Classroom y Moodle', level: 'Advanced' },
      { name: 'Tutoría con Familias', level: 'Expert' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  administrativeAssistant: {
    personalDetails: {
      firstName: 'Beatriz',
      lastName: 'Lozano',
      jobTitle: 'Asistente Administrativa',
    },
    contactInformation: {
      email: 'beatriz.lozano@example.com',
      phone: '+34 645 771 203',
      location: 'Madrid, España',
      linkedin: 'beatrizlozano-admin',
    },
    summary:
      'Asistente administrativa organizada con cinco años de experiencia gestionando agendas directivas, viajes, facturación de proveedores y el funcionamiento diario de oficinas.',
    employmentHistory: [
      {
        position: 'Asistente Administrativa',
        company: 'Alianza Consultores',
        location: 'Madrid',
        startDate: '2021-09',
        current: true,
        bullets: [
          'Gestioné agendas, desplazamientos y liquidaciones de gastos para tres directores.',
          'Organicé encuentros trimestrales para 80 personas manteniendo los costes un 12 % por debajo del presupuesto.',
          'Reorganicé el archivo digital y contratos de proveedores, reduciendo a la mitad la búsqueda de facturas.',
        ],
      },
      {
        position: 'Auxiliar Administrativa',
        company: 'Despacho Jurídico Castellana',
        location: 'Madrid',
        startDate: '2019-05',
        endDate: '2021-08',
        bullets: [
          'Atendí a más de 40 visitas semanales, centralita y reserva de salas de reuniones.',
          'Controlé pedidos de oficina y facturas de proveedores para 45 empleados sin retrasos de pago.',
          'Preparé hojas de cálculo en Excel, actas de reunión y presentaciones corporativas.',
        ],
      },
    ],
    education: [
      {
        degree: 'Técnico Superior',
        field: 'Administración y Finanzas',
        institution: 'Centro de Estudios Empresariales de Madrid',
        startDate: '2017-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Gestión de Agendas y Viajes', level: 'Expert' },
      { name: 'Microsoft 365 y Google Workspace', level: 'Expert' },
      { name: 'Control de Facturas y Gastos', level: 'Advanced' },
      { name: 'Organización de Eventos', level: 'Advanced' },
      { name: 'Archivo Documental', level: 'Expert' },
      { name: 'Atención a Clientes', level: 'Advanced' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  operationsManager: {
    personalDetails: {
      firstName: 'Fernando',
      lastName: 'Ortega',
      jobTitle: 'Responsable de Operaciones',
    },
    contactInformation: {
      email: 'fernando.ortega@example.com',
      phone: '+34 652 334 891',
      location: 'Valencia, España',
      linkedin: 'fernandoortega-ops',
    },
    summary:
      'Responsable de operaciones con siete años de experiencia dirigiendo equipos de distribución y servicio, optimizando SLA y reduciendo costes operativos mediante metodología Lean.',
    employmentHistory: [
      {
        position: 'Responsable de Operaciones',
        company: 'Distribución Levante',
        location: 'Valencia',
        startDate: '2021-04',
        current: true,
        bullets: [
          'Dirigí un equipo de 32 personas en dos turnos, elevando las entregas a tiempo del 91 % al 98,4 %.',
          'Renegocié contratos de embalaje y transporte regional ahorrando 260.000 € al año.',
          'Implanté reuniones diarias de KPI y estándar 5S, reduciendo los errores de preparación en un 34 %.',
        ],
      },
      {
        position: 'Supervisor de Operaciones',
        company: 'Servicios de Flota Urbana',
        location: 'Castellón',
        startDate: '2018-07',
        endDate: '2021-03',
        bullets: [
          'Supervisé a 18 técnicos y planificadores, alcanzando un 96 % de cumplimiento en mantenimiento preventivo.',
          'Optimicé cuadrantes de turnos reduciendo las horas extra en un 19 % en temporada alta.',
          'Coordiné auditorías de prevención logrando 24 meses consecutivos sin accidentes con baja.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Ingeniería Industrial',
        institution: 'Universidad Politécnica de Valencia',
        startDate: '2014-09',
        endDate: '2018-06',
      },
    ],
    skills: [
      { name: 'Mejora Continua (Lean / 5S)', level: 'Expert' },
      { name: 'Liderazgo de Equipos', level: 'Expert' },
      { name: 'Gestión de KPI y SLA', level: 'Expert' },
      { name: 'Presupuestos y Proveedores', level: 'Advanced' },
      { name: 'Planificación de Capacidad', level: 'Advanced' },
      { name: 'Prevención y Seguridad', level: 'Advanced' },
    ],
    languages: [{ language: 'Español', proficiency: 'Native' }],
  },

  logisticsCoordinator: {
    personalDetails: {
      firstName: 'Ricardo',
      lastName: 'Salazar',
      jobTitle: 'Coordinador de Logística',
    },
    contactInformation: {
      email: 'ricardo.salazar@example.com',
      phone: '+52 81 8450 2231',
      location: 'Monterrey, México',
      linkedin: 'ricardosalazar-logistica',
    },
    summary:
      'Coordinador de logística y cadena de suministro con cinco años de experiencia gestionando transporte terrestre, exactitud de inventarios y seguimiento de pedidos en ERP.',
    employmentHistory: [
      {
        position: 'Coordinador de Logística',
        company: 'Componentes Industriales del Norte',
        location: 'Monterrey',
        startDate: '2021-11',
        current: true,
        bullets: [
          'Coordiné más de 180 envíos semanales consolidados y completos con un 98 % de puntualidad en entrega.',
          'Implementé conteos cíclicos en ERP elevando la exactitud del inventario del 93 % al 99,2 %.',
          'Consolidé rutas regionales con tres transportistas reduciendo el coste de flete en un 14 % anual.',
        ],
      },
      {
        position: 'Analista de Almacén y Embarques',
        company: 'Manufacturas Sierra',
        location: 'Apodaca',
        startDate: '2019-06',
        endDate: '2021-10',
        bullets: [
          'Preparé guías de embarque, listas de empaque y documentación aduanera para entregas nacionales y de exportación.',
          'Resolví incidencias de transporte y pedidos urgentes con compras en menos de 24 horas.',
          'Mantuve alertas de inventario mínimo para 450 referencias evitando paros de línea.',
        ],
      },
    ],
    education: [
      {
        degree: 'Ingeniería',
        field: 'Logística y Cadena de Suministro',
        institution: 'Universidad Autónoma de Nuevo León',
        startDate: '2015-08',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Coordinación de Transporte', level: 'Expert' },
      { name: 'Control de Inventarios', level: 'Expert' },
      { name: 'ERP y WMS (SAP, NetSuite)', level: 'Advanced' },
      { name: 'Documentación de Exportación', level: 'Advanced' },
      { name: 'Excel y Planificación', level: 'Advanced' },
      { name: 'Relación con Proveedores', level: 'Advanced' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },

  hospitalityManager: {
    personalDetails: {
      firstName: 'Andrea',
      lastName: 'Morales',
      jobTitle: 'Gerente de Hostelería y Restaurante',
    },
    contactInformation: {
      email: 'andrea.morales@example.com',
      phone: '+34 671 209 448',
      location: 'Barcelona, España',
      linkedin: 'andreamorales-hosteleria',
    },
    summary:
      'Gerente de hostelería y restauración con seis años de experiencia liderando sala, recepción hotelera y control de costes de alimentos y personal con foco en la satisfacción del huésped.',
    employmentHistory: [
      {
        position: 'Gerente de Restaurante',
        company: 'Bistró Olivo y Mar',
        location: 'Barcelona',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Dirigí un equipo de 28 personas entre sala y cocina con una facturación anual de 2,2 M€.',
          'Reduje mermas de cocina y bebida en un 4,5 % mediante inventarios semanales y negociación con proveedores.',
          'Elevé la valoración media de reseñas de 4,3 a 4,8 estrellas formando al equipo en ritmo de servicio.',
        ],
      },
      {
        position: 'Subdirectora de Operaciones Hoteleras',
        company: 'Hotel Boutique Rambla',
        location: 'Barcelona',
        startDate: '2019-05',
        endDate: '2021-12',
        bullets: [
          'Supervisé recepción, pisos y banquetes en un hotel de 110 habitaciones en temporada alta.',
          'Coordiné más de 50 eventos corporativos y celebraciones al año con un 98 % de satisfacción.',
          'Organicé turnos semanales manteniendo el coste laboral dentro del objetivo del 27 %.',
        ],
      },
    ],
    education: [
      {
        degree: 'Grado',
        field: 'Dirección Hotelera y Turismo',
        institution: 'Escuela Universitaria de Hotelería de Barcelona',
        startDate: '2015-09',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Experiencia del Cliente', level: 'Expert' },
      { name: 'Gestión de Turnos y Formación', level: 'Expert' },
      { name: 'Control de Costes y Mermas', level: 'Advanced' },
      { name: 'Eventos y Banquetes', level: 'Advanced' },
      { name: 'Sistemas TPV y PMS', level: 'Advanced' },
      { name: 'Seguridad Alimentaria', level: 'Expert' },
    ],
    languages: [
      { language: 'Español', proficiency: 'Native' },
      { language: 'Inglés', proficiency: 'Fluent' },
    ],
  },
};
