import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/automated-test-coverage.jpg",
  width: 1280,
  height: 720,
};

export const softwareEngineerArticle: BlogArticleRecord = {
  id: "software-engineer-resume-guide",
  category: "profession-guides",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: ["compact", "modern", "index", "split"],
  relatedExampleIds: ["softwareEngineer", "dataAnalyst", "productManager"],
  relatedArticleIds: [
    "ats-pdf-parseability-canva",
    "latam-brazil-resume-english-international",
  ],
  primaryExampleId: "softwareEngineer",
  locales: {
    en: {
      slug: "software-engineer-resume-ats-keywords-examples",
      title: "Software engineer resume guide: structure, technical keywords and real examples",
      description:
        "How to write a clean software engineer resume that hiring software parses accurately—covering tech stack wording, GitHub links, impact bullets and a full example.",
      excerpt:
        "Engineering resumes fail most often from vague ticket descriptions, hidden GitHub icons or bloated 40-tool skill walls. Here is how to structure a clean technical resume with real examples.",
      readingTimeMinutes: 9,
      keywords: [
        "software engineer resume example",
        "software engineer resume ats keywords",
        "one page software engineer resume",
        "github link on resume ats",
      ],
      keyTakeaways: [
        "Print your GitHub and LinkedIn URLs as visible text so both plain-text parsers and engineering managers can verify your work.",
        "Anchor every core stack keyword inside a work bullet—do not rely on a detached 40-tool skills block.",
        "Write concrete systems outcomes (latency, order volume, test coverage, hours saved) rather than copying Jira ticket titles.",
      ],
      sections: [
        {
          id: "what-recruiters-and-parsers-check-first",
          heading: "What engineering recruiters and ATS parsers check first",
          blocks: [
            {
              type: "paragraph",
              text: "Technical hiring runs through two very different readers: an ATS parser plus recruiter screen that checks core stack and role seniority, followed by an engineering manager who looks for production scope, trade-offs and code ownership. A strong software engineer resume serves both without turning into a dense wall of acronyms.",
            },
            {
              type: "list",
              items: [
                {
                  label: "Visible GitHub, LinkedIn and portfolio URLs.",
                  text: "Always display readable URLs (for example, github.com/emilycarter) right in your contact header. When links sit only behind clickable icons, plain-text parsers drop them and printed review packets lose them completely.",
                },
                {
                  label: "Clear role focus in the first three lines.",
                  text: "State your primary domain and core stack calmly (“six years building TypeScript APIs and React applications for e-commerce and payments teams”) instead of listing twenty unrelated buzzwords.",
                },
                {
                  label: "One page when under roughly eight years of experience.",
                  text: "Single-page layouts like Compact force tight editing around your strongest production systems. Senior and staff engineers with broad architecture history can use two clean pages, keeping single-column order intact.",
                },
              ],
            },
          ],
        },
        {
          id: "technical-keywords-and-token-matching",
          heading: "Why technical keywords trip up careless matchers",
          blocks: [
            {
              type: "paragraph",
              text: "Software engineering vocabulary is full of short tokens, punctuation and aliases that naive text search mishandles. Understanding how careful matchers read technical skills helps you write a resume that stays clear for every portal:",
            },
            {
              type: "table",
              caption: "Technical keyword traps and clean wording choices",
              headers: [
                "Keyword trap",
                "What goes wrong in naive matching",
                "Clean resume practice",
              ],
              rows: [
                [
                  "Java vs. JavaScript; SQL vs. NoSQL",
                  "Substring matching falsely treats JavaScript as Java or NoSQL as SQL.",
                  "List exact languages separately and use whole-token names clearly.",
                ],
                [
                  "Punctuated tokens: C++, C#, .NET, Node.js, CI/CD",
                  "Poor tokenizers strip punctuation, turning C# into “C” or breaking Node.js.",
                  "Write standard canonical forms (“Node.js”, “C#”, “.NET”, “CI/CD”) without decorative slashes or icons.",
                ],
                [
                  "Aliases and parent skills: k8s → Kubernetes, PostgreSQL → SQL",
                  "A posting may search “Kubernetes” while your bullet only says “k8s”, or ask for “SQL” while you only wrote “PostgreSQL”.",
                  "Spell out canonical names at least once (“Kubernetes”, “PostgreSQL (SQL)”) when they accurately reflect your work.",
                ],
                [
                  "Ambiguous English words: Go, R, Swift, Spring",
                  "Standalone words can collide with prose unless placed clearly in technical context.",
                  "Pair “Go (Golang)” or name the framework context (“Spring Boot”) inside both skills and experience bullets.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "proof",
              title: "How CV Sapiens Job Match handles tech tokens",
              text: "CV Sapiens protects punctuated tokens like C++, C#, .NET, Node.js and CI/CD before matching, enforces whole-token boundaries so Java never matches JavaScript, and recognizes standard technical aliases like k8s → Kubernetes and PostgreSQL → SQL—showing whether each requirement was Found or Found as a synonym.",
            },
          ],
        },
        {
          id: "turning-tickets-into-engineering-bullets",
          heading: "Turning routine tickets into measurable engineering bullets",
          blocks: [
            {
              type: "paragraph",
              text: "Many developer resumes read like a sprint board export: “Worked on checkout service”, “Fixed bugs in React”, “Wrote unit tests”. Engineering managers cannot tell scale, difficulty or ownership from ticket summaries. Anchor each bullet to what you built, what stack you used and what changed in production:",
            },
            {
              type: "beforeAfter",
              context: "Backend / API performance bullet",
              before:
                "Worked on the checkout backend service and helped improve product page performance with caching.",
              after:
                "Built the checkout API in TypeScript and Node.js, handling 40,000 orders a day with 99.95% uptime; cut product page load time by 35% by moving catalog rendering to the server and adding Redis caching.",
              why: "Replaces vague participation (“Worked on”, “helped”) with concrete ownership, exact stack tokens (TypeScript, Node.js, Redis) and verifiable system metrics.",
            },
            {
              type: "beforeAfter",
              context: "Testing and internal tooling bullet",
              before:
                "Wrote automated tests for frontend features and helped the finance team with monthly billing scripts.",
              after:
                "Expanded automated test coverage from 45% to 80%, cutting production regressions in half, and automated monthly billing exports to save the finance team two full days each month.",
              why: "Shows both engineering discipline (before/after coverage shift) and measurable business impact instead of generic task wording.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Two pixel art shields show test coverage growing from 45% to 80% as the larger shield blocks bugs.",
              caption:
                "Coverage rose by 35 percentage points in this example. Show why that mattered, too. The team saw half as many regressions in production.",
            },
          ],
        },
        {
          id: "projects-open-source-and-education",
          heading: "Handling projects, open source and education",
          blocks: [
            {
              type: "list",
              items: [
                {
                  label: "Order sections by strongest proof.",
                  text: "If you have two or more years of production engineering experience, put Work Experience right below Summary and place Education and Projects beneath it. Recent graduates or career changers can place a focused Projects section above Education to show working software immediately.",
                },
                {
                  label: "Describe projects like engineering work, not tutorials.",
                  text: "Include the live or repository URL as visible text, state the technical constraint you solved and skip clone apps or boilerplate coursework.",
                },
                {
                  label: "Keep skills focused and grouped.",
                  text: "A tight list of 6–15 skills you can defend in a technical screen beats a 35-item grid containing every library you touched once three years ago.",
                },
              ],
            },
          ],
        },
        {
          id: "software-engineer-walkthrough",
          heading: "Complete software engineer resume walkthrough",
          blocks: [
            {
              type: "paragraph",
              text: "Below is a condensed view of our Software Engineer resume example built in the Compact single-column layout. Notice how every skill listed at the bottom is backed by concrete evidence inside the experience bullets:",
            },
            {
              type: "walkthrough",
              title: "Software engineer — Compact single-column layout",
              candidateName: "Emily Carter",
              roleLine: "Software Engineer",
              locationLine: "Austin, TX | linkedin.com/in/emilycarter | github.com/emilycarter",
              templateId: "compact",
              summary:
                "Software engineer with six years of experience building web applications and APIs for e-commerce and payments teams. Focused on reliable TypeScript services, fast user interfaces, and pragmatic code reviews.",
              experienceHeading: "Work Experience",
              experienceRole: "Software Engineer",
              experienceOrg: "Brightcart — Austin, TX",
              experienceDates: "Mar 2022 – Present",
              bullets: [
                "Built the checkout API in TypeScript and Node.js, handling 40,000 orders a day with 99.95% uptime.",
                "Cut product page load time by 35% by moving catalog rendering to the server and adding Redis caching.",
                "Mentored two junior engineers and reviewed 15+ pull requests per week across four services.",
              ],
              skillsHeading: "Core Skills",
              skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
              note: "Every core skill appears in context across the two roles in the full example, with visible URLs and single-line dates that pass all six CI parseability checks.",
              exampleId: "softwareEngineer",
            },
          ],
        },
        {
          id: "choosing-template-and-checking-match",
          heading: "Choosing a template and checking your match before applying",
          blocks: [
            {
              type: "paragraph",
              text: "For most engineering roles, single-column templates like Compact, Modern or Index give you the cleanest reading order and enough horizontal space for technical bullets and visible GitHub links. If you prefer a two-column split for a tight one-page summary, Split passes all six CI parseability checks at standard font sizes (10–14 pt; our CI notes that extreme 18 pt sizing clips isolated words).",
            },
            {
              type: "paragraph",
              text: "Before uploading your PDF, paste your draft and the job description into CV Sapiens’s free Job Match checker to verify exact stack matches and synonyms, then export your PDF or TXT free from the public builder with no account required to start.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Should a software engineer resume be one page or two pages?",
          answer:
            "One page works well for early- to mid-career engineers because it keeps focus on recent production systems. Once you have eight or more years of experience or lead multi-team architecture work, two clean single-column pages are completely standard.",
        },
        {
          question: "Should I include skill bars or percentages next to programming languages?",
          answer:
            "No. Visual progress bars (“TypeScript: 4/5 dots”) are subjective to hiring managers and invisible to plain-text parsers. Plain skill names backed by real production bullets communicate proficiency far better.",
        },
        {
          question: "How should I list GitHub links so ATS parsers do not drop them?",
          answer:
            "Print the readable URL in your contact line (for example, github.com/username) rather than hiding it behind an icon or the standalone word “GitHub”. Keeping visible URLs enabled passes parseability checks cleanly.",
        },
        {
          question: "Should I list a technology I only used once in a side tutorial?",
          answer:
            "Leave it off. Technical interviewers regularly pick any tool from your skills section and ask architecture or debugging questions about it. List only languages and tools you can discuss honestly.",
        },
      ],
    },
    "pt-BR": {
      slug: "curriculo-engenheiro-de-software-ats-exemplos",
      title: "Currículo para engenheiro de software: estrutura, palavras-chave e exemplo real",
      description:
        "Veja como montar um currículo de engenheiro de software para vagas no Brasil e no exterior: stack técnico, links do GitHub, métricas reais e exemplo completo.",
      excerpt:
        "Currículos de engenharia costumam falhar por descrições vagas de tarefas, links do GitHub escondidos em ícones ou blocos inflados com 40 tecnologias. Veja como estruturar o seu com exemplo real.",
      readingTimeMinutes: 9,
      keywords: [
        "currículo engenheiro de software",
        "currículo desenvolvedor ats",
        "currículo programador em inglês",
        "como colocar projetos github no currículo",
      ],
      keyTakeaways: [
        "Exiba as URLs do GitHub e LinkedIn como texto visível para sobreviver à leitura por ATS e facilitar a revisão técnica.",
        "Comprove as tecnologias principais dentro dos tópicos de experiência em vez de depender só de uma lista isolada.",
        "Mostre impacto em produção (volume, latência, cobertura de testes, tempo economizado) no lugar de descrições genéricas de tarefas.",
      ],
      sections: [
        {
          id: "o-que-recrutadores-e-ats-olham-primeiro",
          heading: "O que recrutadores técnicos e sistemas ATS verificam primeiro",
          blocks: [
            {
              type: "paragraph",
              text: "Um currículo de engenharia de software passa por duas leituras diferentes: primeiro o ATS e o recrutador conferem stack técnico, senioridade e alinhamento com a vaga; depois, a liderança técnica avalia escopo em produção, decisões de arquitetura e autonomia. Uma estrutura limpa atende aos dois públicos sem virar uma parede de siglas.",
            },
            {
              type: "list",
              items: [
                {
                  label: "URLs visíveis de GitHub, LinkedIn e portfólio.",
                  text: "Escreva os endereços legíveis (por exemplo, github.com/emilycarter) no cabeçalho. Links escondidos apenas em ícones somem na extração em texto puro.",
                },
                {
                  label: "Foco técnico claro logo nas primeiras linhas.",
                  text: "Resuma seu domínio e stack principal com objetividade (“seis anos desenvolvendo APIs em TypeScript e aplicações React para pagamentos e e-commerce”) sem empilhar dezenas de termos desconexos.",
                },
                {
                  label: "Uma página até cerca de oito anos de experiência.",
                  text: "Um modelo enxuto como o Compact ajuda a priorizar sistemas relevantes em produção. Perfis sêniores e staff com histórico amplo podem usar duas páginas em coluna única sem perda de leitura.",
                },
              ],
            },
          ],
        },
        {
          id: "palavras-chave-tecnicas-em-buscadores",
          heading: "Por que palavras-chave técnicas confundem comparadores simples",
          blocks: [
            {
              type: "paragraph",
              text: "O vocabulário de desenvolvimento mistura siglas curtas, pontuação especial e apelidos que comparadores ingênuos tratam mal. Conhecer esses pontos evita falhas silenciosas na busca:",
            },
            {
              type: "table",
              caption: "Armadilhas de termos técnicos e como escrever de forma limpa",
              headers: [
                "Armadilha técnica",
                "O que quebra em buscas simples",
                "Como escrever no currículo",
              ],
              rows: [
                [
                  "Java vs. JavaScript; SQL vs. NoSQL",
                  "Busca por trecho confunde JavaScript com Java ou NoSQL com SQL.",
                  "Liste linguagens e bancos separadamente com nomes completos.",
                ],
                [
                  "Tokens com pontuação: C++, C#, .NET, Node.js, CI/CD",
                  "Leitores ruins removem símbolos e transformam C# em “C” ou quebram Node.js.",
                  "Use a grafia padrão (“Node.js”, “C#”, “.NET”, “CI/CD”) sem ícones nem separadores decorativos.",
                ],
                [
                  "Sinônimos e hierarquia: k8s → Kubernetes, PostgreSQL → SQL",
                  "A vaga pede “Kubernetes” e o currículo só tem “k8s”, ou pede “SQL” e você citou só “PostgreSQL”.",
                  "Escreva o nome completo ao menos uma vez (“Kubernetes”, “PostgreSQL (SQL)”) quando corresponder à sua prática.",
                ],
                [
                  "Termos ambíguos: Go, R, Swift, Spring",
                  "Palavras curtas podem se perder fora de contexto técnico.",
                  "Use “Go (Golang)” ou o nome do framework (“Spring Boot”) tanto nas habilidades quanto nas experiências.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "proof",
              title: "Como o verificador do CV Sapiens trata termos técnicos",
              text: "O motor de compatibilidade com a vaga do CV Sapiens protege tokens como C++, C#, .NET, Node.js e CI/CD antes de comparar palavras, respeita limites de palavra inteira para que Java nunca bata com JavaScript e reconhece sinônimos técnicos como k8s → Kubernetes e PostgreSQL → SQL.",
            },
          ],
        },
        {
          id: "transformando-chamados-em-resultados",
          heading: "Transformando tarefas de sprint em resultados mensuráveis de engenharia",
          blocks: [
            {
              type: "paragraph",
              text: "Muitos currículos técnicos parecem uma lista de cards do Jira: “Atuei no serviço de checkout”, “Corrigi bugs em React”, “Escrevi testes”. Sem contexto, quem entrevista não enxerga escala nem responsabilidade. Mostre o que você construiu, a tecnologia usada e o efeito real:",
            },
            {
              type: "beforeAfter",
              context: "Tópico de backend e desempenho",
              before:
                "Atuei no backend de checkout e ajudei a melhorar o desempenho das páginas de produto com cache.",
              after:
                "Construí a API de checkout em TypeScript e Node.js para 40.000 pedidos por dia com 99,95% de disponibilidade e reduzi o tempo de carregamento de páginas de produto em 35% com renderização no servidor e cache em Redis.",
              why: "Substitui verbos vagos (“Atuei”, “ajudei”) por autoria direta, stack explícito (TypeScript, Node.js, Redis) e indicadores concretos de produção.",
            },
            {
              type: "beforeAfter",
              context: "Tópico de testes automatizados e ferramentas internas",
              before:
                "Escrevi testes automatizados para o frontend e ajudei o financeiro com scripts mensais de cobrança.",
              after:
                "Ampliei a cobertura de testes automatizados de 45% para 80%, reduzindo regressões em produção pela metade, e automatizei exportações mensais de faturamento economizando dois dias inteiros por mês do time financeiro.",
              why: "Conecta qualidade de engenharia (evolução da cobertura) a impacto operacional mensurável.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Dois escudos em pixel art mostram a cobertura de testes passando de 45% para 80%. O escudo maior bloqueia os bugs.",
              caption:
                "O ganho foi de 35 pontos percentuais. Neste exemplo, o efeito para a equipe fica claro quando você acrescenta que as regressões em produção caíram pela metade.",
            },
          ],
        },
        {
          id: "projetos-open-source-e-formacao",
          heading: "Como organizar projetos, open source e formação acadêmica",
          blocks: [
            {
              type: "list",
              items: [
                {
                  label: "Ordene as seções pela evidência mais forte.",
                  text: "Com dois anos ou mais em produção, mantenha Experiência Profissional logo após o Resumo e deixe Formação e Projetos abaixo. Quem está começando ou em transição pode destacar Projetos antes da formação.",
                },
                {
                  label: "Descreva projetos como software real, não exercício pronto.",
                  text: "Coloque a URL visível do repositório, explique o problema técnico resolvido e deixe de fora clones básicos de curso.",
                },
                {
                  label: "Mantenha a lista de habilidades focada.",
                  text: "Entre 6 e 15 tecnologias que você consegue defender em uma entrevista técnica valem mais do que uma grade com 35 ferramentas tocadas rapidamente anos atrás.",
                },
              ],
            },
          ],
        },
        {
          id: "exemplo-comentado-engenheiro-de-software",
          heading: "Estrutura comentada de currículo de engenheiro de software",
          blocks: [
            {
              type: "paragraph",
              text: "Veja abaixo um recorte do nosso exemplo de Engenheiro de Software no modelo Compact em coluna única. Repare que todas as habilidades principais aparecem sustentadas por entregas reais na experiência:",
            },
            {
              type: "walkthrough",
              title: "Engenheiro de software — modelo Compact em coluna única",
              candidateName: "Emily Carter",
              roleLine: "Engenheira de Software",
              locationLine: "Austin, TX | linkedin.com/in/emilycarter | github.com/emilycarter",
              templateId: "compact",
              summary:
                "Engenheira de software com seis anos de experiência no desenvolvimento de aplicações web e APIs para times de e-commerce e pagamentos. Foco em serviços confiáveis em TypeScript, interfaces rápidas e revisões de código pragmáticas.",
              experienceHeading: "Experiência Profissional",
              experienceRole: "Engenheira de Software",
              experienceOrg: "Brightcart — Austin, TX",
              experienceDates: "mar/2022 – atual",
              bullets: [
                "Construiu a API de checkout em TypeScript e Node.js, processando 40.000 pedidos por dia com 99,95% de disponibilidade.",
                "Reduziu o tempo de carregamento das páginas de produto em 35% ao mover a renderização do catálogo para o servidor e adicionar cache em Redis.",
                "Mentorou duas pessoas desenvolvedoras júniores e revisou mais de 15 pull requests por semana em quatro serviços.",
              ],
              skillsHeading: "Principais Habilidades",
              skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
              note: "Links visíveis em texto, datas em linha única e stack coerente com os tópicos — estrutura que passa nas seis verificações de leitura por ATS.",
              exampleId: "softwareEngineer",
            },
          ],
        },
        {
          id: "escolhendo-modelo-e-testando-compatibilidade",
          heading: "Escolhendo o modelo e testando a compatibilidade antes de enviar",
          blocks: [
            {
              type: "paragraph",
              text: "Para a maioria das vagas de engenharia no Brasil e no exterior, modelos de coluna única como Compact, Modern ou Index garantem ordem linear de leitura e bom espaço para links do GitHub e métricas. Se você prefere barra lateral em uma página, o modelo Split passa nas seis verificações de CI em tamanhos usuais (10–14 pt; o CI sinaliza corte pontual apenas no tamanho extremo de 18 pt).",
            },
            {
              type: "paragraph",
              text: "Antes de enviar o PDF, cole seu texto e a descrição da vaga no verificador gratuito de compatibilidade do CV Sapiens para conferir correspondências exatas e sinônimos, e baixe seu PDF ou TXT grátis no editor público sem precisar de conta para começar.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Currículo de engenheiro de software deve ter uma ou duas páginas?",
          answer:
            "Uma página costuma funcionar melhor até cerca de oito anos de experiência, pois mantém o foco nos sistemas mais relevantes. Profissionais sêniores ou staff com vários anos de arquitetura podem usar duas páginas limpas em coluna única.",
        },
        {
          question: "Vale colocar barras de progresso ou estrelas nas linguagens de programação?",
          answer:
            "Não. Gráficos de nível (“TypeScript: 4 de 5 bolinhas”) são subjetivos para avaliadores técnicos e não são lidos por sistemas ATS. Mostrar a tecnologia aplicada em tópicos reais de produção comunica muito melhor sua senioridade.",
        },
        {
          question: "Como colocar o GitHub no currículo sem quebrar a leitura por ATS?",
          answer:
            "Escreva a URL legível no cabeçalho (por exemplo, github.com/seu-usuario) em vez de esconder o link apenas em um ícone. Manter a URL visível garante que leitores em texto puro capturem o endereço.",
        },
        {
          question: "Devo listar uma linguagem que só usei em um curso rápido?",
          answer:
            "Melhor deixar de fora. Entrevistadores técnicos costumam escolher qualquer item da seção de habilidades para aprofundar perguntas de arquitetura e depuração.",
        },
      ],
    },
    es: {
      slug: "curriculum-ingeniero-de-software-ats-ejemplos",
      title: "Currículum de ingeniero de software: estructura, palabras clave y ejemplo real",
      description:
        "Cómo redactar un currículum de ingeniero de software claro para ATS y reclutadores: stack técnico, enlaces a GitHub, logros medibles y un ejemplo completo.",
      excerpt:
        "Los currículums técnicos suelen fallar por descripciones genéricas de tareas, enlaces a GitHub ocultos en iconos o listas infladas de 40 herramientas. Aquí tienes una guía práctica con ejemplo real.",
      readingTimeMinutes: 9,
      keywords: [
        "currículum ingeniero de software",
        "currículum desarrollador ats",
        "currículum programador en inglés remoto",
        "cómo poner github en el currículum",
      ],
      keyTakeaways: [
        "Muestra las URLs de GitHub y LinkedIn como texto visible para que sobrevivan a los lectores ATS y a revisiones impresas.",
        "Respalda cada tecnología clave dentro de un logro de experiencia en lugar de depender solo de un bloque suelto de habilidades.",
        "Expresa resultados reales en producción (volumen, latencia, cobertura de pruebas, tiempo ahorrado) en lugar de copiar tareas de un tablero.",
      ],
      sections: [
        {
          id: "que-revisan-primero-reclutadores-y-ats",
          heading: "Qué revisan primero los reclutadores técnicos y los sistemas ATS",
          blocks: [
            {
              type: "paragraph",
              text: "Un currículum de ingeniería de software pasa por dos lecturas distintas: primero el ATS y selección comprueban stack técnico, nivel y encaje con la oferta; después, el responsable de ingeniería evalúa escala en producción, criterio técnico y autonomía. Una estructura clara responde a ambos sin convertirse en un bloque saturado de siglas.",
            },
            {
              type: "list",
              items: [
                {
                  label: "URLs visibles de GitHub, LinkedIn y portafolio.",
                  text: "Incluye la dirección legible (por ejemplo, github.com/emilycarter) en el encabezado de contacto. Los enlaces ocultos solo en iconos desaparecen al extraer texto plano.",
                },
                {
                  label: "Enfoque técnico claro en las primeras líneas.",
                  text: "Resume tu especialidad y stack principal con sobriedad (“seis años desarrollando APIs en TypeScript y aplicaciones React para comercio electrónico y pagos”) en lugar de acumular términos inconexos.",
                },
                {
                  label: "Una página hasta unos ocho años de experiencia.",
                  text: "Una plantilla compacta como Compact obliga a priorizar los sistemas más relevantes. Perfiles sénior o staff con amplia trayectoria pueden usar dos páginas limpias en una sola columna.",
                },
              ],
            },
          ],
        },
        {
          id: "palabras-clave-tecnicas-y-falsos-positivos",
          heading: "Por qué las palabras clave técnicas confunden a los comparadores simples",
          blocks: [
            {
              type: "paragraph",
              text: "El vocabulario técnico combina nombres breves, símbolos y abreviaturas que los buscadores simples interpretan mal. Tener en cuenta estos detalles evita pérdidas innecesarias:",
            },
            {
              type: "table",
              caption: "Errores habituales de términos técnicos y cómo redactarlos bien",
              headers: [
                "Trampa técnica",
                "Qué falla en búsquedas simples",
                "Buena práctica en el currículum",
              ],
              rows: [
                [
                  "Java frente a JavaScript; SQL frente a NoSQL",
                  "La búsqueda por subcadenas confunde JavaScript con Java o NoSQL con SQL.",
                  "Enumera cada lenguaje y base de datos por separado con su nombre completo.",
                ],
                [
                  "Términos con símbolos: C++, C#, .NET, Node.js, CI/CD",
                  "Algunos lectores eliminan la puntuación y convierten C# en “C” o rompen Node.js.",
                  "Escribe las formas estándar (“Node.js”, “C#”, “.NET”, “CI/CD”) sin adornos ni iconos intercalados.",
                ],
                [
                  "Sinónimos y relaciones: k8s → Kubernetes, PostgreSQL → SQL",
                  "La oferta pide “Kubernetes” y tu texto solo dice “k8s”, o busca “SQL” y solo pusiste “PostgreSQL”.",
                  "Escribe el nombre completo al menos una vez (“Kubernetes”, “PostgreSQL (SQL)”) cuando corresponda a tu trabajo.",
                ],
                [
                  "Nombres cortos ambiguos: Go, R, Swift, Spring",
                  "Pueden confundirse con palabras comunes si faltan referencias técnicas.",
                  "Indica “Go (Golang)” o el framework concreto (“Spring Boot”) tanto en habilidades como en experiencia.",
                ],
              ],
            },
            {
              type: "callout",
              tone: "proof",
              title: "Cómo trata los términos técnicos el comprobador de CV Sapiens",
              text: "El motor de encaje con la oferta de CV Sapiens protege tokens como C++, C#, .NET, Node.js y CI/CD antes de comparar, exige coincidencias de palabra completa para no confundir Java con JavaScript y reconoce alias técnicos como k8s → Kubernetes y PostgreSQL → SQL.",
            },
          ],
        },
        {
          id: "de-tareas-de-sprint-a-logros-de-ingenieria",
          heading: "Cómo convertir tareas rutinarias en logros medibles de ingeniería",
          blocks: [
            {
              type: "paragraph",
              text: "Muchos currículums de desarrollo parecen un listado de tareas de Jira: “Trabajé en el servicio de pagos”, “Arreglé errores en React”, “Escribí pruebas”. Con esa redacción es imposible medir alcance o complejidad. Conecta cada punto con lo que construiste, las herramientas utilizadas y el resultado en producción:",
            },
            {
              type: "beforeAfter",
              context: "Logro de backend y rendimiento",
              before:
                "Trabajé en el servicio de pagos y ayudé a mejorar el rendimiento de las páginas de producto con caché.",
              after:
                "Desarrollé la API de pagos en TypeScript y Node.js para 40.000 pedidos diarios con 99,95% de disponibilidad y reduje un 35% el tiempo de carga del catálogo al trasladar el renderizado al servidor y añadir caché en Redis.",
              why: "Cambia fórmulas vagas (“Trabajé en”, “ayudé”) por responsabilidad directa, stack explícito (TypeScript, Node.js, Redis) y métricas reales de producción.",
            },
            {
              type: "beforeAfter",
              context: "Logro de pruebas automatizadas y herramientas internas",
              before:
                "Escribí pruebas automatizadas para el frontend y apoyé al equipo de finanzas con scripts mensuales.",
              after:
                "Amplié la cobertura de pruebas automatizadas del 45% al 80%, reduciendo a la mitad las regresiones en producción, y automaticé las exportaciones mensuales de facturación ahorrando dos jornadas al mes al equipo financiero.",
              why: "Muestra rigor técnico (salto de cobertura) unido a un ahorro operativo concreto.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Dos escudos pixelados muestran cómo la cobertura de pruebas pasa del 45 % al 80 %. El escudo mayor bloquea los errores.",
              caption:
                "El aumento fue de 35 puntos porcentuales. En este ejemplo, el impacto para el equipo queda claro al añadir que las regresiones en producción se redujeron a la mitad.",
            },
          ],
        },
        {
          id: "proyectos-open-source-y-formacion",
          heading: "Cómo presentar proyectos, código abierto y formación",
          blocks: [
            {
              type: "list",
              items: [
                {
                  label: "Ordena las secciones según tu prueba más sólida.",
                  text: "Con dos o más años en producción, coloca Experiencia Laboral justo debajo del Perfil Profesional y deja Formación y Proyectos después. Si empiezas tu carrera, coloca Proyectos destacados antes de la formación.",
                },
                {
                  label: "Describe proyectos como software real, no ejercicios de tutorial.",
                  text: "Añade la URL visible del repositorio, explica el problema técnico resuelto y descarta clones básicos de clase.",
                },
                {
                  label: "Mantén una lista enfocada de habilidades.",
                  text: "Entre 6 y 15 tecnologías que puedas defender en una entrevista técnica valen mucho más que un bloque de 35 herramientas vistas de pasada.",
                },
              ],
            },
          ],
        },
        {
          id: "ejemplo-comentado-ingeniero-de-software",
          heading: "Recorrido por un currículum completo de ingeniero de software",
          blocks: [
            {
              type: "paragraph",
              text: "Aquí tienes una vista sintetizada de nuestro ejemplo de Ingeniero de Software en la plantilla Compact de una sola columna. Fíjate en que cada habilidad del final cuenta con respaldo directo en los logros de experiencia:",
            },
            {
              type: "walkthrough",
              title: "Ingeniero de software — plantilla Compact de una columna",
              candidateName: "Emily Carter",
              roleLine: "Ingeniera de Software",
              locationLine: "Austin, TX | linkedin.com/in/emilycarter | github.com/emilycarter",
              templateId: "compact",
              summary:
                "Ingeniera de software con seis años de experiencia creando aplicaciones web y APIs para equipos de comercio electrónico y pagos. Enfocada en servicios fiables en TypeScript, interfaces rápidas y revisiones de código pragmáticas.",
              experienceHeading: "Experiencia Laboral",
              experienceRole: "Ingeniera de Software",
              experienceOrg: "Brightcart — Austin, TX",
              experienceDates: "mar. 2022 – actualidad",
              bullets: [
                "Desarrolló la API de pagos en TypeScript y Node.js, procesando 40.000 pedidos al día con un 99,95% de disponibilidad.",
                "Redujo en un 35% el tiempo de carga de las páginas de producto al mover el renderizado al servidor y añadir caché en Redis.",
                "Acompañó a dos desarrolladores júnior y revisó más de 15 pull requests por semana en cuatro servicios.",
              ],
              skillsHeading: "Habilidades Clave",
              skills: ["TypeScript", "React", "Node.js", "PostgreSQL", "AWS", "Docker"],
              note: "URLs visibles en texto, fechas en una línea y stack coherente con la experiencia: supera los seis controles de lectura por ATS en CI.",
              exampleId: "softwareEngineer",
            },
          ],
        },
        {
          id: "elegir-plantilla-y-comprobar-encaje",
          heading: "Elegir plantilla y comprobar el encaje antes de enviar tu candidatura",
          blocks: [
            {
              type: "paragraph",
              text: "Para la mayoría de puestos técnicos, plantillas de una sola columna como Compact, Modern o Index ofrecen un orden de lectura limpio y espacio cómodo para enlaces a GitHub y métricas. Si prefieres dos columnas en una página, Split supera los seis controles de CI en tamaños estándar (10–14 pt; el CI solo advierte recortes puntuales en tamaños extremos de 18 pt).",
            },
            {
              type: "paragraph",
              text: "Antes de subir el archivo, pega tu borrador y la oferta en el comprobador gratuito de CV Sapiens para verificar coincidencias exactas y sinónimos, y descarga tu PDF o TXT gratis en el editor público sin cuenta previa.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Un currículum de ingeniero de software debe ocupar una o dos páginas?",
          answer:
            "Una página funciona muy bien hasta unos ocho años de experiencia porque concentra la atención en tus sistemas recientes. Con mayor trayectoria o responsabilidades de arquitectura transversal, dos páginas limpias en una sola columna son habituales.",
        },
        {
          question: "¿Conviene añadir barras de nivel o estrellas junto a los lenguajes?",
          answer:
            "No. Las barras visuales (“TypeScript: 4 de 5 puntos”) resultan subjetivas para perfiles técnicos e invisibles para lectores en texto plano. Demostrar el lenguaje en logros reales de producción comunica mucho mejor tu nivel.",
        },
        {
          question: "¿Cómo incluir GitHub para que los sistemas ATS no pierdan el enlace?",
          answer:
            "Escribe la dirección legible en el encabezado (por ejemplo, github.com/tu-usuario) en lugar de esconderla detrás de un icono. Mantener la URL visible supera sin problema las comprobaciones de lectura.",
        },
        {
          question: "¿Debo incluir una tecnología que solo probé en un tutorial?",
          answer:
            "Mejor omitirla. En entrevistas técnicas suelen elegir cualquier herramienta de tu lista para plantear preguntas de diseño o depuración.",
        },
      ],
    },
  },
};
