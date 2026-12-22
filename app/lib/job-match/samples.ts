import type { Locale } from "../i18n/config";

export interface JobMatchSample {
  id: string;
  label: string;
  roleTag: string;
  jobDescription: string;
  resumeText: string;
}

export const SAMPLES_BY_LOCALE: Record<Locale, readonly JobMatchSample[]> = {
  en: [
    {
      id: "en-csm",
      label: "Customer Success",
      roleTag: "Non-tech example",
      jobDescription: `Customer Success Manager — Fieldnote (Remote)

About the role
Fieldnote builds scheduling software for independent service teams. You will guide new B2B SaaS customers from kickoff through long-term adoption.

What you'll need
- 3+ years of experience in Customer Success or Account Management for B2B SaaS products
- Hands-on experience running Customer Onboarding for mid-market or small-business accounts
- Daily comfort with HubSpot or Salesforce and CRM pipeline hygiene
- Track record improving Customer Retention and reducing churn
- Ownership of annual Renewals, Upselling, and Quarterly Business Reviews (QBRs)
- Strong Cross-functional Collaboration with product and support teams

Nice to have
- Familiarity with Zendesk for ticket escalation
- Basic SQL for customer usage reporting`,
      resumeText: `Rachel Morgan
Austin, TX · rachel.morgan@example.com · (512) 555-0148 · linkedin.com/in/rachelmorgan

Customer Success Manager

Summary
Customer success specialist with 4 years of experience supporting B2B SaaS small-business accounts. Focused on smooth onboarding, clear communication, and spotting retention risks early.

Experience

Customer Success Specialist — Bookwell (Remote)
2022 – Present
- Managed 120 small-business accounts across North America, maintaining 94% annual client retention.
- Ran customer onboarding for 40+ new accounts each quarter, cutting time-to-launch from 21 days to 12 days.
- Built monthly churn reports in HubSpot to flag at-risk accounts early for cross-functional teams.
- Helped new clients configure scheduling templates and team permissions during launch calls.

Customer Support Lead — Harbor Desk (Austin, TX)
2020 – 2022
- Resolved 65+ weekly escalations in Zendesk while keeping CSAT at 96%.
- Created 18 self-serve help guides that reduced onboarding support tickets by 28%.

Skills
Customer success, Customer onboarding, HubSpot, Zendesk, SaaS, Client retention, Cross-functional teams, Excel

Education
B.A. in Communication — University of Texas at Austin`,
    },
    {
      id: "en-swe",
      label: "Software Engineer",
      roleTag: "Tech example",
      jobDescription: `Senior Full-Stack Engineer — Northstar Labs (Remote)

Requirements
- 5+ years building web applications with TypeScript, JavaScript, React, and Node.js
- Strong experience designing REST APIs and working with relational databases and SQL
- Production experience deploying containerized services with Docker and Kubernetes
- Practical experience with AWS and CI/CD pipelines
- Solid habits around Unit Testing and Code Review

Nice to have
- Experience with GraphQL APIs
- Infrastructure as Code using Terraform`,
      resumeText: `Jordan Lee
Seattle, WA · jordan.lee@example.com · (206) 555-0192 · github.com/jordanlee

Senior Software Engineer

Summary
Full-stack engineer with 6 years of experience shipping customer-facing web apps, APIs, and cloud backends.

Experience

Senior Software Engineer — Pinecrest Digital
2022 – Present
- Architected customer billing portal in TypeScript and Next.js serving 85,000 monthly active users.
- Built Node.js RESTful APIs backed by PostgreSQL, cutting p95 checkout query latency by 42%.
- Containerized 9 microservices with Docker and deployed them on k8s clusters with zero-downtime rollouts.
- Automated continuous integration and unit tests in GitHub Actions, lowering production regressions by 35%.
- Stored invoice exports in Amazon S3 and processed webhooks via AWS Lambda.

Software Engineer — Beacon Systems
2019 – 2022
- Developed internal dashboards and led weekly code reviews across a 6-engineer squad.
- Migrated legacy batch jobs into Node.js workers, saving 14 hours of manual operations per week.

Skills
TypeScript, Next.js, Node.js, PostgreSQL, Docker, k8s, GitHub Actions, Amazon S3, AWS Lambda, Jest

Education
B.S. in Computer Science — University of Washington`,
    },
  ],

  "pt-BR": [
    {
      id: "pt-csm",
      label: "Sucesso do Cliente",
      roleTag: "Exemplo negócios",
      jobDescription: `Analista de Sucesso do Cliente Pleno — NuvemClara (Remoto)

Sobre a vaga
A NuvemClara desenvolve software B2B SaaS de gestão para pequenas e médias empresas. Você acompanhará contas desde a implantação até a expansão.

Requisitos obrigatórios
- Experiência de 3+ anos em Sucesso do Cliente ou Gestão de Contas em empresas SaaS
- Vivência conduzindo Onboarding de Clientes e treinamentos práticos
- Domínio de CRM (HubSpot ou Salesforce) e planilhas no Excel
- Atuação focada em Retenção de Clientes, análise de churn e NPS
- Experiência com Renovações, Upselling e apresentações executivas (QBRs)
- Boa Comunicação e Colaboração Multifuncional com produto e suporte
- Inglês avançado para atendimento a clientes internacionais

Desejável
- Experiência com Zendesk
- Conhecimento em Power BI`,
      resumeText: `Mariana Costa
São Paulo, SP · CEP 04538-132 · Estado civil: Solteira
mariana.costa@exemplo.com.br · (11) 98765-4321 · linkedin.com/in/marianacosta

Analista de Sucesso do Cliente

Resumo
Profissional com 4 anos de atuação em Sucesso do Cliente no mercado B2B SaaS, com foco na carteira de clientes, redução de churn e melhoria contínua de indicadores de satisfação.

Experiência

Analista de Sucesso do Cliente — AgendaViva (Remoto)
2022 – Atual
- Gerenciei carteira de clientes com 110 contas PME, mantendo retenção anual de 93% e NPS de 72.
- Conduzi onboarding de clientes para mais de 35 novas empresas por trimestre, reduzindo o tempo de ativação em 40%.
- Estruturei relatórios mensais de análise de churn no HubSpot e tabelas dinâmicas no PROCV para orientar equipes multidisciplinares.
- Responsável por acompanhar chamados críticos no Zendesk junto ao time técnico.

Analista de Atendimento ao Cliente — Porto Digital Serviços
2020 – 2022
- Atendi 70+ solicitações semanais via Zendesk com 96% de satisfação (CSAT).
- Criei 15 guias práticos que reduziram em 25% os chamados recorrentes de implantação.

Habilidades e Idiomas
Sucesso do cliente, HubSpot, Zendesk, Tabelas dinâmicas, PROCV, NPS, SaaS, Comunicação assertiva, English (C1 avançado)

Formação
Bacharelado em Administração — Universidade de São Paulo`,
    },
    {
      id: "pt-swe",
      label: "Engenharia de Software",
      roleTag: "Exemplo tech",
      jobDescription: `Desenvolvedor(a) Full-Stack Sênior — Vaga Remota

Requisitos obrigatórios
- 5+ anos com TypeScript, JavaScript, React e Node.js
- Experiência sólida com APIs REST e bancos de dados SQL
- Vivência com Docker, Kubernetes e pipelines de CI/CD
- Experiência em nuvem AWS e Testes Unitários
- Inglês avançado para trabalho com times distribuídos

Desejável
- Experiência com GraphQL
- Infraestrutura como código com Terraform`,
      resumeText: `Lucas Ferreira
Curitiba, PR · lucas.ferreira@exemplo.com.br · (41) 99123-4567 · github.com/lucasferreira

Desenvolvedor Full-Stack Sênior

Resumo
Desenvolvedor com 6 anos de experiência criando aplicações web, APIs RESTful e serviços escaláveis em nuvem.

Experiência

Desenvolvedor Full-Stack Sênior — Atlas Pagamentos (Remoto)
2022 – Atual
- Desenvolvi o painel financeiro em TypeScript e Next.js atendendo 90.000 usuários ativos mensais.
- Implementei APIs REST em Node.js integradas ao PostgreSQL, reduzindo o tempo médio de resposta em 38%.
- Padronizei 8 microsserviços em Docker rodando em k8s com entrega contínua via GitHub Actions.
- Configurei armazenamento de faturas no Amazon S3 e rotinas assíncronas com AWS Lambda.
- Elevei a cobertura de testes unitários para 84% com Jest.

Desenvolvedor Full-Stack — Serra Tech
2019 – 2022
- Criei fluxos de integração bancária e conduzi revisões de código semanais para um time de 5 pessoas.

Habilidades e Idiomas
TypeScript, Next.js, Node.js, PostgreSQL, Docker, k8s, GitHub Actions, Amazon S3, AWS Lambda, Jest, English (fluent)

Formação
Bacharelado em Ciência da Computação — UFPR`,
    },
  ],

  es: [
    {
      id: "es-csm",
      label: "Éxito del Cliente",
      roleTag: "Ejemplo negocio",
      jobDescription: `Especialista de Éxito del Cliente — ClaridadDesk (Remoto)

Sobre el puesto
En ClaridadDesk desarrollamos software B2B SaaS para equipos de servicios. Acompañarás a cada cuenta desde la puesta en marcha hasta su crecimiento.

Requisitos obligatorios
- 3+ años de experiencia en Éxito del Cliente o Gestión de Cuentas en entornos SaaS
- Experiencia liderando Incorporación de Clientes y sesiones de formación
- Manejo diario de CRM (HubSpot o Salesforce) y dominio de Excel
- Experiencia en Retención de Clientes, reducción de churn y seguimiento de NPS
- Gestión de Renovaciones, Upselling y Revisiones Trimestrales de Negocio (QBRs)
- Colaboración Multifuncional con producto y soporte
- Inglés avanzado para clientes internacionales

Deseable
- Experiencia con Zendesk
- Conocimiento de Power BI`,
      resumeText: `Sofía Herrera
Madrid, España · sofia.herrera@ejemplo.es · +34 612 345 678 · linkedin.com/in/sofiaherrera

Especialista de Éxito del Cliente

Resumen
Profesional con 4 años de experiencia en Éxito del Cliente B2B SaaS, enfocada en la cartera de clientes, la incorporación ágil y la mejora sostenida de la retención.

Experiencia

Especialista de Éxito del Cliente — AgendaNorte (Remoto)
2022 – Actualidad
- Gestioné una cartera de clientes de 115 cuentas pymes, manteniendo un 94% de retención anual y un NPS de 71.
- Dirigí la incorporación de clientes para más de 35 cuentas nuevas cada trimestre, reduciendo el tiempo de puesta en marcha en un 38%.
- Elaboré informes mensuales de análisis de churn en HubSpot y tablas dinámicas con BUSCARV junto a equipos multifuncionales.
- Responsable de coordinar incidencias prioritarias en Zendesk con el equipo técnico.

Coordinadora de Atención al Cliente — Vía Clara
2020 – 2022
- Resolví más de 65 consultas semanales en Zendesk con un CSAT del 96%.
- Redacté 16 guías prácticas que redujeron en un 26% las consultas repetitivas de alta.

Habilidades e Idiomas
Éxito del cliente, HubSpot, Zendesk, Tablas dinámicas, BUSCARV, NPS, SaaS, Comunicación efectiva, English (C1)

Formación
Grado en Administración y Dirección de Empresas — Universidad Autónoma de Madrid`,
    },
    {
      id: "es-swe",
      label: "Ingeniería de Software",
      roleTag: "Ejemplo tech",
      jobDescription: `Ingeniero/a de Software Full-Stack Senior — NorteLab (Remoto)

Requisitos obligatorios
- 5+ años desarrollando aplicaciones con TypeScript, JavaScript, React y Node.js
- Experiencia sólida con APIs REST y bases de datos SQL
- Experiencia en producción con Docker, Kubernetes y pipelines de CI/CD
- Conocimiento práctico de AWS y Pruebas Unitarias
- Inglés avanzado para colaborar con equipos internacionales

Deseable
- Experiencia con GraphQL
- Infraestructura como código con Terraform`,
      resumeText: `Diego Morales
Remoto · diego.morales@ejemplo.es · +34 698 765 432 · github.com/diegomorales

Ingeniero de Software Full-Stack Senior

Resumen
Ingeniero de software con 6 años de experiencia creando aplicaciones web, APIs RESTful y servicios en la nube.

Experiencia

Ingeniero de Software Senior — Brújula Digital (Remoto)
2022 – Actualidad
- Diseñé el portal de facturación en TypeScript y Next.js utilizado por 80.000 usuarios activos al mes.
- Construí APIs REST en Node.js sobre PostgreSQL, reduciendo la latencia media de consultas en un 41%.
- Contenericé 8 microservicios con Docker y los desplegué en k8s con integración continua en GitHub Actions.
- Implementé almacenamiento seguro en Amazon S3 y procesos asíncronos con AWS Lambda.
- Aumenté la cobertura de pruebas unitarias hasta el 85% con Jest.

Desarrollador Full-Stack — Faro Sistemas
2019 – 2022
- Desarrollé paneles internos y lideré revisiones de código semanales en un equipo de 5 personas.

Habilidades e Idiomas
TypeScript, Next.js, Node.js, PostgreSQL, Docker, k8s, GitHub Actions, Amazon S3, AWS Lambda, Jest, English (C1)

Formación
Grado en Ingeniería Informática — Universidad Politécnica de Valencia`,
    },
  ],
};
