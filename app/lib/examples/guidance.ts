import type { ProfessionGuidance, ProfessionTemplateId } from "./types";

/**
 * Role-specific writing and tailoring guidance for each of the 20 professions.
 * Grounded in practical hiring review habits without promising outcomes.
 */
export const PROFESSION_GUIDANCE: Record<
  ProfessionTemplateId,
  ProfessionGuidance
> = {
  softwareEngineer: {
    recruiterScan: {
      en: "Engineering managers scan for production stack overlap, system scale (requests, uptime, latency), and clear ownership of shipped services.",
      "pt-BR": "Líderes de engenharia buscam sobreposição com a stack da vaga, escala de produção (volume, disponibilidade, latência) e clareza sobre o que você entregou.",
      es: "Quienes lideran equipos de ingeniería revisan la coincidencia con el stack, la escala en producción (volumen, disponibilidad, latencia) y qué partes del sistema llevaste.",
    },
    tailoringTips: {
      en: [
        "Mirror the posting’s exact language names and cloud services only where you have real production experience.",
        "Lead each bullet with the outcome (latency, reliability, test coverage) followed by the architecture or tool used.",
        "Keep GitHub or portfolio URLs visible as plain text so hiring software extracts them cleanly.",
      ],
      "pt-BR": [
        "Espelhe linguagens, frameworks e serviços em nuvem da descrição da vaga apenas onde você tem prática real.",
        "Comece cada item pelo resultado (latência, estabilidade, cobertura de testes) seguido da ferramenta usada.",
        "Mantenha URLs de GitHub ou portfólio visíveis em texto simples para facilitar a leitura por ATS.",
      ],
      es: [
        "Refleja los lenguajes, frameworks y servicios cloud de la oferta solo cuando los hayas usado en proyectos reales.",
        "Empieza cada viñeta por el resultado (latencia, estabilidad, cobertura de pruebas) y añade después la herramienta.",
        "Deja visibles las URL de GitHub o portafolio en texto plano para que los sistemas ATS las extraigan bien.",
      ],
    },
    whatToVerify: {
      en: "Check that backend, frontend, database, and testing terms required in the posting appear in both your bullets and your Skills section.",
      "pt-BR": "Confira se termos de backend, frontend, banco de dados e testes exigidos na vaga aparecem tanto nas experiências quanto em Habilidades.",
      es: "Comprueba que las tecnologías de backend, frontend, bases de datos y pruebas pedidas en la oferta figuren en tus logros y en Habilidades.",
    },
  },
  productManager: {
    recruiterScan: {
      en: "Hiring leads look for measurable product outcomes (activation, retention, ARR), discovery habits, and how closely you worked with design and engineering.",
      "pt-BR": "Recrutadores de produto procuram impacto mensurável (ativação, retenção, receita), rotina de discovery e parceria com design e engenharia.",
      es: "Quienes contratan producto buscan impacto medible (activación, retención, ingresos), trabajo de descubrimiento y coordinación con diseño e ingeniería.",
    },
    tailoringTips: {
      en: [
        "Specify the product model (B2B SaaS, marketplace, consumer app, payments) right in your summary.",
        "Tie roadmap decisions to a before-and-after metric instead of listing generic sprint ceremonies.",
        "Surface analytics tools (SQL, Amplitude, Mixpanel, A/B testing) if the job description asks for data fluency.",
      ],
      "pt-BR": [
        "Deixe claro no resumo o modelo de produto (B2B SaaS, marketplace, aplicativo ou meios de pagamento).",
        "Conecte decisões de roadmap a um indicador de antes e depois em vez de listar apenas ritos ágeis.",
        "Mostre ferramentas de análise (SQL, testes A/B, funil) quando a descrição da vaga pedir autonomia com dados.",
      ],
      es: [
        "Indica en el perfil profesional el tipo de producto (B2B SaaS, marketplace, aplicación móvil o pagos).",
        "Vincula tus decisiones de roadmap con una métrica antes y después en lugar de enumerar ceremonias ágiles.",
        "Destaca herramientas de analítica (SQL, pruebas A/B, embudos) si la oferta exige autonomía con datos.",
      ],
    },
    whatToVerify: {
      en: "Verify whether the posting uses “Product Manager” or “Product Owner” wording for backlog, OKRs, and stakeholder alignment.",
      "pt-BR": "Verifique se a vaga usa termos como roadmap, discovery, OKRs ou backlog e use a mesma nomenclatura no que você já fez.",
      es: "Revisa si la oferta emplea términos como roadmap, descubrimiento, OKR o backlog y alinea tu redacción con esa terminología.",
    },
  },
  dataAnalyst: {
    recruiterScan: {
      en: "Analytics managers check for SQL depth, BI tooling (Power BI, Tableau, Looker), and whether your analysis changed a real business decision.",
      "pt-BR": "Gestores de dados verificam profundidade em SQL, ferramentas de BI (Power BI, Tableau) e se suas análises orientaram decisões concretas de negócio.",
      es: "Los responsables de datos revisan tu nivel de SQL, herramientas de BI (Power BI, Tableau) y si tus análisis impulsaron decisiones concretas.",
    },
    tailoringTips: {
      en: [
        "Pair every tool name with the business question it answered (margin, churn, forecast accuracy, marketing spend).",
        "Show automation gains—hours saved each week or error reduction from clean SQL views and Python scripts.",
        "Group core languages and BI platforms at the top of your Skills section so they are easy to spot.",
      ],
      "pt-BR": [
        "Associe cada ferramenta à pergunta de negócio que ela respondeu (margem, retenção, previsão ou mídia).",
        "Destaque ganhos de automação, como horas economizadas por semana ou redução de divergências em relatórios.",
        "Liste SQL, Python e plataformas de BI no topo de Habilidades para leitura imediata.",
      ],
      es: [
        "Vincula cada herramienta con la pregunta de negocio que resolviste (margen, retención, pronóstico o presupuesto).",
        "Muestra mejoras de automatización, como horas semanales ahorradas o mayor precisión en conciliaciones.",
        "Coloca SQL, Python y plataformas de BI al principio de Habilidades para facilitar el escaneo rápido.",
      ],
    },
    whatToVerify: {
      en: "Check if the posting distinguishes between Power BI, Tableau, and Looker Studio, and highlight the one you know best.",
      "pt-BR": "Confira qual ferramenta de BI a vaga pede (Power BI, Tableau ou Looker) e dê destaque àquela em que você tem experiência real.",
      es: "Comprueba qué herramienta de BI menciona la oferta (Power BI, Tableau o Looker) y destaca la que dominas de verdad.",
    },
  },
  uxDesigner: {
    recruiterScan: {
      en: "Design leads check your portfolio link first, then look for end-to-end process: research, systems work, accessibility, and shipped metrics.",
      "pt-BR": "Lideranças de design olham primeiro o link do portfólio e depois o processo completo: pesquisa, design systems, acessibilidade e impacto entregue.",
      es: "Quienes contratan diseño revisan primero tu portafolio y después el proceso completo: investigación, sistemas de diseño, accesibilidad y resultados.",
    },
    tailoringTips: {
      en: [
        "Include a visible, plain-text portfolio URL in your header so both recruiters and PDF parsers capture it.",
        "Explain the scale of your design systems (component count, squads served) and accessibility standards (WCAG AA).",
        "Connect usability studies to concrete product changes like higher booking completion or fewer UI defects.",
      ],
      "pt-BR": [
        "Inclua a URL do portfólio visível no cabeçalho para que recrutadores e leitores de PDF a capturem sem erro.",
        "Detalhe a escala de design systems (componentes, squads atendidas) e critérios de acessibilidade (WCAG AA).",
        "Conecte testes de usabilidade a melhorias concretas, como taxa de conclusão ou queda nos ajustes de QA.",
      ],
      es: [
        "Incluye la URL de tu portafolio en texto visible en el encabezado para que lectores humanos y ATS la recojan.",
        "Precisa el alcance de tus sistemas de diseño (componentes, equipos) y criterios de accesibilidad (WCAG AA).",
        "Conecta las pruebas de usabilidad con mejoras reales como mayor finalización de flujos o menos incidencias visuales.",
      ],
    },
    whatToVerify: {
      en: "Check whether the job leans more toward user research, interaction flows, or design-system governance, and lead with matching bullets.",
      "pt-BR": "Observe se a vaga prioriza pesquisa com usuários, prototipação ou governança de design system e ordene suas experiências de acordo.",
      es: "Fíjate si la oferta prioriza investigación UX, prototipado o gestión de sistemas de diseño, y ordena tus viñetas en consecuencia.",
    },
  },
  graphicDesigner: {
    recruiterScan: {
      en: "Creative directors check brand consistency, Adobe Creative Cloud fluency, print vs. digital production readiness, and portfolio links.",
      "pt-BR": "Diretores de arte buscam consistência visual, domínio da suíte Adobe, preparo para mídia impressa e digital e link de portfólio.",
      es: "En dirección creativa se revisan coherencia de marca, dominio de Adobe Creative Cloud, experiencia en impresión o digital y enlace al portafolio.",
    },
    tailoringTips: {
      en: [
        "Name the exact deliverables you produced (packaging, brand guidelines, pitch decks, paid social kits, print specs).",
        "Mention both creative outcomes (click-through lift, retail rollout) and production discipline (CMYK/RGB, asset libraries).",
        "Keep the resume itself uncluttered so your typography speaks for your craft without breaking PDF text extraction.",
      ],
      "pt-BR": [
        "Nomeie entregas específicas (embalagens, manual de marca, criativos para mídia paga, provas gráficas).",
        "Equilibre resultado criativo (cliques, lançamento em varejo) com disciplina técnica (CMYK/RGB, bibliotecas Adobe).",
        "Mantenha o currículo limpo e bem diagramado para que a própria tipografia mostre seu cuidado sem prejudicar a leitura por ATS.",
      ],
      es: [
        "Nombra entregables concretos (empaques, manual de marca, campañas digitales, artes finales para imprenta).",
        "Combina impacto creativo (clics, puntos de venta) con rigor técnico (CMYK/RGB, bibliotecas de recursos).",
        "Evita recargar la maquetación: una tipografía limpia muestra tu criterio visual y se lee mejor en sistemas ATS.",
      ],
    },
    whatToVerify: {
      en: "Confirm whether the role is print-heavy (InDesign, packaging, vendors) or digital-first (Figma, social campaigns) before ordering bullets.",
      "pt-BR": "Confirme se a vaga foca mais em impresso (InDesign, gráfica, embalagem) ou digital (Figma, campanhas) antes de ordenar os destaques.",
      es: "Verifica si el puesto se orienta más a impresión (InDesign, empaques) o entorno digital (Figma, anuncios) antes de priorizar tus logros.",
    },
  },
  projectManager: {
    recruiterScan: {
      en: "Hiring teams look for project scale (budget, teams coordinated, client count), delivery methodology (Agile, Scrum, Waterfall), and on-time track record.",
      "pt-BR": "Empresas procuram porte dos projetos (orçamento, áreas envolvidas, clientes), metodologia (Agile, Scrum ou híbrido) e histórico de entrega no prazo.",
      es: "Las empresas buscan magnitud de proyectos (presupuesto, equipos coordinados), metodología (Agile, Scrum o tradicional) y cumplimiento de plazos.",
    },
    tailoringTips: {
      en: [
        "Put certifications (such as PMP or Scrum Master, if held) and delivery frameworks clearly near the top.",
        "Quantify scope: number of concurrent workstreams, team size, budget, and risk-escalation reductions.",
        "Name the exact planning tools you used (Jira, Asana, Smartsheet, MS Project) when the job description lists them.",
      ],
      "pt-BR": [
        "Destaque certificações (como PMP ou Scrum, se você tiver) e metodologias logo no resumo ou cabeçalho.",
        "Quantifique o escopo: frentes simultâneas, orçamento, tamanho das equipes e redução de atrasos ou riscos.",
        "Cite ferramentas de acompanhamento usadas na prática (Jira, Asana, MS Project) quando estiverem na vaga.",
      ],
      es: [
        "Coloca certificaciones (como PMP o Scrum, si las tienes) y metodologías de entrega de forma visible al inicio.",
        "Cuantifica el alcance: frentes simultáneos, presupuesto, tamaño del equipo y reducción de riesgos o retrasos.",
        "Menciona las herramientas reales de gestión (Jira, Asana, MS Project) cuando aparezcan en la oferta.",
      ],
    },
    whatToVerify: {
      en: "Check whether the posting emphasizes client implementations, internal IT rollouts, or PMO governance, and foreground matching examples.",
      "pt-BR": "Veja se a vaga pede implantação para clientes, projetos internos de TI ou governança de PMO e destaque suas experiências mais próximas.",
      es: "Comprueba si la oferta prioriza implantaciones para clientes, proyectos internos de TI o PMO y destaca tus ejemplos más cercanos.",
    },
  },
  accountant: {
    recruiterScan: {
      en: "Controllers and accounting managers scan for close-cycle speed, accounting standards (GAAP, IFRS, CPC), reconciliation accuracy, and ERP systems.",
      "pt-BR": "Controllers e gerentes contábeis verificam prazo de fechamento mensal, domínio de normas (CPC/IFRS), conciliações sem ressalvas e ERPs utilizados.",
      es: "Responsables de contabilidad revisan rapidez de cierre mensual, normativa contable (NIIF, PGC), conciliaciones sin incidencias y dominio de ERP.",
    },
    tailoringTips: {
      en: [
        "State your accounting standards, tax regimes, and licensing status clearly without burying them.",
        "Show process reliability: days shaved off month-end close, balance volume reconciled, and clean external audits.",
        "List the exact ledgers and ERPs you operated (QuickBooks, NetSuite, SAP, TOTVS) alongside Excel.",
      ],
      "pt-BR": [
        "Informe com clareza regimes tributários, normas contábeis (CPC/IFRS) e registro profissional quando aplicável.",
        "Mostre confiabilidade de processo: redução de dias no fechamento mensal, volume conciliado e auditorias sem ressalvas.",
        "Liste os ERPs operados na prática (TOTVS, SAP, Conta Azul) junto com Excel e obrigações acessórias.",
      ],
      es: [
        "Especifica con claridad normativa contable (NIIF), fiscalidad gestionada y tipo de empresas atendidas.",
        "Demuestra rigor: reducción de días de cierre, conciliaciones completas y auditorías externas sin incidencias.",
        "Detalla los ERP con los que trabajaste (SAP, A3ERP, NetSuite) junto con Excel y cierre contable.",
      ],
    },
    whatToVerify: {
      en: "Match the posting’s terminology for AP/AR, general ledger, tax filings, and ERP platforms without inventing tools you have not used.",
      "pt-BR": "Alinhe termos de contas a pagar/receber, razão, SPED e sistemas ERP com a descrição da vaga sem adicionar ferramentas desconhecidas.",
      es: "Ajusta tu vocabulario de cuentas por pagar y cobrar, impuestos, balances y ERP al lenguaje exacto de la oferta.",
    },
  },
  financialAnalyst: {
    recruiterScan: {
      en: "Finance directors look for FP&A cadence (budgeting, forecasting, variance analysis), modeling rigor, and decisions influenced for leadership.",
      "pt-BR": "Diretores financeiros buscam domínio de FP&A (orçamento, fluxo de caixa, previsto x realizado), modelagem e apoio a decisões da liderança.",
      es: "Dirección financiera busca experiencia en FP&A (presupuestos, flujo de caja, desviaciones), modelado riguroso y soporte a decisiones ejecutivas.",
    },
    tailoringTips: {
      en: [
        "State the size of the budget, P&L, or capital proposals you modeled so readers understand your operating scale.",
        "Explain how your models changed outcomes—pricing adjustments, margin gains, or contract savings.",
        "Specify spreadsheet and BI fluency (Excel modeling, Power BI, SQL) matching the exact stack in the job ad.",
      ],
      "pt-BR": [
        "Informe o porte do orçamento, DRE ou projetos avaliados (VPL, TIR, payback) para contextualizar sua atuação.",
        "Mostre como seus modelos orientaram decisões, como revisão de preços, ganho de margem ou economia em contratos.",
        "Detalhe domínio de Excel avançado, Power BI e SQL conforme solicitado na vaga.",
      ],
      es: [
        "Indica la magnitud del presupuesto, cuenta de resultados o inversiones evaluadas (VAN, TIR) para mostrar tu escala.",
        "Explica qué decisiones respaldaron tus modelos: tarifas, mejora de margen o ahorros en contratos.",
        "Especifica tu manejo de Excel avanzado, Power BI y SQL según lo que pida la oferta.",
      ],
    },
    whatToVerify: {
      en: "Check whether the role leans toward corporate FP&A, commercial finance, or treasury/cash flow, and place the most relevant bullets first.",
      "pt-BR": "Confira se a vaga foca em FP&A corporativo, finanças comerciais ou tesouraria e posicione os resultados mais próximos no topo.",
      es: "Verifica si el puesto se centra en FP&A corporativo, finanzas comerciales o tesorería y coloca primero los logros más afines.",
    },
  },
  humanResources: {
    recruiterScan: {
      en: "People leaders scan for hiring volume, time-to-fill, employee headcount supported, HRIS/ATS platforms, and labor compliance experience.",
      "pt-BR": "Lideranças de RH buscam volume de contratações, redução no tempo de fechamento, porte da equipe atendida, sistemas de RH e rotinas trabalhistas.",
      es: "Quienes dirigen recursos humanos revisan volumen de selección, tiempos de cobertura, plantilla atendida, herramientas HRIS/ATS y normativa laboral.",
    },
    tailoringTips: {
      en: [
        "Quantify both recruiting output (hires per year, time-to-fill) and ongoing people operations (headcount supported).",
        "Name the exact ATS and HRIS systems you know (Workday, BambooHR, Greenhouse, Gupy, Factorial).",
        "Highlight compliance, onboarding completion, or engagement metrics rather than vague soft-skill phrases.",
      ],
      "pt-BR": [
        "Quantifique tanto recrutamento (vagas fechadas, tempo médio) quanto rotinas de gestão de pessoas (número de colaboradores).",
        "Cite os sistemas de RH e ATS que você opera (Gupy, Senior, Workday, BambooHR).",
        "Destaque indicadores de onboarding, SLA de atendimento interno e ciclos de desempenho.",
      ],
      es: [
        "Cuantifica tanto selección (contrataciones al año, días de cobertura) como administración de personal (tamaño de plantilla).",
        "Nombra los ATS y HRIS que manejas (Workday, Factorial, Greenhouse, BambooHR).",
        "Destaca métricas concretas de acogida, satisfacción o cumplimiento en evaluaciones en lugar de frases genéricas.",
      ],
    },
    whatToVerify: {
      en: "Notice whether the role is generalist HR, talent acquisition, or benefits/payroll-heavy, and adjust your top three bullets to match.",
      "pt-BR": "Observe se a vaga é de RH generalista, atração de talentos ou departamento pessoal e adapte o destaque das suas entregas.",
      es: "Fíjate si la oferta es de perfil generalista, selección de talento o administración y nómina, y prioriza tus funciones acordes.",
    },
  },
  digitalMarketing: {
    recruiterScan: {
      en: "Marketing leads check channel ownership (paid search, paid social, SEO, email), budget managed, and efficiency metrics like ROAS, CAC, or conversion rate.",
      "pt-BR": "Gestores de marketing olham canais sob sua gestão (mídia paga, SEO, e-mail), verba administrada e eficiência (ROAS, conversão, tráfego orgânico).",
      es: "Responsables de marketing revisan canales gestionados (publicidad de pago, SEO, correo), presupuesto y métricas como ROAS, tráfico o conversión.",
    },
    tailoringTips: {
      en: [
        "Always pair ad spend or traffic volume with a quality metric (ROAS, conversion rate, pipeline, or revenue share).",
        "List the exact ad, analytics, and lifecycle tools you ran (Google Ads, Meta Ads, GA4, Looker Studio, Klaviyo, RD Station).",
        "Separate acquisition wins from retention/lifecycle wins so hiring managers see full-funnel thinking.",
      ],
      "pt-BR": [
        "Combine sempre volume de verba ou tráfego com um indicador de eficiência (ROAS, taxa de conversão ou participação na receita).",
        "Liste as plataformas operadas na prática (Google Ads, Meta Ads, GA4, Looker Studio, RD Station).",
        "Mostre resultados de aquisição e de retenção/CRM para demonstrar visão completa de funil.",
      ],
      es: [
        "Acompaña siempre presupuesto o tráfico con una métrica de rendimiento (ROAS, conversión o porcentaje de ingresos).",
        "Menciona las plataformas que gestionaste (Google Ads, Meta Ads, GA4, Looker Studio, herramientas de email marketing).",
        "Diferencia logros de captación y de fidelización para reflejar visión completa del embudo.",
      ],
    },
    whatToVerify: {
      en: "Check whether the job focuses on paid acquisition, organic SEO/content, or CRM automation, and align your summary to the primary channel.",
      "pt-BR": "Confira se a vaga prioriza mídia paga, SEO/conteúdo ou automação de e-mail e ajuste o resumo ao canal principal.",
      es: "Comprueba si la oferta prioriza campañas de pago, SEO y contenido o automatización de correo, y enfoca tu perfil en ese canal.",
    },
  },
  salesRepresentative: {
    recruiterScan: {
      en: "Sales directors scan immediately for quota attainment, deal size, sales cycle length, outbound/inbound mix, and CRM discipline.",
      "pt-BR": "Diretores comerciais olham de imediato atingimento de meta, receita fechada, ciclo de vendas, prospecção e disciplina em CRM.",
      es: "Dirección comercial busca de inmediato cumplimiento de cuota, ingresos cerrados, duración del ciclo de venta y uso de CRM.",
    },
    tailoringTips: {
      en: [
        "Put concrete numbers in the first bullet of every sales role: quota percentage, new ARR/revenue, or demos booked.",
        "Clarify your motion—SMB vs. mid-market vs. enterprise, outbound SDR vs. full-cycle closing.",
        "Name the CRM tools you kept clean (Salesforce, HubSpot, Pipedrive) if the posting mentions them.",
      ],
      "pt-BR": [
        "Coloque números claros no primeiro item de cada experiência: percentual de meta, receita fechada ou reuniões qualificadas.",
        "Deixe claro seu perfil de venda: prospecção (SDR) ou ciclo completo, ticket médio e segmento atendido.",
        "Mencione CRMs operados na rotina (HubSpot, Salesforce, Pipedrive) quando a vaga citar essas ferramentas.",
      ],
      es: [
        "Abre cada experiencia comercial con cifras claras: porcentaje de cuota, facturación nueva o demostraciones concertadas.",
        "Especifica tu modelo de venta: prospección saliente (SDR) o ciclo completo, y tipo de cliente atendido.",
        "Incluye los CRM que manejas a diario (Salesforce, HubSpot) cuando figuren en la oferta.",
      ],
    },
    whatToVerify: {
      en: "Verify whether the job description asks for hunting new logos, expanding existing accounts, or managing channel partners.",
      "pt-BR": "Verifique se a vaga busca abertura de novos clientes, expansão de carteira ou gestão de parceiros, e dê destaque ao histórico correspondente.",
      es: "Revisa si el puesto se centra en captación de nuevos clientes, expansión de cuentas o venta consultiva compleja.",
    },
  },
  customerSuccess: {
    recruiterScan: {
      en: "CS leaders look for book-of-business size, gross and net revenue retention (GRR/NRR), onboarding velocity, and proactive churn prevention.",
      "pt-BR": "Líderes de Sucesso do Cliente verificam tamanho da carteira, retenção bruta e líquida, velocidade de onboarding e prevenção de churn.",
      es: "Quienes lideran Customer Success revisan tamaño de cartera, retención bruta y neta, rapidez de onboarding y prevención de churn.",
    },
    tailoringTips: {
      en: [
        "Specify your portfolio shape (number of accounts, SMB vs. mid-market/enterprise, SaaS or services).",
        "Pair retention metrics (GRR, NRR, NPS) with the concrete playbook that drove them (health scores, QBRs, onboarding).",
        "Show cross-functional influence—how you brought customer feedback to product or spotted expansion deals.",
      ],
      "pt-BR": [
        "Informe o perfil da sua carteira (quantidade de contas, porte dos clientes e modelo recorrente).",
        "Conecte métricas de retenção e NPS às rotinas práticas que geraram o resultado (health score, QBR, onboarding).",
        "Mostre atuação transversal levando prioridades de clientes ao produto ou conduzindo renovações e upsell.",
      ],
      es: [
        "Precisa la forma de tu cartera (número de cuentas, segmento de clientes y modelo recurrente).",
        "Vincula retención, NPS o expansión con los procesos concretos que aplicaste (onboarding, QBR, alertas de riesgo).",
        "Destaca la colaboración con producto y ventas en renovaciones y ampliación de cuentas.",
      ],
    },
    whatToVerify: {
      en: "Check if the posting carries a renewal or upsell quota, and make sure your commercial retention bullets stand out early.",
      "pt-BR": "Veja se a vaga envolve meta de renovação ou expansão e deixe seus resultados de retenção e upsell logo no início.",
      es: "Comprueba si la oferta incluye objetivos de renovación o upsell y sitúa primero tus resultados de retención e ingresos.",
    },
  },
  customerService: {
    recruiterScan: {
      en: "Support managers look for ticket volume, channel coverage (chat, email, phone), CSAT, first-contact resolution, and help-desk software.",
      "pt-BR": "Supervisores de atendimento procuram volume de chamados, canais (chat, e-mail, voz), CSAT, resolução no primeiro contato e ferramentas de suporte.",
      es: "Responsables de soporte revisan volumen de consultas, canales (chat, correo, teléfono), CSAT, resolución en primer contacto y herramientas.",
    },
    tailoringTips: {
      en: [
        "Quantify daily ticket load alongside quality scores (CSAT, first-contact resolution, handle time).",
        "Highlight self-service contributions such as help-center articles or training new support agents.",
        "List exact ticketing platforms (Zendesk, Intercom, Freshdesk) and any second languages you support customers in.",
      ],
      "pt-BR": [
        "Mostre o volume diário de atendimentos junto com qualidade (CSAT, resolução no primeiro contato, tempo médio).",
        "Valorize iniciativas que reduzem fila, como criação de artigos de ajuda ou apoio na integração de colegas.",
        "Cite sistemas de chamados (Zendesk, Intercom) e idiomas usados no atendimento.",
      ],
      es: [
        "Combina volumen diario de casos con indicadores de calidad (CSAT, resolución en primer contacto, tiempo medio).",
        "Destaca aportaciones que reducen consultas repetitivas, como guías de ayuda o formación a nuevos agentes.",
        "Especifica las herramientas de soporte (Zendesk, Intercom) y los idiomas en los que atiendes a clientes.",
      ],
    },
    whatToVerify: {
      en: "Check whether the job requires technical troubleshooting, billing de-escalation, or bilingual support, and reflect that clearly.",
      "pt-BR": "Verifique se a vaga pede suporte técnico, reversão de cancelamentos ou atendimento bilíngue e evidencie essa experiência.",
      es: "Revisa si el puesto requiere soporte técnico, gestión de reclamaciones o atención bilingüe, y refléjalo en tus primeros puntos.",
    },
  },
  nurse: {
    recruiterScan: {
      en: "Clinical recruiters check active licensure/certifications (RN, COREN, BLS/ACLS), unit specialty, patient load, and EHR software immediately.",
      "pt-BR": "Recrutadores da saúde checam primeiro registro/formação, ala de atuação (internação, ambulatório, UTI), volume assistencial e prontuário eletrônico.",
      es: "En selección sanitaria se revisan primero titulación, unidad clínica (hospitalización, primaria, UCI), carga asistencial e historia clínica electrónica.",
    },
    tailoringTips: {
      en: [
        "Specify the clinical unit and patient acuity right in each role title (Medical-Surgical, Outpatient, ICU, Pediatrics).",
        "Include safety and quality improvements—medication verification, triage flow, or precepting new nurses.",
        "Name exact EHR platforms (Epic, Cerner, Tasy, MV) and current life-support credentials (BLS/ACLS) where applicable.",
      ],
      "pt-BR": [
        "Indique a unidade clínica logo no título de cada experiência (Clínica Médica, Ambulatório, UTI ou Pronto Atendimento).",
        "Mostre resultados de segurança assistencial, como checagem medicamentosa, triagem e orientação de recém-formados.",
        "Cite sistemas de prontuário eletrônico (Tasy, MV) e certificações válidas (BLS/ACLS) quando possuir.",
      ],
      es: [
        "Indica la unidad clínica en cada puesto (planta médico-quirúrgica, atención primaria, urgencias o UCI).",
        "Incluye mejoras de seguridad clínica como control de medicación, triaje o tutoría de nuevos compañeros.",
        "Menciona el software de historia clínica electrónica y certificaciones de soporte vital que tengas en vigor.",
      ],
    },
    whatToVerify: {
      en: "Verify the exact unit procedures, shift format, and licensure wording listed in the healthcare posting.",
      "pt-BR": "Confira os procedimentos da unidade, sistemas hospitalares e requisitos de registro mencionados na descrição da vaga.",
      es: "Comprueba los procedimientos de la unidad, sistemas hospitalarios y requisitos de colegiación indicados en la oferta.",
    },
  },
  medicalAssistant: {
    recruiterScan: {
      en: "Clinic managers look for hands-on clinical tasks (vitals, intake, phlebotomy/EKG), EHR charting, and calm patient-facing scheduling.",
      "pt-BR": "Gestores de clínicas observam prática assistencial (sinais vitais, coleta, ECG), prontuário eletrônico e organização de acolhimento e agenda.",
      es: "Responsables de clínica buscan práctica diaria (constantes vitales, apoyo en pruebas, esterilización), historia clínica y gestión ordenada de citas.",
    },
    tailoringTips: {
      en: [
        "Balance clinical skills (vitals, specimen collection, sterilization, EKG) with front-office coordination (intake, authorizations).",
        "Quantify daily patient flow and operational improvements such as lower wait times or fewer missed appointments.",
        "Highlight compliance (HIPAA / LGPD / patient privacy) and bilingual patient communication if relevant.",
      ],
      "pt-BR": [
        "Equilibre competências clínicas (sinais vitais, coleta, ECG) com rotinas de apoio (convênios, acolhimento e agenda).",
        "Quantifique o fluxo diário de pacientes e melhorias como redução de espera ou queda nas faltas.",
        "Destaque biossegurança, sigilo de dados (LGPD) e cuidado humanizado no acolhimento.",
      ],
      es: [
        "Equilibra tareas clínicas (constantes, apoyo en pruebas, esterilización) con gestión de recepción y autorizaciones.",
        "Cuantifica el volumen diario de pacientes y mejoras como menos espera o reducción de ausencias a consulta.",
        "Destaca cumplimiento de higiene, privacidad sanitaria y atención en otros idiomas si aplica.",
      ],
    },
    whatToVerify: {
      en: "Check whether the clinic needs primarily back-office clinical support, front-desk scheduling, or a hybrid role.",
      "pt-BR": "Veja se a clínica busca foco maior em procedimentos ambulatoriais, recepção/convênios ou atuação híbrida.",
      es: "Comprueba si la clínica prioriza apoyo en consulta, gestión de citas y aseguradoras, o una combinación de ambos.",
    },
  },
  teacher: {
    recruiterScan: {
      en: "School principals look for grade levels and subjects taught, teaching licensure, curriculum alignment, classroom leadership, and student progress.",
      "pt-BR": "Coordenações escolares verificam etapas e disciplinas lecionadas, licenciatura, alinhamento à BNCC, gestão de sala e avanço dos estudantes.",
      es: "Direcciones escolares revisan etapas y materias impartidas, titulación docente, diseño didáctico, gestión del aula y progreso del alumnado.",
    },
    tailoringTips: {
      en: [
        "State exact grade levels, subject areas, and class size in your opening bullets.",
        "Describe differentiated instruction, inclusive accommodations, and assessment rubrics rather than listing general duties.",
        "Mention classroom platforms (Google Classroom, Moodle, LMS) and family-engagement initiatives.",
      ],
      "pt-BR": [
        "Informe séries, disciplinas e quantidade de alunos logo nos primeiros pontos de cada experiência.",
        "Descreva metodologias ativas, adaptações pedagógicas e avaliação formativa em vez de tarefas genéricas.",
        "Cite ferramentas pedagógicas usadas na rotina (Google Classroom, plataformas digitais) e trabalho com famílias.",
      ],
      es: [
        "Indica cursos, asignaturas y número de estudiantes en las primeras líneas de cada experiencia.",
        "Explica cómo aplicas atención a la diversidad, evaluación formativa y proyectos en el aula.",
        "Menciona plataformas educativas (Google Classroom, Moodle) y seguimiento con familias.",
      ],
    },
    whatToVerify: {
      en: "Match the school’s exact phrasing for grade bands, curriculum standards, and instructional technology.",
      "pt-BR": "Alinhe seu texto à etapa de ensino, referências curriculares (como BNCC) e recursos digitais citados pela escola.",
      es: "Alinea tu terminología con las etapas educativas, metodologías y herramientas digitales que menciona el centro.",
    },
  },
  administrativeAssistant: {
    recruiterScan: {
      en: "Office managers scan for executive calendar complexity, reliability with billing/invoices, office tools (Excel, Google Workspace), and discretion.",
      "pt-BR": "Gestores administrativos procuram organização de agendas complexas, controle de notas e fornecedores, domínio de planilhas e confiabilidade.",
      es: "Responsables de oficina valoran gestión de agendas complejas, control de facturas y proveedores, dominio de hojas de cálculo y organización.",
    },
    tailoringTips: {
      en: [
        "Show the scale you supported: how many executives, staff members, weekly visitors, or event attendees.",
        "Highlight process improvements—faster invoice lookup, zero late vendor payments, or events delivered under budget.",
        "Name exact office suites and workflows (Microsoft 365, Excel tracking logs, Google Workspace, expense systems).",
      ],
      "pt-BR": [
        "Mostre o porte do suporte: quantos diretores, colaboradores, eventos ou fornecedores você atendeu.",
        "Destaque melhorias concretas, como organização de arquivo digital, zero atrasos em pagamentos ou economia em eventos.",
        "Cite ferramentas usadas na rotina (Excel, Google Workspace, Microsoft 365, controle de notas).",
      ],
      es: [
        "Indica el alcance de tu apoyo: directores atendidos, tamaño de la oficina, visitas semanales o eventos organizados.",
        "Destaca mejoras concretas: archivo digital más ágil, pagos puntuales a proveedores o ahorro en eventos.",
        "Detalla herramientas cotidianas (Microsoft 365, Google Workspace, Excel, gestión de gastos).",
      ],
    },
    whatToVerify: {
      en: "Check if the role emphasizes executive scheduling, front-desk reception, or finance/procurement admin, and tailor your top bullets.",
      "pt-BR": "Observe se a vaga dá mais peso a agenda executiva, recepção ou rotinas financeiras/compras e ajuste a ordem dos seus itens.",
      es: "Comprueba si la oferta se enfoca en agenda directiva, recepción o soporte administrativo-financiero y ordena tus logros según ello.",
    },
  },
  operationsManager: {
    recruiterScan: {
      en: "Operations executives scan for team size led, SLA/fulfillment metrics, cost reductions, safety compliance, and continuous-improvement methods (Lean, 5S).",
      "pt-BR": "Executivos de operações buscam tamanho do time liderado, SLAs de entrega, redução de custos, segurança operacional e métodos como Lean e 5S.",
      es: "Dirección de operaciones busca tamaño del equipo dirigido, cumplimiento de SLA, ahorro de costes, seguridad y mejora continua (Lean, 5S).",
    },
    tailoringTips: {
      en: [
        "Lead with scope: headcount managed, shifts covered, and core service-level metrics before and after your changes.",
        "Quantify cost and quality wins—vendor renegotiations, error-rate drops, overtime reduction, and safety records.",
        "Spell out operational frameworks (Lean, 5S, capacity planning, KPI huddles) where you applied them.",
      ],
      "pt-BR": [
        "Abra com escopo: número de pessoas lideradas, turnos e evolução dos indicadores de SLA e entrega.",
        "Quantifique ganhos de custo e qualidade: negociação com fornecedores, redução de erros, horas extras e segurança.",
        "Nomeie métodos aplicados na prática (Lean, 5S, planejamento de capacidade, gestão de KPIs).",
      ],
      es: [
        "Abre con alcance: personas a cargo, turnos cubiertos y evolución de entregas a tiempo o SLA.",
        "Cuantifica ahorros y calidad: renegociación con proveedores, menos errores, control de horas extra y seguridad.",
        "Menciona metodologías aplicadas de forma real (Lean, 5S, planificación de capacidad, seguimiento de KPI).",
      ],
    },
    whatToVerify: {
      en: "Verify whether the role sits in fulfillment, field service, manufacturing, or internal business ops, and mirror those KPIs.",
      "pt-BR": "Verifique se a vaga é de distribuição, serviços de campo, indústria ou operações internas e destaque os indicadores desse contexto.",
      es: "Comprueba si el puesto pertenece a distribución, servicios, industria u operaciones internas y refleja los indicadores propios del sector.",
    },
  },
  logisticsCoordinator: {
    recruiterScan: {
      en: "Supply chain leads look for shipment volume, on-time delivery percentage, inventory accuracy, carrier negotiation, and ERP/WMS proficiency.",
      "pt-BR": "Gestores de logística olham volume de embarques, índice de entrega no prazo, acuracidade de estoque, fretes e sistemas ERP/WMS.",
      es: "Responsables de logística revisan volumen de envíos, puntualidad en entrega, exactitud de inventario, transporte y dominio de ERP/WMS.",
    },
    tailoringTips: {
      en: [
        "Pair weekly shipment volume or SKU count with hard reliability numbers (on-time delivery, cycle-count accuracy).",
        "Mention specific freight modes, customs/export documents, and carrier cost savings.",
        "Include the exact ERP and warehouse systems you operated (SAP, NetSuite, TOTVS, WMS) alongside Excel planning.",
      ],
      "pt-BR": [
        "Associe volume de embarques ou SKUs a indicadores claros (entregas no prazo, acuracidade de inventário).",
        "Inclua modalidades de frete, documentação fiscal/expedição e economias obtidas em rotas ou transportadoras.",
        "Liste os sistemas ERP e WMS operados na rotina (SAP, TOTVS, NetSuite) junto com Excel.",
      ],
      es: [
        "Combina volumen de envíos o referencias con resultados concretos (puntualidad de entrega, exactitud de inventario).",
        "Detalla tipos de transporte, documentación aduanera o de expedición y reducciones en coste de flete.",
        "Incluye los ERP y WMS usados en el día a día (SAP, NetSuite) junto con Excel y planificación.",
      ],
    },
    whatToVerify: {
      en: "Check whether the job requires domestic freight, import/export compliance, or warehouse inventory control, and put matching wins first.",
      "pt-BR": "Confira se a vaga exige transporte nacional, comércio exterior ou controle de armazém e posicione os resultados correspondentes primeiro.",
      es: "Verifica si la oferta prioriza transporte nacional, exportación o control de almacén y coloca primero esos logros.",
    },
  },
  hospitalityManager: {
    recruiterScan: {
      en: "Hospitality owners scan for revenue managed, team size across front and back of house, food/labor cost control, and guest review scores.",
      "pt-BR": "Gestores de hotelaria e gastronomia verificam faturamento operado, tamanho de equipe (salão/cozinha/recepção), controle de CMV/escalas e avaliação dos clientes.",
      es: "En hostelería y hoteles se revisan facturación gestionada, tamaño del equipo, control de costes y mermas, turnos y valoración de clientes.",
    },
    tailoringTips: {
      en: [
        "Show both hospitality quality (guest ratings, banquet satisfaction) and business discipline (waste/food cost, labor targets).",
        "Specify property size—rooms, seats, annual sales, or event volume—so employers see your operating level.",
        "List POS, PMS, and scheduling software you actually used alongside health and safety compliance.",
      ],
      "pt-BR": [
        "Equilibre experiência do cliente (avaliações, eventos) com disciplina financeira (controle de CMV, desperdício e escalas).",
        "Contextualize o porte da operação: quartos, equipe, faturamento anual ou volume de eventos.",
        "Cite sistemas de PDV, PMS e escalas usados na rotina junto com boas práticas sanitárias.",
      ],
      es: [
        "Equilibra calidad de servicio (reseñas, satisfacción en eventos) con control económico (mermas, coste laboral).",
        "Indica la dimensión de la operación: habitaciones, equipo, facturación anual o número de eventos.",
        "Menciona sistemas TPV, PMS y gestión de turnos que manejas junto con seguridad alimentaria.",
      ],
    },
    whatToVerify: {
      en: "Check whether the posting leans toward restaurant operations, hotel front-office/rooms, or banquets and events.",
      "pt-BR": "Veja se a vaga foca mais em restaurante, operação hoteleira ou gestão de eventos e ajuste seu resumo e primeiros itens.",
      es: "Comprueba si la oferta se orienta a restaurante, operación hotelera o eventos y banquetes, y adapta tu resumen en consecuencia.",
    },
  },
};
