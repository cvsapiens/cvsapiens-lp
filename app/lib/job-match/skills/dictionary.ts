/**
 * Curated skills with their aliases, for matching job requirements to resume text.
 * Hand-built from the skills that en, pt-BR and es job ads name most: software, data, design, product, sales, marketing,
 * finance, HR, operations, support, healthcare and teaching, plus soft skills and certifications.
 */

export type SkillCategory =
  | "language" | "framework" | "library" | "database" | "cloud" | "devops" | "data"
  | "ml" | "mobile" | "testing" | "security" | "design" | "product" | "tool"
  | "methodology" | "business" | "domain" | "soft" | "certification"

export interface SkillEntry {
  /** Canonical kebab-case id, unique. */
  id: string
  /** Display name with its usual spelling and punctuation ("Node.js", "C#", "CI/CD"). */
  name: string
  /** Other ways the same skill is written: abbreviations, spellings, expansions, pt-BR and es translations. Not broader or narrower skills. */
  aliases: string[]
  category: SkillCategory
  /**
   * For names that are also ordinary words or letters (Go, R, Swift, Spring, Excel, Rust, Make, Dart, Ruby, Chef, Puppet, Express, Flutter…):
   * lowercase words of which at least one must appear in the same sentence for a match to count.
   */
  context?: string[]
  /** Ids of broader skills this one implies (PostgreSQL implies SQL). Optional, use sparingly. */
  implies?: string[]
}

/*
 * How the forms are written:
 * - Names and aliases are unique after lowercasing and stripping accents, so normalise both sides the same way.
 *   "oratória" also stands for the Spanish "oratoria", and "sistemas distribuídos" for "sistemas distribuidos".
 * - Some forms contain others ("Spring Boot" and "Spring", "Power BI" and "BI", "Azure DevOps" and "Azure"):
 *   match leftmost-longest so the longer form wins.
 * - An entry's `context` lists its own unambiguous one-word forms ("golang", "rstudio") and every multi-word
 *   form contains a context word, so only the bare ambiguous form ("Go", "R") ever depends on the sentence.
 * - Context words are written with accents too; normalise them like the text.
 */

/** Words that show a programming language is meant. */
const PROGRAMMING = [
  "programming", "programação", "programación", "language", "languages", "linguagem", "linguagens", "lenguaje", "lenguajes",
  "developer", "developers", "desenvolvedor", "desenvolvedora", "desarrollador", "desarrolladora", "coding",
]

/** Unambiguous language names that tend to share a sentence with an ambiguous one ("Go, Python or Java"). */
const LANGUAGE_PEERS = [
  "python", "java", "javascript", "typescript", "kotlin", "scala", "php", "c++", "c#", "node.js", "nodejs", "elixir", "haskell",
]

/** Project-management tools that tend to be listed together. */
const WORK_TOOLS = [
  "jira", "trello", "asana", "notion", "clickup", "monday.com", "confluence", "slack", "miro", "tools", "ferramentas",
  "herramientas", "tasks", "tarefas", "tareas", "boards", "kanban", "scrum",
]

/** Design tools that tend to be listed together. */
const DESIGN_TOOLS = [
  "adobe", "photoshop", "indesign", "figma", "coreldraw", "canva", "xd", "premiere", "lightroom", "vector", "vetorial",
  "vectorial", "vetores", "vectores",
]

/** Configuration-management words for Chef and Puppet. */
const CONFIG_MANAGEMENT = [
  "devops", "configuration", "configuração", "configuración", "infrastructure", "infraestrutura", "infraestructura",
  "provisioning", "ansible", "terraform", "saltstack", "iac", "servers", "servidores",
]

const MICROSERVICES = ["microservices", "microsserviços", "microservicios"]

export const SKILLS: SkillEntry[] = [
  // ── Programming languages ────────────────────────────────────────────────
  { id: "javascript", name: "JavaScript", aliases: ["JS", "ECMAScript", "ES6", "Vanilla JS"], category: "language" },
  {
    id: "typescript",
    name: "TypeScript",
    aliases: ["TS"],
    category: "language",
    // "TS" alone also shows up in security clearances ("TS/SCI").
    context: [
      "typescript", "javascript", "js", "node.js", "nodejs", "react", "angular", "vue", "deno", "frontend", "front-end",
      "backend", "back-end", ...PROGRAMMING,
    ],
    implies: ["javascript"],
  },
  { id: "python", name: "Python", aliases: ["Python 3", "Python3"], category: "language" },
  { id: "java", name: "Java", aliases: ["Core Java", "Java SE"], category: "language" },
  {
    id: "go",
    name: "Go",
    aliases: ["Golang"],
    category: "language",
    context: [
      "golang", "goroutine", "goroutines", "gin", "go-kit", "grpc", ...MICROSERVICES, ...PROGRAMMING, ...LANGUAGE_PEERS,
    ],
  },
  {
    id: "rust",
    name: "Rust",
    aliases: ["Rustlang"],
    category: "language",
    context: ["rustlang", "cargo", "tokio", "wasm", "webassembly", "golang", "embedded", ...PROGRAMMING, ...LANGUAGE_PEERS],
  },
  {
    id: "c",
    name: "C",
    aliases: ["ANSI C", "C language", "linguagem C", "lenguaje C"],
    category: "language",
    // Also "Vitamin C", "Série C", "C-level": keep hyphenated words whole.
    context: [
      "ansi", "embedded", "embarcados", "embebidos", "firmware", "microcontrollers", "microcontroladores", "c++", "c#",
      "assembly", "linux", "kernel", "gcc", "pointers", "ponteiros", "punteros", "posix", "rtos", "arduino",
      ...PROGRAMMING, "python", "java",
    ],
  },
  { id: "cpp", name: "C++", aliases: ["CPP", "C plus plus", "Modern C++"], category: "language" },
  { id: "csharp", name: "C#", aliases: ["C Sharp", "CSharp"], category: "language" },
  { id: "php", name: "PHP", aliases: [], category: "language" },
  {
    id: "ruby",
    name: "Ruby",
    aliases: [],
    category: "language",
    context: ["rails", "ror", "rspec", "sinatra", "gems", "rubygems", "rubocop", ...PROGRAMMING, ...LANGUAGE_PEERS],
  },
  { id: "kotlin", name: "Kotlin", aliases: [], category: "language" },
  {
    id: "swift",
    name: "Swift",
    aliases: [],
    category: "language",
    // Also the SWIFT bank network and the adjective.
    context: [
      "ios", "swiftui", "xcode", "apple", "iphone", "ipad", "macos", "cocoa", "uikit", "objective-c", "android",
      ...PROGRAMMING, "kotlin",
    ],
  },
  { id: "objective-c", name: "Objective-C", aliases: ["ObjC", "Obj-C", "Objective C"], category: "language" },
  { id: "scala", name: "Scala", aliases: [], category: "language" },
  {
    id: "r",
    name: "R",
    aliases: ["R language", "R programming", "linguagem R", "lenguaje R", "RStudio"],
    category: "language",
    // Brazilian resumes write money as "R$ 10 mil": the matcher must not read "R$" as R.
    context: [
      "rstudio", "tidyverse", "ggplot", "ggplot2", "dplyr", "shiny", "cran", "statistics", "statistical", "estatística",
      "estadística", "econometrics", "econometria", "econometría", "regression", "regressão", "regresión", "analysis",
      "análise", "análisis", "sas", "spss", "stata", "matlab", ...PROGRAMMING, "python",
    ],
  },
  {
    id: "dart",
    name: "Dart",
    aliases: [],
    category: "language",
    context: ["flutter", ...PROGRAMMING, ...LANGUAGE_PEERS],
  },
  { id: "elixir", name: "Elixir", aliases: [], category: "language" },
  { id: "erlang", name: "Erlang", aliases: [], category: "language" },
  { id: "haskell", name: "Haskell", aliases: [], category: "language" },
  { id: "clojure", name: "Clojure", aliases: [], category: "language" },
  { id: "fsharp", name: "F#", aliases: ["FSharp", "F Sharp"], category: "language" },
  { id: "perl", name: "Perl", aliases: [], category: "language" },
  {
    id: "lua",
    name: "Lua",
    aliases: [],
    category: "language",
    // "lua" is "moon" in Portuguese.
    context: ["scripting", "scripts", "roblox", "neovim", "nginx", "openresty", "luajit", "love2d", ...PROGRAMMING, ...LANGUAGE_PEERS],
  },
  {
    id: "julia",
    name: "Julia",
    aliases: [],
    category: "language",
    context: ["scientific", "numerical", "numérico", "numérica", "jupyter", "flux", "matlab", ...PROGRAMMING, ...LANGUAGE_PEERS],
  },
  { id: "matlab", name: "MATLAB", aliases: [], category: "language" },
  { id: "sql", name: "SQL", aliases: ["Structured Query Language"], category: "language" },
  { id: "plsql", name: "PL/SQL", aliases: ["PLSQL"], category: "language", implies: ["sql"] },
  { id: "tsql", name: "T-SQL", aliases: ["TSQL", "Transact-SQL"], category: "language", implies: ["sql"] },
  { id: "bash", name: "Bash", aliases: ["shell scripting", "shell script", "shell scripts", "Bash scripting"], category: "language" },
  { id: "powershell", name: "PowerShell", aliases: [], category: "language" },
  { id: "html", name: "HTML", aliases: ["HTML5"], category: "language" },
  { id: "css", name: "CSS", aliases: ["CSS3"], category: "language" },
  { id: "sass", name: "Sass", aliases: ["SCSS"], category: "language" },
  { id: "vba", name: "VBA", aliases: ["Visual Basic for Applications"], category: "language" },
  { id: "vb-net", name: "VB.NET", aliases: ["Visual Basic .NET"], category: "language" },
  { id: "cobol", name: "COBOL", aliases: [], category: "language" },
  { id: "fortran", name: "Fortran", aliases: [], category: "language" },
  { id: "abap", name: "ABAP", aliases: ["SAP ABAP"], category: "language" },
  { id: "delphi", name: "Delphi", aliases: ["Object Pascal"], category: "language" },
  { id: "groovy", name: "Groovy", aliases: [], category: "language" },
  { id: "webassembly", name: "WebAssembly", aliases: ["Wasm"], category: "language" },
  {
    id: "solidity",
    name: "Solidity",
    aliases: [],
    category: "language",
    context: ["ethereum", "smart", "contracts", "blockchain", "web3", "evm", "hardhat", "truffle", "foundry", "defi", ...PROGRAMMING],
  },
  {
    id: "assembly",
    name: "Assembly",
    aliases: ["Assembly language", "ASM", "x86 assembly", "linguagem assembly", "lenguaje ensamblador"],
    category: "language",
    // "assembly line" in manufacturing resumes.
    context: [
      "asm", "x86", "x64", "mips", "risc-v", "ensamblador", "embedded", "embarcados", "embebidos", "microcontrollers",
      "microcontroladores", "firmware", "low-level", "disassembly", "c++", ...PROGRAMMING,
    ],
  },
  {
    id: "apex",
    name: "Apex",
    aliases: ["Salesforce Apex"],
    category: "language",
    context: ["salesforce", "visualforce", "lightning", "lwc", "soql", "triggers", "sfdc", ...PROGRAMMING],
  },

  // ── Frontend ─────────────────────────────────────────────────────────────
  // "React" stays without context: the verb is rare in resumes, and a skills-section item needs no context anyway.
  { id: "react", name: "React", aliases: ["React.js", "ReactJS"], category: "library" },
  { id: "nextjs", name: "Next.js", aliases: ["NextJS", "Next JS"], category: "framework", implies: ["react"] },
  { id: "vue", name: "Vue.js", aliases: ["Vue", "VueJS"], category: "framework" },
  { id: "nuxt", name: "Nuxt", aliases: ["Nuxt.js", "NuxtJS"], category: "framework", implies: ["vue"] },
  { id: "angular", name: "Angular", aliases: [], category: "framework" },
  { id: "angularjs", name: "AngularJS", aliases: ["Angular.js"], category: "framework" },
  { id: "svelte", name: "Svelte", aliases: [], category: "framework" },
  { id: "sveltekit", name: "SvelteKit", aliases: [], category: "framework", implies: ["svelte"] },
  { id: "jquery", name: "jQuery", aliases: [], category: "library" },
  { id: "redux", name: "Redux", aliases: ["Redux Toolkit"], category: "library" },
  { id: "tanstack-query", name: "TanStack Query", aliases: ["React Query"], category: "library" },
  { id: "rxjs", name: "RxJS", aliases: [], category: "library" },
  { id: "tailwind", name: "Tailwind CSS", aliases: ["Tailwind", "TailwindCSS"], category: "framework" },
  {
    id: "bootstrap",
    name: "Bootstrap",
    aliases: [],
    category: "framework",
    // Also the verb ("bootstrap a team") and the statistics method.
    context: [
      "css", "css3", "html", "html5", "frontend", "front-end", "responsive", "responsivo", "responsiva", "sass", "scss",
      "jquery", "layout", "layouts", "tailwind", "javascript",
    ],
  },
  { id: "material-ui", name: "Material UI", aliases: ["MUI", "Material-UI"], category: "library" },
  { id: "styled-components", name: "styled-components", aliases: ["styled components"], category: "library" },
  { id: "webpack", name: "Webpack", aliases: [], category: "tool" },
  { id: "vite", name: "Vite", aliases: [], category: "tool" },
  { id: "storybook", name: "Storybook", aliases: [], category: "tool" },
  { id: "threejs", name: "Three.js", aliases: ["ThreeJS"], category: "library" },
  {
    id: "d3",
    name: "D3.js",
    aliases: ["D3", "D3js"],
    category: "library",
    // "D3" is also vitamin D3.
    context: [
      "d3.js", "d3js", "javascript", "visualization", "visualisation", "visualização", "visualización", "charts", "gráficos",
      "svg", "dataviz", "dashboards", "frontend", "front-end",
    ],
  },
  { id: "pwa", name: "Progressive web apps", aliases: ["PWA", "PWAs", "progressive web app"], category: "framework" },
  { id: "micro-frontends", name: "Micro-frontends", aliases: ["microfrontends", "micro frontends"], category: "methodology" },

  // ── Backend ──────────────────────────────────────────────────────────────
  { id: "nodejs", name: "Node.js", aliases: ["NodeJS", "Node JS"], category: "framework", implies: ["javascript"] },
  {
    id: "express",
    name: "Express.js",
    aliases: ["Express", "ExpressJS"],
    category: "framework",
    context: [
      "express.js", "expressjs", "node", "node.js", "nodejs", "javascript", "typescript", "api", "apis", "backend",
      "back-end", "middleware", "restful", "mongodb", "mern", "mean", "nestjs",
    ],
    implies: ["nodejs"],
  },
  { id: "nestjs", name: "NestJS", aliases: ["Nest.js"], category: "framework", implies: ["nodejs", "typescript"] },
  { id: "fastify", name: "Fastify", aliases: [], category: "framework", implies: ["nodejs"] },
  { id: "django", name: "Django", aliases: [], category: "framework", implies: ["python"] },
  {
    id: "django-rest-framework",
    name: "Django REST Framework",
    aliases: ["DRF", "Django REST"],
    category: "framework",
    implies: ["django"],
  },
  {
    id: "flask",
    name: "Flask",
    aliases: [],
    category: "framework",
    // Lab glassware in chemistry resumes.
    context: ["python", "api", "apis", "backend", "back-end", "jinja", "sqlalchemy", "restful", "django", "fastapi", "microframework"],
    implies: ["python"],
  },
  { id: "fastapi", name: "FastAPI", aliases: [], category: "framework", implies: ["python"] },
  {
    id: "spring",
    name: "Spring",
    aliases: ["Spring Framework", "Spring MVC"],
    category: "framework",
    // The season ("Spring 2024 internship").
    context: [
      "java", "kotlin", "boot", "framework", "mvc", "hibernate", "jpa", "maven", "gradle", "backend", "back-end",
      "restful", "webflux", "junit", ...MICROSERVICES,
    ],
    implies: ["java"],
  },
  { id: "spring-boot", name: "Spring Boot", aliases: ["SpringBoot"], category: "framework", implies: ["spring"] },
  { id: "hibernate", name: "Hibernate", aliases: [], category: "library", implies: ["java"] },
  { id: "jpa", name: "JPA", aliases: ["Java Persistence API", "Jakarta Persistence"], category: "library", implies: ["java"] },
  { id: "jakarta-ee", name: "Jakarta EE", aliases: ["Java EE", "J2EE", "JEE"], category: "framework", implies: ["java"] },
  { id: "quarkus", name: "Quarkus", aliases: [], category: "framework", implies: ["java"] },
  {
    id: "ruby-on-rails",
    name: "Ruby on Rails",
    aliases: ["RoR", "Rails"],
    category: "framework",
    // Railway rails.
    context: [
      "ruby", "ror", "activerecord", "rspec", "sidekiq", "backend", "back-end", "framework", "mvc", "api", "apis",
      "developer", "desenvolvedor", "desarrollador",
    ],
    implies: ["ruby"],
  },
  { id: "laravel", name: "Laravel", aliases: [], category: "framework", implies: ["php"] },
  { id: "symfony", name: "Symfony", aliases: [], category: "framework", implies: ["php"] },
  { id: "dotnet", name: ".NET", aliases: [".NET Core", ".NET Framework", "dotnet", "dot net"], category: "framework" },
  { id: "aspnet", name: "ASP.NET", aliases: ["ASP.NET Core", "ASP.NET MVC"], category: "framework", implies: ["dotnet"] },
  { id: "entity-framework", name: "Entity Framework", aliases: ["EF Core", "Entity Framework Core"], category: "library", implies: ["dotnet"] },
  { id: "blazor", name: "Blazor", aliases: [], category: "framework", implies: ["dotnet"] },
  { id: "sqlalchemy", name: "SQLAlchemy", aliases: [], category: "library", implies: ["python"] },
  {
    id: "celery",
    name: "Celery",
    aliases: [],
    category: "library",
    context: ["python", "django", "flask", "redis", "rabbitmq", "tasks", "queue", "queues", "workers", "async", "assíncrono", "asíncrono"],
    implies: ["python"],
  },
  {
    id: "prisma",
    name: "Prisma",
    aliases: ["Prisma ORM"],
    category: "library",
    // "prisma" is "prism" in Portuguese and Spanish.
    context: ["orm", "typescript", "node.js", "nodejs", "postgresql", "postgres", "mysql", "database", "schema", "migrations", "graphql"],
  },
  {
    id: "rest-api",
    name: "REST APIs",
    aliases: ["REST", "RESTful", "RESTful APIs", "REST API", "API REST", "APIs REST", "APIs RESTful", "RESTful services"],
    category: "tool",
    // "the rest of the team".
    context: [
      "restful", "api", "apis", "json", "http", "endpoints", "graphql", "soap", "swagger", "openapi", "webservices", ...MICROSERVICES,
    ],
  },
  {
    id: "soap",
    name: "SOAP",
    aliases: ["SOAP web services"],
    category: "tool",
    context: ["wsdl", "xml", "api", "apis", "restful", "webservices", "web", "integration", "integração", "integración"],
  },
  { id: "graphql", name: "GraphQL", aliases: [], category: "tool" },
  { id: "grpc", name: "gRPC", aliases: [], category: "tool" },
  { id: "websockets", name: "WebSockets", aliases: ["WebSocket"], category: "tool" },
  { id: "swagger", name: "Swagger", aliases: ["OpenAPI"], category: "tool" },
  {
    id: "microservices",
    name: "Microservices",
    aliases: [
      "microservice", "microservice architecture", "microsserviços", "arquitetura de microsserviços", "microservicios",
      "arquitectura de microservicios",
    ],
    category: "methodology",
  },
  { id: "api-design", name: "API design", aliases: ["design de APIs", "diseño de APIs"], category: "methodology" },

  // ── Mobile ───────────────────────────────────────────────────────────────
  { id: "android", name: "Android", aliases: ["Android SDK"], category: "mobile" },
  { id: "ios", name: "iOS", aliases: ["iOS SDK"], category: "mobile" },
  { id: "react-native", name: "React Native", aliases: ["React-Native"], category: "mobile", implies: ["react"] },
  {
    id: "flutter",
    name: "Flutter",
    aliases: [],
    category: "mobile",
    context: [
      "dart", "mobile", "android", "ios", "app", "apps", "aplicativos", "aplicaciones", "widgets", "cross-platform",
      "multiplataforma", "firebase", "framework", "developer", "desenvolvedor", "desarrollador",
    ],
    implies: ["dart"],
  },
  {
    id: "ionic",
    name: "Ionic",
    aliases: ["Ionic Framework"],
    category: "mobile",
    // Chemistry ("ionic bonds").
    context: ["mobile", "hybrid", "híbrido", "híbridos", "capacitor", "cordova", "angular", "app", "apps", "aplicativos", "aplicaciones", "framework"],
  },
  { id: "xamarin", name: "Xamarin", aliases: [], category: "mobile" },
  { id: "dotnet-maui", name: ".NET MAUI", aliases: ["MAUI"], category: "mobile", implies: ["dotnet"] },
  { id: "swiftui", name: "SwiftUI", aliases: [], category: "mobile", implies: ["swift"] },
  { id: "uikit", name: "UIKit", aliases: [], category: "mobile" },
  { id: "jetpack-compose", name: "Jetpack Compose", aliases: [], category: "mobile", implies: ["android"] },
  { id: "xcode", name: "Xcode", aliases: [], category: "mobile" },
  {
    id: "mobile-development",
    name: "Mobile development",
    aliases: [
      "mobile app development", "desenvolvimento mobile", "desenvolvimento de aplicativos", "desarrollo móvil",
      "desarrollo de aplicaciones móviles",
    ],
    category: "mobile",
  },

  // ── Databases ────────────────────────────────────────────────────────────
  { id: "postgresql", name: "PostgreSQL", aliases: ["Postgres", "Postgre"], category: "database", implies: ["sql"] },
  { id: "mysql", name: "MySQL", aliases: [], category: "database", implies: ["sql"] },
  { id: "mariadb", name: "MariaDB", aliases: [], category: "database", implies: ["sql"] },
  {
    id: "sql-server",
    name: "SQL Server",
    aliases: ["Microsoft SQL Server", "MS SQL Server", "MSSQL", "MS SQL"],
    category: "database",
    implies: ["sql"],
  },
  { id: "oracle-database", name: "Oracle Database", aliases: ["Oracle", "Oracle DB"], category: "database", implies: ["sql"] },
  { id: "sqlite", name: "SQLite", aliases: [], category: "database", implies: ["sql"] },
  { id: "mongodb", name: "MongoDB", aliases: ["Mongo"], category: "database" },
  { id: "redis", name: "Redis", aliases: [], category: "database" },
  { id: "memcached", name: "Memcached", aliases: [], category: "database" },
  {
    id: "cassandra",
    name: "Apache Cassandra",
    aliases: ["Cassandra"],
    category: "database",
    context: ["apache", "nosql", "database", "databases", "cql", "datastax", "cluster", "clusters", "scylladb"],
  },
  { id: "dynamodb", name: "DynamoDB", aliases: ["Amazon DynamoDB"], category: "database", implies: ["aws"] },
  { id: "elasticsearch", name: "Elasticsearch", aliases: ["Elastic Search"], category: "database" },
  { id: "opensearch", name: "OpenSearch", aliases: [], category: "database" },
  { id: "neo4j", name: "Neo4j", aliases: [], category: "database" },
  { id: "firestore", name: "Cloud Firestore", aliases: ["Firestore"], category: "database", implies: ["firebase"] },
  { id: "cosmos-db", name: "Azure Cosmos DB", aliases: ["Cosmos DB", "CosmosDB"], category: "database", implies: ["azure"] },
  { id: "clickhouse", name: "ClickHouse", aliases: [], category: "database" },
  {
    id: "nosql",
    name: "NoSQL",
    aliases: ["non-relational databases", "bancos de dados não relacionais", "bases de datos no relacionales"],
    category: "database",
  },
  {
    id: "relational-databases",
    name: "Relational databases",
    aliases: [
      "RDBMS", "relational database", "banco de dados relacional", "bancos de dados relacionais", "bases de datos relacionales",
      "base de datos relacional",
    ],
    category: "database",
  },
  {
    id: "vector-databases",
    name: "Vector databases",
    aliases: ["vector database", "vector store", "bancos de dados vetoriais", "bases de datos vectoriales"],
    category: "database",
  },
  {
    id: "database-design",
    name: "Database design",
    aliases: ["schema design", "modelagem de banco de dados", "diseño de bases de datos"],
    category: "database",
  },
  {
    id: "database-administration",
    name: "Database administration",
    aliases: ["DBA", "administração de banco de dados", "administración de bases de datos"],
    category: "database",
  },
  {
    id: "query-optimization",
    name: "Query optimization",
    aliases: ["query tuning", "otimização de consultas", "optimización de consultas"],
    category: "database",
  },

  // ── Cloud: providers and platforms ───────────────────────────────────────
  { id: "aws", name: "AWS", aliases: ["Amazon Web Services"], category: "cloud" },
  { id: "gcp", name: "Google Cloud", aliases: ["GCP", "Google Cloud Platform"], category: "cloud" },
  { id: "azure", name: "Microsoft Azure", aliases: ["Azure"], category: "cloud" },
  { id: "oracle-cloud", name: "Oracle Cloud", aliases: ["OCI", "Oracle Cloud Infrastructure"], category: "cloud" },
  { id: "firebase", name: "Firebase", aliases: [], category: "cloud" },
  { id: "supabase", name: "Supabase", aliases: [], category: "cloud" },
  { id: "heroku", name: "Heroku", aliases: [], category: "cloud" },
  { id: "vercel", name: "Vercel", aliases: [], category: "cloud" },
  { id: "netlify", name: "Netlify", aliases: [], category: "cloud" },
  { id: "cloudflare", name: "Cloudflare", aliases: [], category: "cloud" },
  { id: "digitalocean", name: "DigitalOcean", aliases: ["Digital Ocean"], category: "cloud" },
  {
    id: "cloud-computing",
    name: "Cloud computing",
    aliases: ["cloud", "computação em nuvem", "nuvem", "computación en la nube", "nube"],
    category: "cloud",
  },
  {
    id: "serverless",
    name: "Serverless",
    aliases: ["serverless architecture", "arquitetura serverless", "arquitectura serverless", "computação sem servidor", "computación sin servidor"],
    category: "cloud",
  },
  { id: "vpc", name: "VPC", aliases: ["Virtual Private Cloud"], category: "cloud" },

  // ── Cloud: AWS services ──────────────────────────────────────────────────
  { id: "ec2", name: "Amazon EC2", aliases: ["EC2", "AWS EC2"], category: "cloud", implies: ["aws"] },
  { id: "s3", name: "Amazon S3", aliases: ["S3", "AWS S3"], category: "cloud", implies: ["aws"] },
  {
    id: "aws-lambda",
    name: "AWS Lambda",
    aliases: ["Lambda", "Amazon Lambda"],
    category: "cloud",
    // Also lambda functions in any language.
    context: ["aws", "amazon", "serverless", "sqs", "sns", "dynamodb", "s3", "cloudwatch", "eventbridge", "gateway"],
    implies: ["aws"],
  },
  { id: "ecs", name: "Amazon ECS", aliases: ["ECS", "AWS ECS", "Elastic Container Service"], category: "cloud", implies: ["aws"] },
  { id: "eks", name: "Amazon EKS", aliases: ["EKS", "AWS EKS", "Elastic Kubernetes Service"], category: "cloud", implies: ["aws", "kubernetes"] },
  { id: "fargate", name: "AWS Fargate", aliases: ["Fargate"], category: "cloud", implies: ["aws"] },
  { id: "rds", name: "Amazon RDS", aliases: ["RDS", "AWS RDS", "Relational Database Service"], category: "cloud", implies: ["aws"] },
  {
    id: "aurora",
    name: "Amazon Aurora",
    aliases: ["Aurora", "AWS Aurora"],
    category: "cloud",
    // A first name, and "dawn" in Portuguese and Spanish.
    context: ["aws", "amazon", "rds", "mysql", "postgresql", "postgres", "database", "serverless"],
    implies: ["aws"],
  },
  { id: "cloudformation", name: "AWS CloudFormation", aliases: ["CloudFormation"], category: "cloud", implies: ["aws"] },
  { id: "cloudwatch", name: "Amazon CloudWatch", aliases: ["CloudWatch"], category: "cloud", implies: ["aws"] },
  { id: "sqs", name: "Amazon SQS", aliases: ["SQS", "AWS SQS", "Simple Queue Service"], category: "cloud", implies: ["aws"] },
  { id: "sns", name: "Amazon SNS", aliases: ["SNS", "AWS SNS", "Simple Notification Service"], category: "cloud", implies: ["aws"] },
  { id: "api-gateway", name: "Amazon API Gateway", aliases: ["AWS API Gateway"], category: "cloud", implies: ["aws"] },
  { id: "cloudfront", name: "Amazon CloudFront", aliases: ["CloudFront"], category: "cloud", implies: ["aws"] },
  { id: "route-53", name: "Amazon Route 53", aliases: ["Route 53", "Route53"], category: "cloud", implies: ["aws"] },
  { id: "kinesis", name: "Amazon Kinesis", aliases: ["Kinesis"], category: "cloud", implies: ["aws"] },
  { id: "aws-glue", name: "AWS Glue", aliases: [], category: "cloud", implies: ["aws"] },
  {
    id: "athena",
    name: "Amazon Athena",
    aliases: ["Athena", "AWS Athena"],
    category: "cloud",
    context: ["aws", "amazon", "s3", "sql", "queries", "presto", "glue", "lake"],
    implies: ["aws"],
  },
  // Bare "EMR" is left out: it also means electronic medical records.
  { id: "amazon-emr", name: "Amazon EMR", aliases: ["AWS EMR", "Elastic MapReduce"], category: "cloud", implies: ["aws"] },
  { id: "redshift", name: "Amazon Redshift", aliases: ["Redshift", "AWS Redshift"], category: "cloud", implies: ["aws"] },
  { id: "sagemaker", name: "Amazon SageMaker", aliases: ["SageMaker", "AWS SageMaker"], category: "cloud", implies: ["aws"] },
  { id: "bedrock", name: "Amazon Bedrock", aliases: ["AWS Bedrock"], category: "cloud", implies: ["aws"] },
  { id: "elastic-beanstalk", name: "AWS Elastic Beanstalk", aliases: ["Elastic Beanstalk"], category: "cloud", implies: ["aws"] },
  { id: "step-functions", name: "AWS Step Functions", aliases: ["Step Functions"], category: "cloud", implies: ["aws"] },
  { id: "cognito", name: "Amazon Cognito", aliases: ["Cognito"], category: "cloud", implies: ["aws"] },

  // ── Cloud: Google Cloud services ─────────────────────────────────────────
  { id: "compute-engine", name: "Google Compute Engine", aliases: ["Compute Engine"], category: "cloud", implies: ["gcp"] },
  { id: "gke", name: "Google Kubernetes Engine", aliases: ["GKE"], category: "cloud", implies: ["gcp", "kubernetes"] },
  { id: "cloud-run", name: "Cloud Run", aliases: ["Google Cloud Run"], category: "cloud", implies: ["gcp"] },
  { id: "cloud-functions", name: "Google Cloud Functions", aliases: ["Cloud Functions"], category: "cloud", implies: ["gcp"] },
  { id: "cloud-storage", name: "Google Cloud Storage", aliases: ["GCS"], category: "cloud", implies: ["gcp"] },
  { id: "app-engine", name: "Google App Engine", aliases: ["App Engine", "GAE"], category: "cloud", implies: ["gcp"] },
  { id: "bigquery", name: "BigQuery", aliases: ["Google BigQuery"], category: "cloud", implies: ["gcp"] },
  // Bare "Pub/Sub" is also the generic publish/subscribe pattern.
  { id: "pubsub", name: "Google Cloud Pub/Sub", aliases: ["Cloud Pub/Sub", "GCP Pub/Sub"], category: "cloud", implies: ["gcp"] },
  { id: "dataflow", name: "Google Cloud Dataflow", aliases: ["Cloud Dataflow", "GCP Dataflow"], category: "cloud", implies: ["gcp"] },
  { id: "vertex-ai", name: "Vertex AI", aliases: ["Google Vertex AI"], category: "cloud", implies: ["gcp"] },

  // ── Cloud: Azure services ────────────────────────────────────────────────
  { id: "aks", name: "Azure Kubernetes Service", aliases: ["AKS"], category: "cloud", implies: ["azure", "kubernetes"] },
  { id: "azure-functions", name: "Azure Functions", aliases: [], category: "cloud", implies: ["azure"] },
  { id: "azure-app-service", name: "Azure App Service", aliases: ["App Service"], category: "cloud", implies: ["azure"] },
  { id: "azure-blob-storage", name: "Azure Blob Storage", aliases: ["Blob Storage"], category: "cloud", implies: ["azure"] },
  { id: "azure-sql", name: "Azure SQL Database", aliases: ["Azure SQL"], category: "cloud", implies: ["azure", "sql"] },
  { id: "azure-data-factory", name: "Azure Data Factory", aliases: ["ADF", "Data Factory"], category: "cloud", implies: ["azure"] },
  { id: "azure-synapse", name: "Azure Synapse Analytics", aliases: ["Azure Synapse"], category: "cloud", implies: ["azure"] },
  { id: "entra-id", name: "Microsoft Entra ID", aliases: ["Entra ID", "Azure AD", "Azure Active Directory"], category: "cloud", implies: ["azure"] },

  // ── DevOps and infrastructure ────────────────────────────────────────────
  { id: "devops", name: "DevOps", aliases: ["Dev Ops"], category: "devops" },
  { id: "sre", name: "Site Reliability Engineering", aliases: ["SRE"], category: "devops" },
  { id: "docker", name: "Docker", aliases: [], category: "devops" },
  { id: "docker-compose", name: "Docker Compose", aliases: ["docker-compose"], category: "devops", implies: ["docker"] },
  {
    id: "containerization",
    name: "Containerization",
    aliases: ["containerisation", "conteinerização", "containerização", "contenerización"],
    category: "devops",
  },
  { id: "kubernetes", name: "Kubernetes", aliases: ["K8s"], category: "devops" },
  { id: "openshift", name: "OpenShift", aliases: ["Red Hat OpenShift"], category: "devops", implies: ["kubernetes"] },
  {
    id: "helm",
    name: "Helm",
    aliases: ["Helm charts"],
    category: "devops",
    // "at the helm".
    context: ["kubernetes", "k8s", "charts", "chart", "helmfile", "argocd", "eks", "gke", "aks", "manifests", "deployments", "deploy"],
    implies: ["kubernetes"],
  },
  { id: "argocd", name: "Argo CD", aliases: ["ArgoCD"], category: "devops" },
  { id: "istio", name: "Istio", aliases: [], category: "devops" },
  { id: "terraform", name: "Terraform", aliases: [], category: "devops" },
  { id: "pulumi", name: "Pulumi", aliases: [], category: "devops" },
  { id: "ansible", name: "Ansible", aliases: [], category: "devops" },
  { id: "chef", name: "Chef", aliases: [], category: "devops", context: ["puppet", ...CONFIG_MANAGEMENT] },
  { id: "puppet", name: "Puppet", aliases: [], category: "devops", context: ["chef", "manifests", ...CONFIG_MANAGEMENT] },
  {
    id: "iac",
    name: "Infrastructure as Code",
    aliases: ["IaC", "infraestrutura como código", "infraestructura como código"],
    category: "devops",
  },
  {
    id: "ci-cd",
    name: "CI/CD",
    aliases: [
      "CICD", "continuous integration", "continuous delivery", "continuous deployment", "integração contínua",
      "entrega contínua", "deploy contínuo", "implantação contínua", "integración continua", "despliegue continuo",
    ],
    category: "devops",
  },
  { id: "github-actions", name: "GitHub Actions", aliases: [], category: "devops" },
  { id: "gitlab-ci", name: "GitLab CI", aliases: ["GitLab CI/CD"], category: "devops" },
  { id: "jenkins", name: "Jenkins", aliases: [], category: "devops" },
  { id: "circleci", name: "CircleCI", aliases: [], category: "devops" },
  { id: "azure-devops", name: "Azure DevOps", aliases: ["VSTS", "TFS", "Team Foundation Server"], category: "devops" },
  { id: "git", name: "Git", aliases: [], category: "devops" },
  { id: "github", name: "GitHub", aliases: [], category: "devops" },
  { id: "gitlab", name: "GitLab", aliases: [], category: "devops" },
  { id: "bitbucket", name: "Bitbucket", aliases: [], category: "devops" },
  {
    id: "version-control",
    name: "Version control",
    aliases: ["source control", "controle de versão", "versionamento de código", "control de versiones"],
    category: "devops",
  },
  { id: "linux", name: "Linux", aliases: ["GNU/Linux"], category: "devops" },
  { id: "rhel", name: "Red Hat Enterprise Linux", aliases: ["RHEL"], category: "devops", implies: ["linux"] },
  { id: "unix", name: "Unix", aliases: [], category: "devops" },
  { id: "windows-server", name: "Windows Server", aliases: [], category: "devops" },
  { id: "active-directory", name: "Active Directory", aliases: ["Microsoft Active Directory"], category: "devops" },
  { id: "nginx", name: "Nginx", aliases: [], category: "devops" },
  { id: "apache-http-server", name: "Apache HTTP Server", aliases: ["Apache httpd", "httpd"], category: "devops" },
  {
    id: "networking",
    name: "Computer networking",
    aliases: ["TCP/IP", "computer networks", "redes de computadores", "redes de computadoras"],
    category: "devops",
  },
  { id: "vmware", name: "VMware", aliases: ["vSphere"], category: "devops" },
  { id: "virtualization", name: "Virtualization", aliases: ["virtualisation", "virtualização", "virtualización"], category: "devops" },
  {
    id: "system-administration",
    name: "System administration",
    aliases: ["sysadmin", "systems administration", "administração de sistemas", "administración de sistemas"],
    category: "devops",
  },
  {
    id: "incident-management",
    name: "Incident management",
    aliases: ["incident response", "gestão de incidentes", "gestión de incidentes"],
    category: "devops",
  },
  { id: "observability", name: "Observability", aliases: ["observabilidade", "observabilidad"], category: "devops" },
  { id: "prometheus", name: "Prometheus", aliases: [], category: "devops" },
  { id: "grafana", name: "Grafana", aliases: [], category: "devops" },
  { id: "opentelemetry", name: "OpenTelemetry", aliases: ["OTel"], category: "devops" },
  { id: "datadog", name: "Datadog", aliases: [], category: "devops" },
  { id: "new-relic", name: "New Relic", aliases: ["NewRelic"], category: "devops" },
  { id: "sentry", name: "Sentry", aliases: [], category: "devops" },
  { id: "elk", name: "ELK Stack", aliases: ["ELK", "Elastic Stack"], category: "devops" },
  { id: "kibana", name: "Kibana", aliases: [], category: "devops" },
  { id: "logstash", name: "Logstash", aliases: [], category: "devops" },
  { id: "splunk", name: "Splunk", aliases: [], category: "devops" },
  { id: "zabbix", name: "Zabbix", aliases: [], category: "devops" },
  { id: "nagios", name: "Nagios", aliases: [], category: "devops" },
  { id: "pagerduty", name: "PagerDuty", aliases: [], category: "devops" },
  { id: "finops", name: "FinOps", aliases: ["cloud cost optimization"], category: "devops" },

  // ── Messaging ────────────────────────────────────────────────────────────
  { id: "kafka", name: "Apache Kafka", aliases: ["Kafka"], category: "tool" },
  { id: "rabbitmq", name: "RabbitMQ", aliases: [], category: "tool" },
  { id: "activemq", name: "ActiveMQ", aliases: ["Apache ActiveMQ"], category: "tool" },
  {
    // "messaging" alone is left out: marketing uses it for brand messaging.
    id: "message-queues",
    name: "Message queues",
    aliases: ["message queue", "message brokers", "message broker", "mensageria", "filas de mensagens", "colas de mensajes"],
    category: "tool",
  },
  {
    id: "event-driven-architecture",
    name: "Event-driven architecture",
    aliases: ["event-driven", "arquitetura orientada a eventos", "arquitectura orientada a eventos", "arquitectura dirigida por eventos"],
    category: "methodology",
  },

  // ── Software engineering practices ───────────────────────────────────────
  {
    id: "frontend-development",
    name: "Frontend development",
    aliases: ["frontend", "front-end", "front end", "desenvolvimento front-end", "desarrollo front-end"],
    category: "domain",
  },
  {
    id: "backend-development",
    name: "Backend development",
    aliases: ["backend", "back-end", "back end", "desenvolvimento back-end", "desarrollo back-end"],
    category: "domain",
  },
  {
    id: "fullstack-development",
    name: "Full-stack development",
    aliases: ["full-stack", "full stack", "fullstack", "desenvolvimento full stack", "desarrollo full stack"],
    category: "domain",
  },
  { id: "web-development", name: "Web development", aliases: ["desenvolvimento web", "desarrollo web"], category: "domain" },
  {
    id: "embedded-systems",
    name: "Embedded systems",
    aliases: ["embedded software", "sistemas embarcados", "sistemas embebidos"],
    category: "domain",
  },
  {
    id: "game-development",
    name: "Game development",
    aliases: ["gamedev", "desenvolvimento de jogos", "desarrollo de videojuegos", "desarrollo de juegos"],
    category: "domain",
  },
  {
    id: "software-architecture",
    name: "Software architecture",
    aliases: ["arquitetura de software", "arquitectura de software"],
    category: "methodology",
  },
  { id: "system-design", name: "System design", aliases: ["systems design", "design de sistemas", "diseño de sistemas"], category: "methodology" },
  {
    id: "distributed-systems",
    name: "Distributed systems",
    aliases: ["sistemas distribuídos"],
    category: "methodology",
  },
  {
    id: "data-structures-algorithms",
    name: "Data structures and algorithms",
    aliases: ["DSA", "data structures", "algorithms", "estruturas de dados", "estructuras de datos", "algoritmos"],
    category: "methodology",
  },
  {
    id: "concurrency",
    name: "Concurrency",
    aliases: ["multithreading", "concurrent programming", "programação concorrente", "programación concurrente"],
    category: "methodology",
  },
  {
    id: "oop",
    name: "Object-oriented programming",
    aliases: [
      "OOP", "object oriented programming", "object-oriented", "POO", "programação orientada a objetos",
      "orientação a objetos", "programación orientada a objetos", "orientación a objetos",
    ],
    category: "methodology",
  },
  {
    id: "functional-programming",
    name: "Functional programming",
    aliases: ["programação funcional", "programación funcional"],
    category: "methodology",
  },
  {
    id: "design-patterns",
    name: "Design patterns",
    aliases: ["padrões de projeto", "padrões de design", "patrones de diseño"],
    category: "methodology",
  },
  {
    // Bare "SOLID" is left out: "solid experience" is everywhere in job ads.
    id: "solid",
    name: "SOLID principles",
    aliases: ["princípios SOLID"],
    category: "methodology",
  },
  { id: "clean-code", name: "Clean code", aliases: ["código limpo", "código limpio"], category: "methodology" },
  {
    id: "clean-architecture",
    name: "Clean architecture",
    aliases: ["hexagonal architecture", "arquitetura limpa", "arquitetura hexagonal", "arquitectura limpia", "arquitectura hexagonal"],
    category: "methodology",
  },
  {
    id: "ddd",
    name: "Domain-Driven Design",
    aliases: ["DDD", "domain driven design", "design orientado a domínio", "diseño guiado por el dominio", "diseño orientado al dominio"],
    category: "methodology",
    // Brazilian phone area codes are also "DDD".
    context: [
      "domain", "domínio", "dominio", "driven", "design", "diseño", "architecture", "arquitetura", "arquitectura", "bounded",
      "aggregates", "hexagonal", "cqrs", "event", "sourcing", "tdd", "solid", "clean", "patterns", "padrões", "patrones",
      "software", "backend", "back-end", ...MICROSERVICES,
    ],
  },
  { id: "code-review", name: "Code review", aliases: ["code reviews", "revisão de código", "revisión de código"], category: "methodology" },
  {
    id: "pair-programming",
    name: "Pair programming",
    aliases: ["programação em par", "programación en pareja", "programación en pares"],
    category: "methodology",
  },

  // ── Testing and QA ───────────────────────────────────────────────────────
  {
    id: "qa",
    name: "Quality assurance",
    aliases: ["QA", "software quality assurance", "garantia de qualidade", "garantía de calidad", "aseguramiento de la calidad"],
    category: "testing",
  },
  {
    id: "test-automation",
    name: "Test automation",
    aliases: [
      "automated testing", "automated tests", "testes automatizados", "automação de testes", "pruebas automatizadas",
      "automatización de pruebas",
    ],
    category: "testing",
  },
  {
    id: "unit-testing",
    name: "Unit testing",
    aliases: ["unit tests", "testes unitários", "testes de unidade", "pruebas unitarias"],
    category: "testing",
  },
  {
    id: "integration-testing",
    name: "Integration testing",
    aliases: ["integration tests", "testes de integração", "pruebas de integración"],
    category: "testing",
  },
  {
    id: "e2e-testing",
    name: "End-to-end testing",
    aliases: ["E2E", "E2E testing", "end-to-end tests", "testes end-to-end", "testes E2E", "pruebas end-to-end", "pruebas E2E"],
    category: "testing",
  },
  { id: "manual-testing", name: "Manual testing", aliases: ["testes manuais", "pruebas manuales"], category: "testing" },
  {
    id: "performance-testing",
    name: "Performance testing",
    aliases: ["load testing", "stress testing", "testes de performance", "testes de carga", "pruebas de rendimiento", "pruebas de carga"],
    category: "testing",
  },
  { id: "api-testing", name: "API testing", aliases: ["testes de API", "pruebas de API"], category: "testing" },
  {
    id: "tdd",
    name: "Test-driven development",
    aliases: ["TDD", "test driven development", "desenvolvimento orientado a testes", "desarrollo guiado por pruebas"],
    category: "testing",
    implies: ["unit-testing"],
  },
  {
    id: "bdd",
    name: "Behavior-driven development",
    aliases: [
      "BDD", "behaviour-driven development", "behavior driven development", "desenvolvimento orientado a comportamento",
      "desarrollo guiado por comportamiento",
    ],
    category: "testing",
  },
  { id: "jest", name: "Jest", aliases: [], category: "testing" },
  { id: "vitest", name: "Vitest", aliases: [], category: "testing" },
  {
    id: "mocha",
    name: "Mocha",
    aliases: ["Mocha.js"],
    category: "testing",
    context: ["mocha.js", "chai", "sinon", "javascript", "node", "node.js", "nodejs", "tests", "testing", "testes", "pruebas", "unit"],
  },
  { id: "cypress", name: "Cypress", aliases: [], category: "testing" },
  { id: "playwright", name: "Playwright", aliases: [], category: "testing" },
  { id: "selenium", name: "Selenium", aliases: ["Selenium WebDriver"], category: "testing" },
  { id: "puppeteer", name: "Puppeteer", aliases: [], category: "testing" },
  { id: "testing-library", name: "Testing Library", aliases: ["React Testing Library"], category: "testing" },
  { id: "junit", name: "JUnit", aliases: [], category: "testing" },
  { id: "pytest", name: "pytest", aliases: [], category: "testing" },
  { id: "mockito", name: "Mockito", aliases: [], category: "testing" },
  { id: "rspec", name: "RSpec", aliases: [], category: "testing" },
  { id: "appium", name: "Appium", aliases: [], category: "testing" },
  { id: "jmeter", name: "JMeter", aliases: ["Apache JMeter"], category: "testing" },
  { id: "k6", name: "k6", aliases: ["Grafana k6"], category: "testing" },
  {
    id: "postman",
    name: "Postman",
    aliases: [],
    category: "testing",
    // Also a mail carrier.
    context: ["api", "apis", "rest", "restful", "endpoints", "collections", "newman", "swagger", "insomnia", "http", "testing", "testes", "pruebas"],
  },
  {
    id: "cucumber",
    name: "Cucumber",
    aliases: [],
    category: "testing",
    context: ["bdd", "gherkin", "testing", "tests", "testes", "pruebas", "automation", "automação", "automatización", "selenium", "scenarios", "cenários", "escenarios"],
  },

  // ── Security and compliance ──────────────────────────────────────────────
  {
    id: "cybersecurity",
    name: "Cybersecurity",
    aliases: [
      "cyber security", "information security", "infosec", "segurança da informação", "segurança cibernética",
      "cibersegurança", "seguridad de la información", "ciberseguridad",
    ],
    category: "security",
  },
  {
    id: "application-security",
    name: "Application security",
    aliases: ["AppSec", "segurança de aplicações", "seguridad de aplicaciones"],
    category: "security",
  },
  { id: "network-security", name: "Network security", aliases: ["segurança de redes", "seguridad de redes"], category: "security" },
  { id: "devsecops", name: "DevSecOps", aliases: [], category: "security" },
  { id: "owasp", name: "OWASP", aliases: ["OWASP Top 10"], category: "security" },
  {
    id: "penetration-testing",
    name: "Penetration testing",
    aliases: ["pentest", "pentesting", "pen testing", "testes de invasão", "teste de intrusão", "pruebas de penetración"],
    category: "security",
  },
  {
    id: "vulnerability-management",
    name: "Vulnerability management",
    aliases: ["gestão de vulnerabilidades", "gestión de vulnerabilidades"],
    category: "security",
  },
  {
    id: "threat-modeling",
    name: "Threat modeling",
    aliases: ["threat modelling", "modelagem de ameaças", "modelado de amenazas"],
    category: "security",
  },
  { id: "siem", name: "SIEM", aliases: ["Security Information and Event Management"], category: "security" },
  {
    id: "iam",
    name: "IAM",
    aliases: [
      "Identity and Access Management", "AWS IAM", "gestão de identidades e acessos", "gestión de identidades y accesos",
    ],
    category: "security",
  },
  { id: "oauth", name: "OAuth", aliases: ["OAuth 2.0", "OAuth2"], category: "security" },
  { id: "oidc", name: "OpenID Connect", aliases: ["OIDC"], category: "security" },
  { id: "jwt", name: "JWT", aliases: ["JSON Web Token", "JSON Web Tokens"], category: "security" },
  { id: "sso", name: "SSO", aliases: ["Single Sign-On"], category: "security" },
  { id: "encryption", name: "Encryption", aliases: ["cryptography", "criptografia", "cifrado"], category: "security" },
  { id: "firewalls", name: "Firewalls", aliases: ["firewall"], category: "security" },
  { id: "zero-trust", name: "Zero Trust", aliases: [], category: "security" },
  { id: "soc-2", name: "SOC 2", aliases: ["SOC2", "SOC 2 Type II"], category: "security" },
  { id: "iso-27001", name: "ISO 27001", aliases: ["ISO/IEC 27001", "ISO27001"], category: "security" },
  { id: "nist", name: "NIST Cybersecurity Framework", aliases: ["NIST", "NIST CSF"], category: "security" },
  { id: "pci-dss", name: "PCI DSS", aliases: ["PCI-DSS"], category: "security" },
  { id: "gdpr", name: "GDPR", aliases: ["General Data Protection Regulation", "RGPD"], category: "security" },
  { id: "lgpd", name: "LGPD", aliases: ["Lei Geral de Proteção de Dados"], category: "security" },
  { id: "hipaa", name: "HIPAA", aliases: [], category: "security" },

  // ── Data engineering and analytics ───────────────────────────────────────
  { id: "data-engineering", name: "Data engineering", aliases: ["engenharia de dados", "ingeniería de datos"], category: "data" },
  { id: "data-science", name: "Data science", aliases: ["ciência de dados", "ciencia de datos"], category: "data" },
  {
    id: "data-analysis",
    name: "Data analysis",
    aliases: ["data analytics", "análise de dados", "análisis de datos"],
    category: "data",
  },
  {
    id: "data-visualization",
    name: "Data visualization",
    aliases: ["data visualisation", "dataviz", "visualização de dados", "visualización de datos"],
    category: "data",
  },
  {
    id: "business-intelligence",
    name: "Business intelligence",
    aliases: ["BI", "inteligência de negócios"],
    category: "data",
  },
  {
    id: "etl",
    name: "ETL",
    aliases: ["ELT", "ETL/ELT", "extract, transform, load"],
    category: "data",
  },
  {
    id: "data-pipelines",
    name: "Data pipelines",
    aliases: ["data pipeline", "pipelines de dados", "pipelines de datos"],
    category: "data",
  },
  {
    id: "data-warehousing",
    name: "Data warehousing",
    aliases: ["data warehouse", "data warehouses", "DWH", "almacén de datos", "bodega de datos"],
    category: "data",
  },
  { id: "data-lake", name: "Data lake", aliases: ["data lakes", "lago de dados", "lago de datos"], category: "data" },
  {
    id: "data-modeling",
    name: "Data modeling",
    aliases: ["data modelling", "dimensional modeling", "modelagem de dados", "modelado de datos", "modelamiento de datos"],
    category: "data",
  },
  {
    id: "data-governance",
    name: "Data governance",
    aliases: ["governança de dados", "gobernanza de datos", "gobierno de datos"],
    category: "data",
  },
  { id: "data-quality", name: "Data quality", aliases: ["qualidade de dados", "calidad de datos"], category: "data" },
  { id: "data-mining", name: "Data mining", aliases: ["mineração de dados", "minería de datos"], category: "data" },
  { id: "big-data", name: "Big data", aliases: [], category: "data" },
  {
    id: "statistics",
    name: "Statistics",
    aliases: ["statistical analysis", "estatística", "análise estatística", "estadística", "análisis estadístico"],
    category: "data",
  },
  {
    id: "apache-spark",
    name: "Apache Spark",
    aliases: ["Spark", "Spark SQL"],
    category: "data",
    context: [
      "apache", "sql", "pyspark", "databricks", "hadoop", "scala", "etl", "hive", "emr", "dataframes",
    ],
  },
  { id: "pyspark", name: "PySpark", aliases: [], category: "data", implies: ["apache-spark", "python"] },
  { id: "hadoop", name: "Apache Hadoop", aliases: ["Hadoop", "HDFS"], category: "data" },
  {
    id: "hive",
    name: "Apache Hive",
    aliases: ["Hive", "HiveQL"],
    category: "data",
    context: ["apache", "hiveql", "hadoop", "spark", "sql", "hql", "presto", "trino", "impala", "metastore"],
  },
  { id: "flink", name: "Apache Flink", aliases: ["Flink"], category: "data" },
  { id: "trino", name: "Trino", aliases: ["Presto", "PrestoDB"], category: "data" },
  {
    id: "airflow",
    name: "Apache Airflow",
    aliases: ["Airflow"],
    category: "data",
    // Also HVAC airflow.
    context: ["apache", "dag", "dags", "etl", "elt", "pipelines", "orchestration", "orquestração", "orquestación", "python", "mwaa", "composer", "workflows"],
  },
  {
    id: "dbt",
    name: "dbt",
    aliases: [],
    category: "data",
    // DBT is also dialectical behavior therapy.
    context: [
      "sql", "analytics", "snowflake", "bigquery", "redshift", "databricks", "warehouse",
      "etl", "elt", "pipelines", "jinja", "transformations", "transformações", "transformaciones",
    ],
  },
  { id: "snowflake", name: "Snowflake", aliases: [], category: "data" },
  { id: "databricks", name: "Databricks", aliases: [], category: "data" },
  { id: "fivetran", name: "Fivetran", aliases: [], category: "data" },
  { id: "talend", name: "Talend", aliases: [], category: "data" },
  {
    id: "informatica",
    name: "Informatica PowerCenter",
    aliases: ["PowerCenter", "Informatica"],
    category: "data",
    // "informática" is the Portuguese and Spanish word for IT.
    context: ["powercenter", "iics", "idmc", "etl", "mdm"],
  },
  { id: "ssis", name: "SSIS", aliases: ["SQL Server Integration Services"], category: "data" },
  { id: "power-bi", name: "Power BI", aliases: ["PowerBI", "Microsoft Power BI"], category: "data" },
  { id: "dax", name: "DAX", aliases: [], category: "data", implies: ["power-bi"] },
  { id: "power-query", name: "Power Query", aliases: [], category: "data" },
  { id: "tableau", name: "Tableau", aliases: [], category: "data" },
  { id: "looker", name: "Looker", aliases: [], category: "data" },
  { id: "looker-studio", name: "Looker Studio", aliases: ["Google Data Studio", "Data Studio"], category: "data" },
  { id: "qlik", name: "Qlik", aliases: ["Qlik Sense", "QlikView"], category: "data" },
  { id: "metabase", name: "Metabase", aliases: [], category: "data" },
  {
    id: "sas",
    name: "SAS",
    aliases: ["SAS Enterprise Guide"],
    category: "data",
    // Colombian company names end in "S.A.S.".
    context: ["statistics", "statistical", "estatística", "estadística", "analytics", "spss", "stata", "python", "sql", "enterprise", "modeling", "modelagem", "modelado", "programming"],
  },
  { id: "spss", name: "SPSS", aliases: ["IBM SPSS"], category: "data" },
  { id: "stata", name: "Stata", aliases: [], category: "data" },
  { id: "alteryx", name: "Alteryx", aliases: [], category: "data" },
  { id: "jupyter", name: "Jupyter", aliases: ["Jupyter Notebook", "JupyterLab"], category: "data" },
  { id: "pandas", name: "pandas", aliases: [], category: "library", implies: ["python"] },
  { id: "numpy", name: "NumPy", aliases: [], category: "library", implies: ["python"] },
  { id: "scipy", name: "SciPy", aliases: [], category: "library", implies: ["python"] },
  { id: "matplotlib", name: "Matplotlib", aliases: [], category: "library", implies: ["python"] },

  // ── Machine learning and AI ──────────────────────────────────────────────
  {
    id: "machine-learning",
    name: "Machine learning",
    aliases: ["ML", "aprendizado de máquina", "aprendizagem de máquina", "aprendizaje automático", "aprendizaje de máquinas"],
    category: "ml",
    // "ml" is also millilitres in healthcare resumes.
    context: [
      "machine", "learning", "aprendizado", "aprendizagem", "aprendizaje", "models", "model", "modelos", "ai", "ia", "mlops",
      "deep", "nlp", "llm", "llms", "pytorch", "tensorflow", "scikit-learn", "sklearn", "python",
      "algorithms", "algoritmos", "engineer", "engenheiro", "engenheira", "ingeniero", "ingeniera", "pipelines", "inference",
    ],
  },
  {
    id: "deep-learning",
    name: "Deep learning",
    aliases: ["aprendizado profundo", "aprendizaje profundo"],
    category: "ml",
  },
  { id: "neural-networks", name: "Neural networks", aliases: ["redes neurais", "redes neuronales"], category: "ml" },
  {
    id: "artificial-intelligence",
    name: "Artificial intelligence",
    aliases: ["AI", "IA", "inteligência artificial"],
    category: "ml",
  },
  { id: "generative-ai", name: "Generative AI", aliases: ["GenAI", "Gen AI", "IA generativa"], category: "ml" },
  {
    id: "llms",
    name: "Large language models",
    aliases: ["LLM", "LLMs", "large language model", "grandes modelos de linguagem", "grandes modelos de lenguaje"],
    category: "ml",
  },
  {
    id: "rag",
    name: "Retrieval-augmented generation",
    aliases: ["RAG", "retrieval augmented generation", "geração aumentada por recuperação", "generación aumentada por recuperación"],
    category: "ml",
    // RAG is also red-amber-green project status.
    context: [
      "retrieval", "retrieval-augmented", "recuperação", "recuperación", "llm", "llms", "embeddings", "vector", "vetorial", "vectorial", "langchain",
      "llamaindex", "genai", "generative", "generativa", "chatbot", "chatbots", "openai", "semantic", "semântica", "semántica",
    ],
  },
  {
    id: "prompt-engineering",
    name: "Prompt engineering",
    aliases: ["engenharia de prompt", "engenharia de prompts", "ingeniería de prompts"],
    category: "ml",
  },
  { id: "ai-agents", name: "AI agents", aliases: ["agentic AI", "LLM agents", "agentes de IA"], category: "ml" },
  {
    id: "nlp",
    name: "Natural language processing",
    aliases: ["NLP", "PLN", "processamento de linguagem natural", "procesamiento de lenguaje natural"],
    category: "ml",
  },
  {
    // "CV" is left out: it means curriculum vitae.
    id: "computer-vision",
    name: "Computer vision",
    aliases: ["visão computacional", "visión por computadora", "visión por computador", "visión artificial"],
    category: "ml",
  },
  { id: "mlops", name: "MLOps", aliases: [], category: "ml" },
  {
    id: "predictive-modeling",
    name: "Predictive modeling",
    aliases: [
      "predictive analytics", "predictive modelling", "modelagem preditiva", "modelos preditivos", "análise preditiva",
      "modelado predictivo", "modelos predictivos", "análisis predictivo",
    ],
    category: "ml",
  },
  {
    id: "time-series",
    name: "Time series analysis",
    aliases: ["time series", "séries temporais", "series temporales"],
    category: "ml",
  },
  { id: "feature-engineering", name: "Feature engineering", aliases: ["engenharia de features"], category: "ml" },
  {
    id: "recommender-systems",
    name: "Recommender systems",
    aliases: ["recommendation systems", "sistemas de recomendação", "sistemas de recomendación"],
    category: "ml",
  },
  {
    id: "reinforcement-learning",
    name: "Reinforcement learning",
    aliases: ["aprendizado por reforço", "aprendizaje por refuerzo"],
    category: "ml",
  },
  { id: "scikit-learn", name: "scikit-learn", aliases: ["sklearn", "scikit learn"], category: "ml", implies: ["python"] },
  { id: "pytorch", name: "PyTorch", aliases: [], category: "ml" },
  { id: "tensorflow", name: "TensorFlow", aliases: [], category: "ml" },
  { id: "keras", name: "Keras", aliases: [], category: "ml" },
  { id: "hugging-face", name: "Hugging Face", aliases: ["HuggingFace"], category: "ml" },
  { id: "langchain", name: "LangChain", aliases: [], category: "ml" },
  { id: "llamaindex", name: "LlamaIndex", aliases: [], category: "ml" },
  { id: "openai-api", name: "OpenAI API", aliases: ["OpenAI"], category: "ml" },
  { id: "xgboost", name: "XGBoost", aliases: [], category: "ml" },
  { id: "lightgbm", name: "LightGBM", aliases: [], category: "ml" },
  { id: "opencv", name: "OpenCV", aliases: [], category: "ml" },
  { id: "spacy", name: "spaCy", aliases: [], category: "ml" },
  { id: "nltk", name: "NLTK", aliases: [], category: "ml" },

  // ── Design ───────────────────────────────────────────────────────────────
  { id: "figma", name: "Figma", aliases: [], category: "design" },
  {
    id: "sketch",
    name: "Sketch",
    aliases: [],
    category: "design",
    context: ["invision", "zeplin", "axure", "balsamiq", ...DESIGN_TOOLS],
  },
  { id: "adobe-xd", name: "Adobe XD", aliases: ["XD"], category: "design" },
  { id: "photoshop", name: "Adobe Photoshop", aliases: ["Photoshop"], category: "design" },
  {
    id: "illustrator",
    name: "Adobe Illustrator",
    aliases: ["Illustrator"],
    category: "design",
    // Also the job title.
    context: [...DESIGN_TOOLS, "after", "effects", "creative", "cloud"],
  },
  { id: "indesign", name: "Adobe InDesign", aliases: ["InDesign"], category: "design" },
  { id: "after-effects", name: "Adobe After Effects", aliases: ["After Effects"], category: "design" },
  { id: "premiere-pro", name: "Adobe Premiere Pro", aliases: ["Premiere Pro"], category: "design" },
  {
    id: "adobe-creative-cloud",
    name: "Adobe Creative Cloud",
    aliases: ["Adobe Creative Suite", "Creative Cloud", "Adobe CC", "pacote Adobe", "paquete Adobe"],
    category: "design",
  },
  { id: "canva", name: "Canva", aliases: [], category: "design" },
  { id: "coreldraw", name: "CorelDRAW", aliases: ["Corel"], category: "design" },
  {
    id: "blender",
    name: "Blender",
    aliases: [],
    category: "design",
    context: ["3d", "modeling", "modelling", "modelagem", "modelado", "rendering", "renderização", "animation", "animação", "animación", "maya", "unity", "unreal"],
  },
  {
    id: "ui-design",
    name: "UI design",
    aliases: ["UI", "user interface design", "interface design", "design de interface", "design de interfaces", "diseño de interfaces"],
    category: "design",
  },
  {
    id: "ux-design",
    name: "UX design",
    aliases: [
      "UX", "user experience", "user experience design", "experiência do usuário", "design de experiência",
      "experiencia de usuario", "experiencia del usuario", "diseño de experiencia de usuario",
    ],
    category: "design",
  },
  {
    id: "ux-research",
    name: "UX research",
    aliases: ["user research", "pesquisa com usuários", "pesquisa de usuário", "investigación de usuarios", "investigación UX"],
    category: "design",
  },
  {
    id: "usability-testing",
    name: "Usability testing",
    aliases: ["usability tests", "testes de usabilidade", "pruebas de usabilidad"],
    category: "design",
  },
  {
    id: "design-systems",
    name: "Design systems",
    aliases: ["design system", "sistema de design", "sistemas de design", "sistema de diseño", "sistemas de diseño"],
    category: "design",
  },
  {
    id: "accessibility",
    name: "Accessibility",
    aliases: ["a11y", "web accessibility", "acessibilidade", "accesibilidad"],
    category: "design",
  },
  { id: "wcag", name: "WCAG", aliases: ["Web Content Accessibility Guidelines"], category: "design", implies: ["accessibility"] },
  { id: "wireframing", name: "Wireframing", aliases: ["wireframes", "wireframe"], category: "design" },
  {
    id: "prototyping",
    name: "Prototyping",
    aliases: ["prototypes", "prototipagem", "protótipos", "prototipado"],
    category: "design",
  },
  {
    id: "interaction-design",
    name: "Interaction design",
    aliases: ["IxD", "design de interação", "diseño de interacción"],
    category: "design",
  },
  { id: "graphic-design", name: "Graphic design", aliases: ["design gráfico", "diseño gráfico"], category: "design" },
  { id: "visual-design", name: "Visual design", aliases: ["design visual", "diseño visual"], category: "design" },
  { id: "product-design", name: "Product design", aliases: ["design de produto", "diseño de producto"], category: "design" },
  { id: "motion-design", name: "Motion design", aliases: ["motion graphics"], category: "design" },
  { id: "design-thinking", name: "Design thinking", aliases: [], category: "design" },
  {
    id: "information-architecture",
    name: "Information architecture",
    aliases: ["arquitetura da informação", "arquitectura de la información"],
    category: "design",
  },
  {
    id: "responsive-design",
    name: "Responsive design",
    aliases: ["responsive web design", "design responsivo", "diseño responsivo", "diseño responsive"],
    category: "design",
  },
  { id: "video-editing", name: "Video editing", aliases: ["edição de vídeo", "edición de video"], category: "design" },
  { id: "autocad", name: "AutoCAD", aliases: [], category: "design" },
  { id: "revit", name: "Revit", aliases: ["Autodesk Revit"], category: "design" },
  { id: "solidworks", name: "SolidWorks", aliases: [], category: "design" },
  { id: "sketchup", name: "SketchUp", aliases: [], category: "design" },
  {
    id: "unity",
    name: "Unity",
    aliases: ["Unity3D"],
    category: "tool",
    context: ["unity3d", "game", "games", "jogos", "juegos", "videojuegos", "c#", "3d", "2d", "engine", "vr", "ar", "gamedev", "developer", "desenvolvedor", "desarrollador"],
  },
  { id: "unreal-engine", name: "Unreal Engine", aliases: ["UE5", "UE4"], category: "tool" },

  // ── Product ──────────────────────────────────────────────────────────────
  {
    id: "product-management",
    name: "Product management",
    aliases: ["gestão de produto", "gestão de produtos", "gerenciamento de produtos", "gestión de producto", "gestión de productos"],
    category: "product",
  },
  {
    id: "product-strategy",
    name: "Product strategy",
    aliases: ["estratégia de produto", "estrategia de producto"],
    category: "product",
  },
  {
    id: "product-discovery",
    name: "Product discovery",
    aliases: ["discovery", "descoberta de produto", "descubrimiento de producto"],
    category: "product",
    // eDiscovery in legal job ads.
    context: [
      "product", "produto", "producto", "descoberta", "descubrimiento", "delivery", "users", "usuários", "usuarios",
      "customers", "hypotheses", "hipóteses", "hipótesis", "experiments", "experimentos", "interviews", "entrevistas",
      "ux", "squad", "squads", "roadmap", "dual-track", "continuous",
    ],
  },
  {
    id: "roadmapping",
    name: "Product roadmapping",
    aliases: ["roadmap", "roadmaps", "roadmapping", "product roadmap", "roadmap de produto", "hoja de ruta del producto"],
    category: "product",
  },
  {
    id: "ab-testing",
    name: "A/B testing",
    aliases: ["A/B tests", "AB testing", "split testing", "testes A/B", "pruebas A/B"],
    category: "product",
  },
  {
    id: "okrs",
    name: "OKRs",
    aliases: ["OKR", "Objectives and Key Results", "objetivos e resultados-chave", "objetivos y resultados clave"],
    category: "product",
  },
  {
    id: "user-stories",
    name: "User stories",
    aliases: ["user story", "histórias de usuário"],
    category: "product",
  },
  {
    id: "backlog-management",
    name: "Backlog management",
    aliases: ["backlog refinement", "backlog grooming", "product backlog", "gestão de backlog", "refinamento de backlog", "gestión del backlog"],
    category: "product",
  },
  { id: "prioritization", name: "Prioritization", aliases: ["prioritisation", "priorização", "priorización"], category: "product" },
  {
    id: "mvp",
    name: "MVP",
    aliases: ["minimum viable product", "produto mínimo viável", "producto mínimo viable"],
    category: "product",
  },
  {
    // Bare "GTM" is left out: it also means Google Tag Manager.
    id: "go-to-market",
    name: "Go-to-market",
    aliases: ["go to market", "go-to-market strategy"],
    category: "product",
  },
  {
    id: "product-launch",
    name: "Product launch",
    aliases: ["product launches", "lançamento de produtos", "lanzamiento de productos"],
    category: "product",
  },
  {
    id: "requirements-gathering",
    name: "Requirements gathering",
    aliases: [
      "requirements analysis", "requirements elicitation", "levantamento de requisitos", "análise de requisitos",
      "levantamiento de requerimientos", "levantamiento de requisitos", "análisis de requisitos",
    ],
    category: "product",
  },
  {
    id: "customer-journey",
    name: "Customer journey mapping",
    aliases: ["customer journey", "jornada do cliente", "jornada del cliente"],
    category: "product",
  },
  { id: "product-analytics", name: "Product analytics", aliases: ["análise de produto", "analítica de producto"], category: "product" },
  {
    id: "amplitude",
    name: "Amplitude",
    aliases: [],
    category: "product",
    // Physics and signal processing.
    context: ["analytics", "product", "mixpanel", "events", "eventos", "funnels", "funis", "embudos", "cohorts", "coortes", "cohortes", "segment", "tracking"],
  },
  { id: "mixpanel", name: "Mixpanel", aliases: [], category: "product" },
  { id: "jira", name: "Jira", aliases: ["Atlassian Jira"], category: "product" },
  { id: "confluence", name: "Confluence", aliases: [], category: "tool" },

  // ── Methodologies ────────────────────────────────────────────────────────
  {
    id: "agile",
    name: "Agile",
    aliases: [
      "agile methodologies", "agile methodology", "metodologias ágeis", "metodologia ágil", "métodos ágeis",
      "metodologías ágiles", "métodos ágiles",
    ],
    category: "methodology",
  },
  { id: "scrum", name: "Scrum", aliases: [], category: "methodology", implies: ["agile"] },
  { id: "kanban", name: "Kanban", aliases: [], category: "methodology" },
  {
    id: "safe",
    name: "SAFe",
    aliases: ["Scaled Agile Framework"],
    category: "methodology",
    // "safe" is an everyday word: consider matching this one case-sensitively.
    context: ["scaled", "agile", "pi", "rte", "scrum", "kanban"],
    implies: ["agile"],
  },
  {
    id: "lean",
    name: "Lean",
    aliases: ["Lean Manufacturing", "manufatura enxuta", "produção enxuta", "manufactura esbelta"],
    category: "methodology",
    // "a lean team".
    context: [
      "manufacturing", "manufatura", "manufactura", "enxuta", "esbelta", "sigma", "kaizen", "methodology", "methodologies",
      "metodologia", "metodologias", "metodología", "metodologías", "production", "produção", "producción", "waste",
      "desperdício", "desperdícios", "desperdicios", "improvement", "melhoria", "mejora", "5s", "toyota", "belt", "principles",
      "princípios", "principios", "practices", "práticas", "prácticas",
    ],
  },
  { id: "lean-startup", name: "Lean Startup", aliases: [], category: "methodology" },
  { id: "six-sigma", name: "Six Sigma", aliases: ["Seis Sigma", "6 Sigma"], category: "methodology" },
  { id: "kaizen", name: "Kaizen", aliases: [], category: "methodology" },
  { id: "five-s", name: "5S", aliases: [], category: "methodology" },
  { id: "pdca", name: "PDCA", aliases: ["Plan-Do-Check-Act"], category: "methodology" },
  {
    id: "continuous-improvement",
    name: "Continuous improvement",
    aliases: ["melhoria contínua", "mejora continua"],
    category: "methodology",
  },
  {
    id: "waterfall",
    name: "Waterfall",
    aliases: ["modelo cascata", "modelo en cascada"],
    category: "methodology",
  },
  { id: "pmbok", name: "PMBOK", aliases: [], category: "methodology" },
  { id: "bpmn", name: "BPMN", aliases: ["Business Process Model and Notation"], category: "methodology" },

  // ── Office and work tools ────────────────────────────────────────────────
  {
    id: "microsoft-office",
    name: "Microsoft Office",
    aliases: ["MS Office", "Office 365", "Microsoft 365", "pacote Office", "paquete Office"],
    category: "tool",
  },
  /*
   * Excel has no context on purpose: as a noun it is unambiguous, and resumes rarely use the verb.
   * Token boundaries already keep "excellent" and "excelled" out. Job ads do use the verb ("to excel in this role"):
   * skip a match followed by "at", "in" or "as" or preceded by "to".
   */
  { id: "excel", name: "Excel", aliases: ["Microsoft Excel", "MS Excel"], category: "tool" },
  { id: "pivot-tables", name: "Pivot tables", aliases: ["pivot table", "tabelas dinâmicas", "tablas dinámicas"], category: "tool", implies: ["excel"] },
  { id: "vlookup", name: "VLOOKUP", aliases: ["PROCV", "BUSCARV"], category: "tool", implies: ["excel"] },
  { id: "google-sheets", name: "Google Sheets", aliases: ["Planilhas Google", "Google Planilhas", "Hojas de cálculo de Google"], category: "tool" },
  // Bare "Word" is left out.
  { id: "microsoft-word", name: "Microsoft Word", aliases: ["MS Word"], category: "tool" },
  { id: "powerpoint", name: "PowerPoint", aliases: ["Microsoft PowerPoint", "MS PowerPoint"], category: "tool" },
  {
    id: "outlook",
    name: "Outlook",
    aliases: ["Microsoft Outlook", "MS Outlook"],
    category: "tool",
    // "business outlook".
    context: ["microsoft", "ms", "office", "excel", "word", "powerpoint", "teams", "email", "e-mail", "calendar", "agenda"],
  },
  { id: "microsoft-teams", name: "Microsoft Teams", aliases: ["MS Teams"], category: "tool" },
  { id: "sharepoint", name: "SharePoint", aliases: [], category: "tool" },
  { id: "google-workspace", name: "Google Workspace", aliases: ["G Suite", "GSuite"], category: "tool" },
  { id: "slack", name: "Slack", aliases: [], category: "tool" },
  { id: "trello", name: "Trello", aliases: [], category: "tool" },
  {
    id: "asana",
    name: "Asana",
    aliases: [],
    category: "tool",
    // A yoga pose.
    context: ["projects", "projetos", "proyectos", "management", "gestão", "gestión", ...WORK_TOOLS],
  },
  {
    id: "notion",
    name: "Notion",
    aliases: [],
    category: "tool",
    context: ["wiki", "docs", "documentation", "documentação", "documentación", ...WORK_TOOLS],
  },
  {
    id: "miro",
    name: "Miro",
    aliases: [],
    category: "tool",
    context: ["whiteboard", "workshops", "brainstorming", "retrospectives", "retrospectivas", "figma", "mural", ...WORK_TOOLS],
  },
  { id: "monday", name: "monday.com", aliases: [], category: "tool" },
  { id: "clickup", name: "ClickUp", aliases: [], category: "tool" },
  {
    id: "latex",
    name: "LaTeX",
    aliases: [],
    category: "tool",
    // Latex gloves in healthcare resumes.
    context: ["overleaf", "tex", "bibtex", "beamer", "papers", "artigos", "artículos", "typesetting", "thesis", "tese", "tesis", "academic", "acadêmico", "académico", "scientific", "científico"],
  },
  { id: "zapier", name: "Zapier", aliases: [], category: "tool" },
  // Bare "Make" is left out: it is the commonest verb there is.
  { id: "make-com", name: "Make.com", aliases: ["Integromat"], category: "tool" },
  { id: "gnu-make", name: "GNU Make", aliases: ["Makefile", "Makefiles"], category: "tool" },
  { id: "n8n", name: "n8n", aliases: [], category: "tool" },
  {
    id: "rpa",
    name: "RPA",
    aliases: ["Robotic Process Automation", "automação robótica de processos", "automatización robótica de procesos"],
    category: "tool",
  },
  { id: "uipath", name: "UiPath", aliases: [], category: "tool", implies: ["rpa"] },
  { id: "power-automate", name: "Power Automate", aliases: ["Microsoft Flow"], category: "tool" },
  { id: "power-apps", name: "Power Apps", aliases: ["PowerApps"], category: "tool" },
  {
    id: "hashicorp-vault",
    name: "HashiCorp Vault",
    aliases: ["Vault"],
    category: "security",
    context: ["hashicorp", "secrets", "terraform", "consul", "kubernetes", "devops", "pki"],
  },

  // ── Business systems ─────────────────────────────────────────────────────
  { id: "erp", name: "ERP", aliases: ["Enterprise Resource Planning", "ERP systems"], category: "business" },
  { id: "sap", name: "SAP", aliases: ["SAP ERP", "SAP ECC", "S/4HANA", "SAP S/4HANA"], category: "tool", implies: ["erp"] },
  { id: "totvs", name: "TOTVS", aliases: ["Protheus", "TOTVS Protheus"], category: "tool", implies: ["erp"] },
  { id: "oracle-ebs", name: "Oracle E-Business Suite", aliases: ["Oracle EBS", "Oracle ERP"], category: "tool", implies: ["erp"] },
  { id: "netsuite", name: "NetSuite", aliases: ["Oracle NetSuite"], category: "tool", implies: ["erp"] },
  { id: "dynamics-365", name: "Microsoft Dynamics 365", aliases: ["Dynamics 365", "Microsoft Dynamics"], category: "tool" },
  { id: "quickbooks", name: "QuickBooks", aliases: [], category: "tool" },
  { id: "xero", name: "Xero", aliases: [], category: "tool" },
  { id: "bloomberg-terminal", name: "Bloomberg Terminal", aliases: [], category: "tool" },
  {
    id: "crm",
    name: "CRM",
    aliases: [
      "Customer Relationship Management", "CRM systems", "gestão de relacionamento com o cliente",
      "gestión de relaciones con clientes",
    ],
    category: "business",
  },
  { id: "salesforce", name: "Salesforce", aliases: ["SFDC", "Salesforce CRM"], category: "tool", implies: ["crm"] },
  { id: "hubspot", name: "HubSpot", aliases: ["HubSpot CRM"], category: "tool", implies: ["crm"] },
  { id: "gainsight", name: "Gainsight", aliases: [], category: "tool" },
  { id: "pipedrive", name: "Pipedrive", aliases: [], category: "tool", implies: ["crm"] },
  { id: "zoho-crm", name: "Zoho CRM", aliases: ["Zoho"], category: "tool", implies: ["crm"] },
  { id: "rd-station", name: "RD Station", aliases: [], category: "tool" },
  { id: "sales-navigator", name: "LinkedIn Sales Navigator", aliases: ["Sales Navigator"], category: "tool" },
  { id: "zendesk", name: "Zendesk", aliases: [], category: "tool" },
  { id: "freshdesk", name: "Freshdesk", aliases: [], category: "tool" },
  {
    id: "intercom",
    name: "Intercom",
    aliases: [],
    category: "tool",
    context: ["support", "suporte", "soporte", "chat", "customer", "customers", "clientes", "zendesk", "freshdesk", "helpdesk", "tickets"],
  },
  { id: "servicenow", name: "ServiceNow", aliases: [], category: "tool" },
  { id: "mailchimp", name: "Mailchimp", aliases: [], category: "tool" },
  { id: "semrush", name: "Semrush", aliases: [], category: "tool" },
  { id: "ahrefs", name: "Ahrefs", aliases: [], category: "tool" },
  { id: "google-tag-manager", name: "Google Tag Manager", aliases: [], category: "tool" },
  { id: "wordpress", name: "WordPress", aliases: [], category: "tool" },
  { id: "shopify", name: "Shopify", aliases: [], category: "tool" },
  { id: "vtex", name: "VTEX", aliases: [], category: "tool" },
  { id: "magento", name: "Magento", aliases: ["Adobe Commerce"], category: "tool" },
  {
    id: "workday",
    name: "Workday",
    aliases: [],
    category: "tool",
    // "an eight-hour workday".
    context: ["hcm", "hris", "financials", "implementation", "implementação", "implementación", "integrations", "integrações", "integraciones", "successfactors", "peoplesoft", "certified", "consultant", "consultor", "consultora"],
  },
  { id: "successfactors", name: "SAP SuccessFactors", aliases: ["SuccessFactors"], category: "tool" },
  { id: "hris", name: "HRIS", aliases: ["HRMS", "HR information systems", "sistemas de RH"], category: "tool" },
  {
    id: "applicant-tracking-systems",
    name: "Applicant tracking systems",
    aliases: ["ATS", "applicant tracking system"],
    category: "tool",
  },
  { id: "linkedin-recruiter", name: "LinkedIn Recruiter", aliases: [], category: "tool" },

  // ── Sales ────────────────────────────────────────────────────────────────
  { id: "sales", name: "Sales", aliases: ["selling", "vendas", "ventas"], category: "business" },
  {
    id: "b2b-sales",
    name: "B2B sales",
    aliases: ["B2B", "business-to-business", "vendas B2B", "ventas B2B"],
    category: "business",
    implies: ["sales"],
  },
  { id: "inside-sales", name: "Inside sales", aliases: ["vendas internas", "ventas internas"], category: "business", implies: ["sales"] },
  {
    id: "consultative-selling",
    name: "Consultative selling",
    aliases: ["consultative sales", "solution selling", "venda consultiva", "vendas consultivas", "venta consultiva"],
    category: "business",
  },
  { id: "spin-selling", name: "SPIN Selling", aliases: [], category: "business" },
  {
    id: "prospecting",
    name: "Prospecting",
    aliases: ["prospecção", "prospecção de clientes", "prospección", "prospección de clientes", "outbound prospecting"],
    category: "business",
  },
  { id: "cold-calling", name: "Cold calling", aliases: ["cold calls", "llamadas en frío"], category: "business" },
  {
    id: "lead-generation",
    name: "Lead generation",
    aliases: ["lead gen", "geração de leads", "generación de leads", "generación de prospectos"],
    category: "business",
  },
  {
    id: "account-management",
    name: "Account management",
    aliases: [
      "gestão de contas", "gestión de cuentas", "carteira de clientes", "gestão de carteira",
      "cartera de clientes", "gestión de cartera", "client accounts", "small-business accounts",
    ],
    category: "business",
  },
  {
    id: "key-account-management",
    name: "Key account management",
    aliases: ["KAM", "key accounts", "grandes contas", "cuentas clave"],
    category: "business",
    implies: ["account-management"],
  },
  {
    id: "sales-pipeline",
    name: "Sales pipeline management",
    aliases: ["sales pipeline", "sales funnel", "funil de vendas", "gestão de pipeline", "embudo de ventas", "gestión del pipeline"],
    category: "business",
  },
  {
    id: "sales-forecasting",
    name: "Sales forecasting",
    aliases: ["previsão de vendas", "pronóstico de ventas"],
    category: "business",
  },
  { id: "upselling", name: "Upselling", aliases: ["upsell", "upsells", "up-selling", "up-sell"], category: "business" },
  { id: "cross-selling", name: "Cross-selling", aliases: ["cross-sell", "venda cruzada", "venta cruzada"], category: "business" },
  {
    id: "renewals",
    name: "Renewals",
    aliases: [
      "renewal", "contract renewals", "account renewals", "contract renewal",
      "renovações", "renovação de contratos", "renovaciones", "renovación de contratos",
    ],
    category: "business",
  },
  {
    id: "customer-retention",
    name: "Customer retention",
    aliases: [
      "client retention", "account retention", "churn", "churn analysis", "churn reduction",
      "retenção de clientes", "redução de churn", "análise de churn",
      "retención de clientes", "reducción de churn", "análisis de churn",
    ],
    category: "business",
  },
  {
    id: "customer-onboarding",
    name: "Customer onboarding",
    aliases: [
      "client onboarding", "onboarding new customers", "onboarding de clientes",
      "implantação de clientes", "incorporación de clientes",
    ],
    category: "business",
    implies: ["onboarding"],
  },
  {
    id: "qbrs",
    name: "Quarterly business reviews",
    aliases: [
      "QBR", "QBRs", "quarterly business review", "executive business reviews",
      "revisões trimestrais de negócios", "revisiones trimestrales de negocio",
    ],
    category: "business",
  },
  {
    id: "business-development",
    name: "Business development",
    aliases: ["BizDev", "biz dev", "desenvolvimento de negócios", "desarrollo de negocios"],
    category: "business",
  },

  // ── Customer support ─────────────────────────────────────────────────────
  {
    id: "customer-service",
    name: "Customer service",
    aliases: [
      "atendimento ao cliente", "atendimento ao público", "atención al cliente", "servicio al cliente", "atención al público",
    ],
    category: "business",
  },
  {
    id: "customer-support",
    name: "Customer support",
    aliases: ["suporte ao cliente", "soporte al cliente"],
    category: "business",
  },
  {
    id: "technical-support",
    name: "Technical support",
    aliases: ["help desk", "helpdesk", "service desk", "IT support", "suporte técnico", "suporte de TI", "soporte técnico"],
    category: "business",
  },
  {
    id: "customer-success",
    name: "Customer success",
    aliases: ["sucesso do cliente", "éxito del cliente"],
    category: "business",
  },
  {
    id: "customer-experience",
    name: "Customer experience",
    aliases: ["CX", "experiência do cliente", "experiencia del cliente"],
    category: "business",
  },
  {
    id: "sla",
    name: "SLA",
    aliases: ["SLAs", "service level agreement", "service level agreements", "acordo de nível de serviço", "acuerdo de nivel de servicio"],
    category: "business",
  },
  { id: "nps", name: "NPS", aliases: ["Net Promoter Score"], category: "business" },
  { id: "csat", name: "CSAT", aliases: ["customer satisfaction score"], category: "business" },
  { id: "call-center", name: "Call center", aliases: ["contact center", "call centre", "central de atendimento"], category: "business" },

  // ── Marketing ────────────────────────────────────────────────────────────
  {
    id: "digital-marketing",
    name: "Digital marketing",
    aliases: ["marketing digital"],
    category: "business",
  },
  {
    id: "seo",
    name: "SEO",
    aliases: [
      "search engine optimization", "search engine optimisation", "otimização para mecanismos de busca",
      "optimización para motores de búsqueda", "posicionamiento web", "posicionamiento en buscadores",
    ],
    category: "business",
  },
  {
    id: "sem",
    name: "SEM",
    aliases: ["search engine marketing", "marketing de busca", "marketing en buscadores"],
    category: "business",
    // "sem" means "without" in Portuguese: consider matching this one case-sensitively.
    context: ["seo", "ppc", "adwords", "cpc", "paid", "search", "busca", "buscadores"],
  },
  { id: "ppc", name: "PPC", aliases: ["pay-per-click", "pay per click"], category: "business" },
  { id: "google-ads", name: "Google Ads", aliases: ["AdWords", "Google AdWords"], category: "business" },
  { id: "meta-ads", name: "Meta Ads", aliases: ["Facebook Ads", "Instagram Ads", "Meta Ads Manager", "Facebook Ads Manager"], category: "business" },
  { id: "linkedin-ads", name: "LinkedIn Ads", aliases: [], category: "business" },
  {
    id: "paid-media",
    name: "Paid media",
    aliases: ["paid social", "mídia paga", "tráfego pago", "medios pagados", "tráfico pago"],
    category: "business",
  },
  {
    id: "performance-marketing",
    name: "Performance marketing",
    aliases: ["marketing de performance", "marketing de resultados", "marketing de rendimiento"],
    category: "business",
  },
  {
    id: "content-marketing",
    name: "Content marketing",
    aliases: ["marketing de conteúdo", "marketing de contenidos"],
    category: "business",
  },
  {
    id: "email-marketing",
    name: "Email marketing",
    aliases: ["e-mail marketing", "email campaigns", "marketing por correo electrónico"],
    category: "business",
  },
  {
    id: "social-media",
    name: "Social media marketing",
    aliases: ["social media", "SMM", "redes sociais", "mídias sociais", "gestão de redes sociais", "redes sociales", "gestión de redes sociales"],
    category: "business",
  },
  { id: "copywriting", name: "Copywriting", aliases: ["redação publicitária", "redacción publicitaria"], category: "business" },
  { id: "google-analytics", name: "Google Analytics", aliases: ["GA4"], category: "business" },
  {
    id: "marketing-automation",
    name: "Marketing automation",
    aliases: ["automação de marketing", "automatización de marketing"],
    category: "business",
  },
  // Bare "inbound" is left out: logistics and sales use it too.
  { id: "inbound-marketing", name: "Inbound marketing", aliases: [], category: "business" },
  { id: "growth-hacking", name: "Growth hacking", aliases: ["growth marketing"], category: "business" },
  {
    id: "branding",
    name: "Branding",
    aliases: ["brand management", "gestão de marca", "gestión de marca"],
    category: "business",
  },
  { id: "trade-marketing", name: "Trade marketing", aliases: [], category: "business" },
  {
    id: "influencer-marketing",
    name: "Influencer marketing",
    aliases: ["marketing de influência", "marketing de influenciadores"],
    category: "business",
  },
  {
    // Bare "CRO" is left out: in pharma it is a contract research organisation.
    id: "conversion-rate-optimization",
    name: "Conversion rate optimization",
    aliases: ["conversion optimization", "otimização de conversão", "optimización de la tasa de conversión"],
    category: "business",
  },
  // Bare "ASO" is left out: in Brazil it is the occupational health certificate.
  { id: "app-store-optimization", name: "App Store Optimization", aliases: ["app store optimisation"], category: "business" },
  {
    id: "market-research",
    name: "Market research",
    aliases: ["pesquisa de mercado", "investigación de mercados", "investigación de mercado", "estudio de mercado"],
    category: "business",
  },
  {
    id: "competitive-analysis",
    name: "Competitive analysis",
    aliases: ["análise competitiva", "análise de concorrência", "análisis competitivo", "análisis de la competencia"],
    category: "business",
  },
  {
    id: "public-relations",
    name: "Public relations",
    aliases: ["relações públicas", "assessoria de imprensa", "relaciones públicas"],
    category: "business",
  },

  // ── Finance and accounting ───────────────────────────────────────────────
  { id: "accounting", name: "Accounting", aliases: ["contabilidade", "contabilidad"], category: "business" },
  { id: "bookkeeping", name: "Bookkeeping", aliases: ["escrituração contábil", "teneduría de libros"], category: "business" },
  {
    id: "financial-modeling",
    name: "Financial modeling",
    aliases: ["financial modelling", "modelagem financeira", "modelado financiero", "modelación financiera"],
    category: "business",
  },
  {
    id: "fpa",
    name: "FP&A",
    aliases: ["financial planning and analysis", "planejamento e análise financeira", "planificación y análisis financiero"],
    category: "business",
  },
  {
    id: "financial-analysis",
    name: "Financial analysis",
    aliases: ["análise financeira", "análisis financiero"],
    category: "business",
  },
  {
    id: "financial-reporting",
    name: "Financial reporting",
    aliases: [
      "financial statements", "relatórios financeiros", "demonstrações financeiras", "informes financieros",
      "estados financieros",
    ],
    category: "business",
  },
  {
    id: "budgeting",
    name: "Budgeting",
    aliases: [
      "budget management", "orçamento", "gestão orçamentária", "planejamento orçamentário", "presupuesto", "presupuestos",
      "gestión presupuestaria",
    ],
    category: "business",
  },
  { id: "forecasting", name: "Forecasting", aliases: ["forecast"], category: "business" },
  {
    id: "cash-flow",
    name: "Cash flow management",
    aliases: ["cash flow", "fluxo de caixa", "flujo de caja", "flujo de efectivo"],
    category: "business",
  },
  { id: "treasury", name: "Treasury", aliases: ["tesouraria", "tesorería"], category: "business" },
  {
    id: "accounts-payable",
    name: "Accounts payable",
    aliases: ["contas a pagar", "cuentas por pagar"],
    category: "business",
  },
  {
    id: "accounts-receivable",
    name: "Accounts receivable",
    aliases: ["contas a receber", "cuentas por cobrar"],
    category: "business",
  },
  {
    id: "reconciliation",
    name: "Reconciliation",
    aliases: [
      "account reconciliation", "bank reconciliation", "conciliação bancária", "conciliação contábil",
      "conciliación bancaria", "conciliación de cuentas",
    ],
    category: "business",
  },
  { id: "general-ledger", name: "General ledger", aliases: ["razão contábil", "libro mayor"], category: "business" },
  {
    id: "cost-accounting",
    name: "Cost accounting",
    aliases: ["contabilidade de custos", "gestão de custos", "contabilidad de costos", "contabilidad de costes", "gestión de costos"],
    category: "business",
  },
  {
    id: "taxation",
    name: "Taxation",
    aliases: [
      "tax", "tax compliance", "tax planning", "tributação", "planejamento tributário", "impostos", "tributación",
      "impuestos", "planificación fiscal", "planificación tributaria",
    ],
    category: "business",
  },
  {
    id: "auditing",
    name: "Auditing",
    aliases: ["audit", "internal audit", "external audit", "auditoria", "auditoria interna", "auditoria externa"],
    category: "business",
  },
  { id: "ifrs", name: "IFRS", aliases: ["International Financial Reporting Standards", "NIIF"], category: "business" },
  { id: "us-gaap", name: "US GAAP", aliases: ["GAAP", "USGAAP", "Generally Accepted Accounting Principles"], category: "business" },
  { id: "valuation", name: "Valuation", aliases: ["avaliação de empresas", "valoración de empresas"], category: "business" },
  {
    id: "mergers-acquisitions",
    name: "M&A",
    aliases: ["mergers and acquisitions", "fusões e aquisições", "fusiones y adquisiciones"],
    category: "business",
  },
  { id: "credit-analysis", name: "Credit analysis", aliases: ["análise de crédito", "análisis de crédito"], category: "business" },
  {
    id: "risk-management",
    name: "Risk management",
    aliases: ["gestão de riscos", "gerenciamento de riscos", "gestión de riesgos", "administración de riesgos"],
    category: "business",
  },
  {
    id: "compliance",
    name: "Compliance",
    aliases: ["regulatory compliance", "conformidade", "cumplimiento normativo", "cumplimiento regulatorio"],
    category: "business",
  },
  {
    id: "aml",
    name: "AML",
    aliases: [
      "anti-money laundering", "PLD", "prevenção à lavagem de dinheiro", "prevención de lavado de dinero",
      "prevención del blanqueo de capitales",
    ],
    category: "business",
  },
  { id: "kyc", name: "KYC", aliases: ["Know Your Customer", "conheça seu cliente", "conozca a su cliente"], category: "business" },

  // ── HR ───────────────────────────────────────────────────────────────────
  {
    id: "recruiting",
    name: "Recruiting",
    aliases: [
      "recruitment", "talent acquisition", "recrutamento", "recrutamento e seleção", "aquisição de talentos", "R&S",
      "reclutamiento", "reclutamiento y selección", "adquisición de talento",
    ],
    category: "business",
  },
  { id: "headhunting", name: "Headhunting", aliases: ["executive search"], category: "business" },
  {
    id: "interviewing",
    name: "Interviewing",
    aliases: [
      "behavioral interviewing", "competency-based interviews", "entrevistas por competências", "entrevistas de seleção",
      "entrevistas de selección",
    ],
    category: "business",
  },
  { id: "onboarding", name: "Onboarding", aliases: ["integração de colaboradores", "inducción de personal"], category: "business" },
  {
    id: "payroll",
    name: "Payroll",
    aliases: ["payroll processing", "folha de pagamento", "nómina", "nóminas"],
    category: "business",
  },
  {
    id: "personnel-administration",
    name: "Personnel administration",
    aliases: ["departamento pessoal", "administração de pessoal", "administración de personal"],
    category: "business",
  },
  {
    // Bare "CLT" is left out: Brazilian job ads use it for the contract type.
    id: "labor-law",
    name: "Labor law",
    aliases: [
      "labour law", "employment law", "legislação trabalhista", "direito do trabalho", "legislación laboral",
      "derecho laboral", "derecho del trabajo",
    ],
    category: "business",
  },
  { id: "esocial", name: "eSocial", aliases: [], category: "business" },
  {
    id: "benefits-administration",
    name: "Benefits administration",
    aliases: ["administração de benefícios", "gestão de benefícios", "administración de beneficios"],
    category: "business",
  },
  {
    id: "compensation",
    name: "Compensation and benefits",
    aliases: ["C&B", "compensation", "remuneração", "cargos e salários", "remuneración", "compensación y beneficios"],
    category: "business",
  },
  {
    id: "performance-management",
    name: "Performance management",
    aliases: [
      "performance reviews", "gestão de desempenho", "avaliação de desempenho", "gestión del desempeño",
      "evaluación del desempeño", "evaluación de desempeño",
    ],
    category: "business",
  },
  {
    id: "employee-relations",
    name: "Employee relations",
    aliases: ["labor relations", "relações trabalhistas", "relaciones laborales"],
    category: "business",
  },
  {
    id: "training-development",
    name: "Training and development",
    aliases: ["T&D", "L&D", "learning and development", "treinamento e desenvolvimento", "capacitação", "capacitación"],
    category: "business",
  },
  {
    id: "organizational-development",
    name: "Organizational development",
    aliases: ["desenvolvimento organizacional", "desarrollo organizacional"],
    category: "business",
  },
  { id: "people-analytics", name: "People analytics", aliases: ["HR analytics"], category: "business" },
  { id: "employer-branding", name: "Employer branding", aliases: [], category: "business" },
  {
    id: "diversity-inclusion",
    name: "Diversity and inclusion",
    aliases: ["D&I", "DEI", "diversity, equity and inclusion", "diversidade e inclusão", "diversidad e inclusión"],
    category: "business",
  },

  // ── Operations and logistics ─────────────────────────────────────────────
  {
    id: "supply-chain",
    name: "Supply chain management",
    aliases: [
      "supply chain", "cadeia de suprimentos", "gestão da cadeia de suprimentos", "cadena de suministro",
      "cadena de abastecimiento", "gestión de la cadena de suministro",
    ],
    category: "business",
  },
  { id: "logistics", name: "Logistics", aliases: ["logística"], category: "business" },
  {
    id: "inventory-management",
    name: "Inventory management",
    aliases: [
      "inventory control", "gestão de estoque", "gestão de estoques", "controle de estoque", "gestión de inventario",
      "gestión de inventarios", "control de inventario", "control de inventarios",
    ],
    category: "business",
  },
  { id: "wms", name: "WMS", aliases: ["warehouse management system", "warehouse management systems"], category: "business" },
  {
    id: "warehouse-operations",
    name: "Warehouse operations",
    aliases: ["warehouse management", "gestão de armazém", "gestión de almacén", "gestión de almacenes"],
    category: "business",
  },
  {
    id: "procurement",
    name: "Procurement",
    aliases: ["purchasing", "strategic sourcing", "compras", "suprimentos", "adquisiciones", "abastecimiento"],
    category: "business",
  },
  {
    id: "vendor-management",
    name: "Vendor management",
    aliases: ["supplier management", "gestão de fornecedores", "gestión de proveedores"],
    category: "business",
  },
  {
    id: "demand-planning",
    name: "Demand planning",
    aliases: ["demand forecasting", "planejamento de demanda", "previsão de demanda", "planificación de la demanda", "pronóstico de demanda"],
    category: "business",
  },
  { id: "s-and-op", name: "S&OP", aliases: ["Sales and Operations Planning"], category: "business" },
  { id: "mrp", name: "MRP", aliases: ["Material Requirements Planning"], category: "business" },
  {
    id: "production-planning",
    name: "Production planning and control",
    aliases: ["production planning", "PCP", "planejamento e controle da produção", "planificación y control de la producción"],
    category: "business",
    // PCP is also a primary care physician.
    context: [
      "production", "produção", "producción", "planning", "planejamento", "planificación", "manufacturing", "manufatura",
      "manufactura", "factory", "fábrica", "industrial", "mrp", "s&op", "materials", "materiais", "materiales",
    ],
  },
  { id: "fleet-management", name: "Fleet management", aliases: ["gestão de frotas", "gestión de flotas"], category: "business" },
  {
    id: "transportation-management",
    name: "Transportation management",
    aliases: ["TMS", "gestão de transportes", "gestión de transporte"],
    category: "business",
  },
  {
    id: "foreign-trade",
    name: "Foreign trade",
    aliases: ["international trade", "import/export", "comércio exterior", "comex"],
    category: "business",
  },
  {
    id: "customs-clearance",
    name: "Customs clearance",
    aliases: ["desembaraço aduaneiro", "despacho aduanero"],
    category: "business",
  },
  {
    id: "operations-management",
    name: "Operations management",
    aliases: ["gestão de operações", "gestión de operaciones"],
    category: "business",
  },
  {
    id: "quality-management",
    name: "Quality management",
    aliases: ["QMS", "gestão da qualidade", "gestión de calidad", "gestión de la calidad"],
    category: "business",
  },
  { id: "quality-control", name: "Quality control", aliases: ["QC", "controle de qualidade", "control de calidad"], category: "business" },
  { id: "iso-9001", name: "ISO 9001", aliases: ["ISO9001"], category: "business" },
  {
    id: "occupational-safety",
    name: "Occupational health and safety",
    aliases: [
      "OHS", "HSE", "EHS", "health and safety", "segurança do trabalho", "SST", "seguridad y salud en el trabajo",
      "seguridad industrial",
    ],
    category: "domain",
  },
  {
    id: "forklift",
    name: "Forklift operation",
    aliases: ["forklift", "empilhadeira", "montacargas", "carretilla elevadora"],
    category: "domain",
  },
  {
    id: "process-improvement",
    name: "Process improvement",
    aliases: ["process optimization", "melhoria de processos", "otimização de processos", "mejora de procesos", "optimización de procesos"],
    category: "business",
  },
  {
    id: "process-mapping",
    name: "Process mapping",
    aliases: ["mapeamento de processos", "modelagem de processos", "mapeo de procesos", "modelado de procesos"],
    category: "business",
  },
  {
    id: "business-analysis",
    name: "Business analysis",
    aliases: ["análise de negócios", "análisis de negocio", "análisis de negocios"],
    category: "business",
  },
  {
    id: "project-management",
    name: "Project management",
    aliases: [
      "gestão de projetos", "gerenciamento de projetos", "gestión de proyectos", "gerencia de proyectos",
      "administración de proyectos", "dirección de proyectos",
    ],
    category: "business",
  },
  {
    id: "change-management",
    name: "Change management",
    aliases: ["gestão de mudanças", "gerenciamento de mudanças", "gestão da mudança", "gestión del cambio"],
    category: "business",
  },
  {
    id: "contract-management",
    name: "Contract management",
    aliases: ["contract administration", "gestão de contratos", "gestión de contratos"],
    category: "business",
  },
  { id: "kpis", name: "KPIs", aliases: ["KPI", "key performance indicators", "indicadores-chave de desempenho", "indicadores clave de desempeño", "indicadores clave de rendimiento"], category: "business" },
  {
    id: "pricing",
    name: "Pricing",
    aliases: ["pricing strategy", "precificação", "estratégia de preços", "fijación de precios", "estrategia de precios"],
    category: "business",
  },

  // ── Industries and domains ───────────────────────────────────────────────
  { id: "saas", name: "SaaS", aliases: ["Software as a Service"], category: "domain" },
  { id: "e-commerce", name: "E-commerce", aliases: ["ecommerce", "comércio eletrônico", "comercio electrónico"], category: "domain" },
  { id: "retail", name: "Retail", aliases: ["varejo", "comercio minorista", "venta minorista"], category: "domain" },
  { id: "payments", name: "Payments", aliases: ["payment processing", "meios de pagamento", "medios de pago"], category: "domain" },
  { id: "banking", name: "Banking", aliases: ["setor bancário", "sector bancario"], category: "domain" },
  { id: "insurance", name: "Insurance", aliases: ["mercado de seguros", "sector asegurador"], category: "domain" },
  { id: "capital-markets", name: "Capital markets", aliases: ["mercado de capitais", "mercado de capitales"], category: "domain" },
  { id: "open-finance", name: "Open Finance", aliases: ["Open Banking"], category: "domain" },
  { id: "telecom", name: "Telecommunications", aliases: ["telecom", "telecomunicações", "telecomunicaciones"], category: "domain" },
  { id: "oil-and-gas", name: "Oil and gas", aliases: ["O&G", "óleo e gás", "petróleo e gás", "petróleo y gas"], category: "domain" },
  { id: "real-estate", name: "Real estate", aliases: ["mercado imobiliário", "sector inmobiliario"], category: "domain" },
  { id: "agribusiness", name: "Agribusiness", aliases: ["agronegócio"], category: "domain" },
  { id: "blockchain", name: "Blockchain", aliases: [], category: "domain" },

  // ── Healthcare ───────────────────────────────────────────────────────────
  { id: "nursing", name: "Nursing", aliases: ["enfermagem", "enfermería"], category: "domain" },
  {
    id: "patient-care",
    name: "Patient care",
    aliases: ["assistência ao paciente", "cuidado ao paciente", "atendimento ao paciente", "atención al paciente", "cuidado del paciente"],
    category: "domain",
  },
  {
    // Bare "EMR" stays out: it also means Amazon EMR.
    id: "ehr",
    name: "Electronic health records",
    aliases: [
      "EHR", "electronic medical records", "prontuário eletrônico", "historia clínica electrónica",
      "expediente clínico electrónico",
    ],
    category: "domain",
  },
  {
    id: "epic",
    name: "Epic Systems",
    aliases: ["Epic", "Epic EHR"],
    category: "tool",
    // An epic is also a large user story.
    context: [
      "systems", "ehr", "emr", "electronic", "records", "charting", "clinical", "clínico", "clínica", "hospital", "healthcare",
      "patients", "pacientes", "nursing", "cerner", "meditech",
    ],
  },
  { id: "cerner", name: "Cerner", aliases: ["Oracle Health"], category: "tool" },
  { id: "tasy", name: "Tasy", aliases: ["Philips Tasy"], category: "tool" },
  { id: "vital-signs", name: "Vital signs", aliases: ["sinais vitais", "signos vitales"], category: "domain" },
  {
    id: "medication-administration",
    name: "Medication administration",
    aliases: ["administração de medicamentos", "administración de medicamentos"],
    category: "domain",
  },
  { id: "phlebotomy", name: "Phlebotomy", aliases: ["venipuncture", "punção venosa", "venopunción", "flebotomia"], category: "domain" },
  {
    id: "wound-care",
    name: "Wound care",
    aliases: ["curativos", "tratamento de feridas", "cuidado de heridas", "curación de heridas"],
    category: "domain",
  },
  {
    id: "triage",
    name: "Triage",
    aliases: ["triagem", "triaje"],
    category: "domain",
    // Bug triage, and "triagem de currículos" in HR.
    context: [
      "triaje", "patients", "pacientes", "emergency", "emergência", "emergencia", "urgência", "urgencia", "manchester", "nursing",
      "enfermagem", "enfermería", "clinical", "clínica", "clínico", "hospital",
    ],
  },
  {
    id: "infection-control",
    name: "Infection control",
    aliases: ["controle de infecção", "CCIH", "control de infecciones"],
    category: "domain",
  },
  { id: "first-aid", name: "First aid", aliases: ["primeiros socorros", "primeros auxilios"], category: "domain" },
  {
    id: "cpr",
    name: "CPR",
    aliases: ["cardiopulmonary resuscitation", "RCP", "reanimação cardiopulmonar", "reanimación cardiopulmonar"],
    category: "domain",
  },
  { id: "icd-10", name: "ICD-10", aliases: ["CID-10", "CIE-10"], category: "domain" },
  { id: "medical-terminology", name: "Medical terminology", aliases: ["terminologia médica"], category: "domain" },
  { id: "pharmacovigilance", name: "Pharmacovigilance", aliases: ["farmacovigilância"], category: "domain" },
  {
    id: "clinical-research",
    name: "Clinical research",
    aliases: ["clinical trials", "pesquisa clínica", "ensaios clínicos", "investigación clínica", "ensayos clínicos"],
    category: "domain",
  },
  {
    // Bare "GCP" belongs to Google Cloud.
    id: "good-clinical-practice",
    name: "Good Clinical Practice",
    aliases: ["ICH-GCP", "boas práticas clínicas", "buenas prácticas clínicas"],
    category: "domain",
  },
  {
    id: "gmp",
    name: "Good Manufacturing Practices",
    aliases: [
      "GMP", "BPF", "boas práticas de fabricação", "buenas prácticas de manufactura", "buenas prácticas de fabricación",
    ],
    category: "domain",
  },
  { id: "haccp", name: "HACCP", aliases: ["APPCC"], category: "domain" },

  // ── Teaching ─────────────────────────────────────────────────────────────
  // Bare "ensino" and "enseñanza" are left out: "Ensino Superior" and "enseñanza media" are education levels.
  { id: "teaching", name: "Teaching", aliases: ["docência", "teaching experience"], category: "domain" },
  {
    id: "lesson-planning",
    name: "Lesson planning",
    aliases: ["lesson plans", "planejamento de aulas", "plano de aula", "planificación de clases", "planeación de clases"],
    category: "domain",
  },
  {
    id: "classroom-management",
    name: "Classroom management",
    aliases: ["gestão de sala de aula", "manejo de aula", "gestión del aula"],
    category: "domain",
  },
  {
    id: "curriculum-development",
    name: "Curriculum development",
    aliases: ["curriculum design", "desenvolvimento curricular", "desarrollo curricular", "diseño curricular"],
    category: "domain",
  },
  {
    id: "instructional-design",
    name: "Instructional design",
    aliases: ["design instrucional", "diseño instruccional"],
    category: "domain",
  },
  {
    id: "e-learning",
    name: "E-learning",
    aliases: ["elearning", "online learning", "EAD", "educação a distância", "ensino a distância", "educación a distancia"],
    category: "domain",
  },
  { id: "moodle", name: "Moodle", aliases: [], category: "tool" },
  { id: "google-classroom", name: "Google Classroom", aliases: [], category: "tool" },
  {
    id: "special-education",
    name: "Special education",
    aliases: ["inclusive education", "educação especial", "educação inclusiva", "educación especial", "educación inclusiva"],
    category: "domain",
  },
  { id: "tutoring", name: "Tutoring", aliases: ["tutoria"], category: "domain" },
  { id: "esl", name: "ESL", aliases: ["English as a Second Language", "EFL", "English as a Foreign Language"], category: "domain" },

  // ── Soft skills ──────────────────────────────────────────────────────────
  {
    id: "communication",
    name: "Communication",
    aliases: [
      "communication skills", "effective communication", "comunicação", "habilidades de comunicação", "comunicação eficaz",
      "comunicação assertiva", "comunicación", "habilidades de comunicación", "comunicación efectiva", "comunicación asertiva",
    ],
    category: "soft",
  },
  {
    id: "written-communication",
    name: "Written communication",
    aliases: ["writing skills", "comunicação escrita", "comunicación escrita"],
    category: "soft",
  },
  {
    id: "leadership",
    name: "Leadership",
    aliases: ["team leadership", "liderança", "liderança de equipes", "liderazgo", "liderazgo de equipos"],
    category: "soft",
  },
  {
    id: "people-management",
    name: "People management",
    aliases: ["team management", "managing teams", "gestão de pessoas", "gestão de equipes", "gestión de personas", "gestión de equipos"],
    category: "soft",
  },
  {
    id: "teamwork",
    name: "Teamwork",
    aliases: [
      "team player", "collaboration", "trabalho em equipe", "espírito de equipe", "colaboração", "trabajo en equipo",
      "espíritu de equipo", "colaboración",
    ],
    category: "soft",
  },
  { id: "mentoring", name: "Mentoring", aliases: ["mentorship", "mentoria"], category: "soft" },
  { id: "coaching", name: "Coaching", aliases: [], category: "soft" },
  {
    id: "stakeholder-management",
    name: "Stakeholder management",
    aliases: [
      "stakeholder engagement", "gestão de stakeholders", "gestão de partes interessadas", "gestión de stakeholders",
      "gestión de partes interesadas",
    ],
    category: "soft",
  },
  {
    id: "problem-solving",
    name: "Problem solving",
    aliases: ["problem-solving", "resolução de problemas", "solução de problemas", "resolución de problemas", "solución de problemas"],
    category: "soft",
  },
  {
    id: "time-management",
    name: "Time management",
    aliases: ["gestão do tempo", "administração do tempo", "gestión del tiempo", "administración del tiempo"],
    category: "soft",
  },
  {
    id: "negotiation",
    name: "Negotiation",
    aliases: ["negotiation skills", "negociação", "negociación"],
    category: "soft",
  },
  {
    // Bare "presentation" is left out: "presentation layer".
    id: "presentation-skills",
    name: "Presentation skills",
    aliases: ["presentations", "habilidades de apresentação", "apresentações", "presentaciones", "habilidades de presentación"],
    category: "soft",
  },
  { id: "public-speaking", name: "Public speaking", aliases: ["oratória", "falar em público", "hablar en público"], category: "soft" },
  {
    id: "conflict-resolution",
    name: "Conflict resolution",
    aliases: ["conflict management", "resolução de conflitos", "gestão de conflitos", "resolución de conflictos", "gestión de conflictos"],
    category: "soft",
  },
  {
    id: "cross-functional-collaboration",
    name: "Cross-functional collaboration",
    aliases: [
      "cross-functional", "cross-functional teams", "colaboração multifuncional", "equipes multidisciplinares",
      "times multidisciplinares", "equipes multifuncionais", "times multifuncionais", "colaboración multifuncional",
      "equipos multidisciplinarios", "equipos multifuncionales",
    ],
    category: "soft",
  },
  {
    id: "ownership",
    name: "Ownership",
    aliases: ["senso de dono", "sentimento de dono", "mentalidad de dueño", "sentido de dueño"],
    category: "soft",
  },
  { id: "adaptability", name: "Adaptability", aliases: ["adaptabilidade", "adaptabilidad"], category: "soft" },
  { id: "resilience", name: "Resilience", aliases: ["resiliência"], category: "soft" },
  {
    id: "analytical-thinking",
    name: "Analytical thinking",
    aliases: [
      "analytical skills", "pensamento analítico", "raciocínio analítico", "capacidade analítica", "habilidades analíticas",
      "pensamiento analítico", "capacidad analítica",
    ],
    category: "soft",
  },
  {
    id: "attention-to-detail",
    name: "Attention to detail",
    aliases: [
      "detail-oriented", "detail oriented", "atenção aos detalhes", "orientado a detalhes", "detalhista",
      "atención al detalle", "atención a los detalles", "orientado al detalle",
    ],
    category: "soft",
  },
  {
    id: "customer-focus",
    name: "Customer focus",
    aliases: [
      "customer-centric", "customer orientation", "customer obsession", "foco no cliente", "orientação ao cliente",
      "orientación al cliente", "enfoque en el cliente",
    ],
    category: "soft",
  },
  {
    id: "decision-making",
    name: "Decision making",
    aliases: ["decision-making", "tomada de decisão", "tomada de decisões", "toma de decisiones"],
    category: "soft",
  },
  { id: "critical-thinking", name: "Critical thinking", aliases: ["pensamento crítico", "pensamiento crítico"], category: "soft" },
  {
    id: "strategic-thinking",
    name: "Strategic thinking",
    aliases: ["strategic vision", "pensamento estratégico", "visão estratégica", "pensamiento estratégico", "visión estratégica"],
    category: "soft",
  },
  {
    id: "emotional-intelligence",
    name: "Emotional intelligence",
    aliases: ["inteligência emocional"],
    category: "soft",
  },
  { id: "creativity", name: "Creativity", aliases: ["criatividade", "creatividad"], category: "soft" },
  {
    id: "proactivity",
    name: "Proactivity",
    aliases: ["proactive", "proatividade", "proativo", "proativa", "proactividad", "proactivo", "proactiva"],
    category: "soft",
  },
  { id: "empathy", name: "Empathy", aliases: ["empatia"], category: "soft" },
  {
    id: "organizational-skills",
    name: "Organizational skills",
    aliases: ["organisational skills", "habilidades organizacionais", "capacidade de organização", "habilidades organizativas", "capacidad de organización"],
    category: "soft",
  },
  { id: "multitasking", name: "Multitasking", aliases: ["multitarefa", "multitarea"], category: "soft" },
  {
    id: "working-under-pressure",
    name: "Working under pressure",
    aliases: ["trabalhar sob pressão", "trabalho sob pressão", "trabajo bajo presión", "trabajar bajo presión"],
    category: "soft",
  },
  {
    id: "autonomy",
    name: "Autonomy",
    aliases: ["self-starter", "self-directed", "autonomia"],
    category: "soft",
  },
  {
    id: "continuous-learning",
    name: "Continuous learning",
    aliases: ["growth mindset", "aprendizado contínuo", "mentalidade de crescimento", "aprendizaje continuo", "mentalidad de crecimiento"],
    category: "soft",
  },
  {
    id: "interpersonal-skills",
    name: "Interpersonal skills",
    aliases: ["relacionamento interpessoal", "habilidades interpessoais", "habilidades interpersonales", "relaciones interpersonales"],
    category: "soft",
  },
  {
    id: "results-orientation",
    name: "Results orientation",
    aliases: ["results-oriented", "results-driven", "foco em resultados", "orientação a resultados", "orientado a resultados", "orientación a resultados"],
    category: "soft",
  },
  { id: "persuasion", name: "Persuasion", aliases: ["influencing", "persuasão"], category: "soft" },
  { id: "facilitation", name: "Facilitation", aliases: ["workshop facilitation", "facilitação", "facilitación"], category: "soft" },
  { id: "active-listening", name: "Active listening", aliases: ["escuta ativa", "escucha activa"], category: "soft" },
  { id: "storytelling", name: "Storytelling", aliases: ["data storytelling"], category: "soft" },

  // ── Certifications ───────────────────────────────────────────────────────
  {
    id: "aws-solutions-architect",
    name: "AWS Certified Solutions Architect",
    aliases: ["AWS Solutions Architect Associate", "AWS Solutions Architect Professional", "AWS SAA"],
    category: "certification",
    implies: ["aws"],
  },
  { id: "aws-cloud-practitioner", name: "AWS Certified Cloud Practitioner", aliases: ["AWS Cloud Practitioner"], category: "certification", implies: ["aws"] },
  { id: "aws-developer-associate", name: "AWS Certified Developer", aliases: ["AWS Developer Associate"], category: "certification", implies: ["aws"] },
  { id: "aws-devops-professional", name: "AWS Certified DevOps Engineer", aliases: ["AWS DevOps Engineer Professional"], category: "certification", implies: ["aws"] },
  { id: "az-900", name: "Azure Fundamentals", aliases: ["AZ-900", "Microsoft Certified: Azure Fundamentals"], category: "certification", implies: ["azure"] },
  { id: "az-104", name: "Azure Administrator Associate", aliases: ["AZ-104"], category: "certification", implies: ["azure"] },
  { id: "az-305", name: "Azure Solutions Architect Expert", aliases: ["AZ-305"], category: "certification", implies: ["azure"] },
  { id: "gcp-associate-cloud-engineer", name: "Google Cloud Associate Cloud Engineer", aliases: ["Associate Cloud Engineer"], category: "certification", implies: ["gcp"] },
  { id: "gcp-professional-cloud-architect", name: "Google Professional Cloud Architect", aliases: ["Professional Cloud Architect"], category: "certification", implies: ["gcp"] },
  { id: "cka", name: "CKA", aliases: ["Certified Kubernetes Administrator"], category: "certification", implies: ["kubernetes"] },
  { id: "ckad", name: "CKAD", aliases: ["Certified Kubernetes Application Developer"], category: "certification", implies: ["kubernetes"] },
  { id: "terraform-associate", name: "HashiCorp Certified: Terraform Associate", aliases: ["Terraform Associate"], category: "certification", implies: ["terraform"] },
  { id: "pmp", name: "PMP", aliases: ["Project Management Professional"], category: "certification", implies: ["project-management"] },
  { id: "capm", name: "CAPM", aliases: ["Certified Associate in Project Management"], category: "certification", implies: ["project-management"] },
  { id: "prince2", name: "PRINCE2", aliases: [], category: "certification", implies: ["project-management"] },
  {
    id: "csm",
    name: "Certified ScrumMaster",
    aliases: ["CSM", "Certified Scrum Master"],
    category: "certification",
    // CSM is also a customer success manager.
    context: ["certified", "scrum", "scrummaster", "certification", "certificação", "certificación", "alliance", "psm"],
    implies: ["scrum"],
  },
  {
    id: "psm",
    name: "Professional Scrum Master",
    aliases: ["PSM"],
    category: "certification",
    // PSM is also process safety management.
    context: ["scrum", "master", "certified", "certification", "certificação", "certificación", "csm"],
    implies: ["scrum"],
  },
  { id: "cspo", name: "Certified Scrum Product Owner", aliases: ["CSPO"], category: "certification", implies: ["scrum"] },
  { id: "pspo", name: "Professional Scrum Product Owner", aliases: ["PSPO"], category: "certification", implies: ["scrum"] },
  { id: "itil", name: "ITIL", aliases: ["ITIL Foundation", "ITIL 4", "ITIL v4"], category: "certification" },
  {
    id: "six-sigma-green-belt",
    name: "Six Sigma Green Belt",
    aliases: ["Green Belt", "Lean Six Sigma Green Belt"],
    category: "certification",
    context: ["six", "sigma", "seis", "lean", "dmaic", "certified", "certification", "certificação", "certificación", "quality", "qualidade", "calidad"],
    implies: ["six-sigma"],
  },
  {
    id: "six-sigma-black-belt",
    name: "Six Sigma Black Belt",
    aliases: ["Black Belt", "Lean Six Sigma Black Belt"],
    category: "certification",
    // Martial arts.
    context: ["six", "sigma", "seis", "lean", "dmaic", "certified", "certification", "certificação", "certificación", "quality", "qualidade", "calidad"],
    implies: ["six-sigma"],
  },
  {
    id: "cpa",
    name: "CPA",
    aliases: ["Certified Public Accountant"],
    category: "certification",
    // Marketers write CPA for cost per acquisition.
    context: ["certified", "accountant", "accounting", "aicpa", "licensed", "license", "exam", "audit", "tax", "gaap", "cma", "cfa"],
  },
  { id: "cpa-10", name: "CPA-10", aliases: ["ANBIMA CPA-10"], category: "certification" },
  { id: "cpa-20", name: "CPA-20", aliases: ["ANBIMA CPA-20"], category: "certification" },
  { id: "cfa", name: "CFA", aliases: ["Chartered Financial Analyst"], category: "certification" },
  { id: "cfp", name: "CFP", aliases: ["Certified Financial Planner"], category: "certification" },
  { id: "acca", name: "ACCA", aliases: [], category: "certification" },
  {
    id: "cma",
    name: "CMA",
    aliases: ["Certified Management Accountant"],
    category: "certification",
    // Also a certified medical assistant.
    context: ["management", "accountant", "accounting", "ima", "finance", "financial", "cpa", "cfa"],
  },
  {
    id: "cia",
    name: "Certified Internal Auditor",
    aliases: ["CIA"],
    category: "certification",
    // "Cia." is "company" in Brazilian company names.
    context: ["certified", "internal", "auditor", "audit", "auditoria", "iia", "certification", "certificação", "certificación"],
  },
  { id: "cisa", name: "CISA", aliases: ["Certified Information Systems Auditor"], category: "certification" },
  { id: "cissp", name: "CISSP", aliases: [], category: "certification" },
  { id: "cism", name: "CISM", aliases: ["Certified Information Security Manager"], category: "certification" },
  { id: "comptia-security-plus", name: "CompTIA Security+", aliases: ["Security+"], category: "certification" },
  { id: "ceh", name: "CEH", aliases: ["Certified Ethical Hacker"], category: "certification" },
  { id: "oscp", name: "OSCP", aliases: [], category: "certification" },
  { id: "ccna", name: "CCNA", aliases: [], category: "certification" },
  { id: "ccnp", name: "CCNP", aliases: [], category: "certification" },
  { id: "shrm-cp", name: "SHRM-CP", aliases: [], category: "certification" },
  {
    id: "bls",
    name: "BLS",
    aliases: ["Basic Life Support", "suporte básico de vida", "SBV", "soporte vital básico", "SVB"],
    category: "certification",
  },
  {
    id: "acls",
    name: "ACLS",
    aliases: [
      "Advanced Cardiovascular Life Support", "Advanced Cardiac Life Support", "SAVC", "suporte avançado de vida",
      "soporte vital avanzado",
    ],
    category: "certification",
  },
  {
    id: "pals",
    name: "PALS",
    aliases: ["Pediatric Advanced Life Support"],
    category: "certification",
    // "pen pals".
    context: ["pediatric", "pediátrico", "pediátrica", "life", "support", "certified", "certification", "bls", "acls", "nrp", "cpr"],
  },
  { id: "nclex", name: "NCLEX", aliases: ["NCLEX-RN"], category: "certification" },
  { id: "coren", name: "COREN", aliases: [], category: "certification" },
  { id: "celta", name: "CELTA", aliases: [], category: "certification" },
  { id: "tefl", name: "TEFL", aliases: [], category: "certification" },
  { id: "tesol", name: "TESOL", aliases: [], category: "certification" },
  { id: "nr-10", name: "NR-10", aliases: [], category: "certification" },
  { id: "nr-35", name: "NR-35", aliases: [], category: "certification" },
  {
    id: "drivers-license",
    name: "Driver's license",
    aliases: [
      "driving licence", "CNH", "carteira de motorista", "carteira de habilitação", "licencia de conducir",
      "carnet de conducir", "permiso de conducir",
    ],
    category: "certification",
  },
]
