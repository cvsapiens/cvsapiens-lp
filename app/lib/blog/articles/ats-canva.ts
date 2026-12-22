import type { BlogArticleRecord } from "../types";

const illustration = {
  src: "/blog/resume-reading-order.jpg",
  width: 1280,
  height: 720,
};

export const atsCanvaArticle: BlogArticleRecord = {
  id: "ats-pdf-parseability-canva",
  category: "ats-parsing",
  publishedAt: "2026-12-21",
  updatedAt: "2026-12-21",
  relatedTemplateIds: [
    "classic",
    "modern",
    "compact",
    "slant",
    "banner",
    "sidebar",
  ],
  relatedExampleIds: [
    "softwareEngineer",
    "nurse",
    "administrativeAssistant",
  ],
  relatedArticleIds: [
    "tailor-resume-to-job-description",
    "software-engineer-resume-guide",
  ],
  primaryExampleId: "softwareEngineer",
  locales: {
    en: {
      slug: "why-ats-parsers-misread-canva-resumes",
      title: "Why ATS parsers misread Canva resumes (and how to test your PDF)",
      description:
        "Learn what ATS parsers like Greenhouse, Workday and Gupy actually extract from PDFs, why Canva layouts break, and 6 checks to verify your resume text.",
      excerpt:
        "Design-first PDFs often look crisp on screen while feeding garbled text into Greenhouse, Workday or Gupy. Here is what hiring software actually extracts and six checks you can run before applying.",
      readingTimeMinutes: 8,
      keywords: [
        "canva resume ats",
        "is canva resume ats friendly",
        "ats pdf parser",
        "how to test if resume is ats readable",
        "single column vs two column resume ats",
      ],
      keyTakeaways: [
        "ATS software parses, indexes and ranks text; knockout questions and recruiters make rejection decisions.",
        "Canva exports often fail because of floating text boxes, wide letter tracking, hidden icon URLs or large file sizes.",
        "Six concrete checks—from full text round-trip to 2.5 MB size limits—catch parsing problems before you upload.",
      ],
      sections: [
        {
          id: "what-an-ats-actually-does",
          heading: "What an ATS actually does (and three myths to ignore)",
          blocks: [
            {
              type: "paragraph",
              text: "An Applicant Tracking System (ATS) is a recruiting database. When you upload a resume to platforms like Greenhouse, Workday, Lever or Gupy, a parser reads the text inside your file and tries to populate structured profile fields: name, contact details, job titles, employers, dates, education and skills. Recruiters then search, filter and review candidates inside that workspace.",
            },
            {
              type: "paragraph",
              text: "A lot of resume advice online relies on fear instead of vendor documentation. Before you rebuild your resume, separate how these systems work from three common claims that do not hold up:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Myth: “75% of resumes are rejected by bots.”",
                  text: "That figure traces back to a 2012 sales pitch with no published study behind it. In Greenhouse, for example, Talent Matching groups applicants into relevance tiers and explicitly does not auto-reject resumes; automatic rejection happens through application knockout questions (such as work authorization or required licenses) or employer-set filters.",
                },
                {
                  label: "Myth: “Every ATS gives your resume a 0–100% score.”",
                  text: "No major ATS exposes a universal percentage score. Commercial resume scanners invent their own weighted keyword heuristics, which disagree from tool to tool and tempt job seekers into stuffing keywords. Workday HiredScore grades against basic and preferred qualifications, and Greenhouse matches against role requirements rather than a single magic number.",
                },
                {
                  label: "Myth: “ATS parsers cannot read PDF files.”",
                  text: "Modern parsers read PDFs cleanly when the PDF contains a proper text layer in a logical reading order. Problems appear when a design tool exports text as flattened graphics, overlapping text frames or broken character encodings.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "What your PDF actually needs to do",
              text: "Your resume file is not trying to outsmart a secret bot. Its job is to hand parsers, keyword search and recruiters complete, readable text where every employer, date range, link and skill lands in the right place.",
            },
          ],
        },
        {
          id: "why-canva-layouts-break",
          heading: "Why Canva and graphic PDFs break text extraction",
          blocks: [
            {
              type: "paragraph",
              text: "Canva is built for posters, slides and social graphics, not structured documents. Every heading, date, bullet and icon sits inside an independent canvas frame placed by visual coordinates. When exported to PDF, the underlying text stream often reflects the order in which frames were drawn or edited rather than how a person reads the page.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "An arrow jumps between two resume columns. A second arrow follows one column straight down.",
              caption:
                "Paste your PDF into a plain text editor. Check that each job title still sits next to the right employer and dates.",
            },
            {
              type: "list",
              items: [
                {
                  label: "Floating text boxes scramble reading order.",
                  text: "If you duplicate a date box or move a skill list late in your edit, the PDF content stream can output dates or sidebar labels in the middle of an unrelated job description.",
                },
                {
                  label: "Wide letter tracking splits headings into single letters.",
                  text: "Stylized uppercase headings with wide letter spacing often extract as “E D U C A T I O N” or “E X P E R I E N C E”. When a parser looks for a section title, spaced letters do not match, so everything beneath them can be misfiled.",
                },
                {
                  label: "Font ligatures and icon fonts produce unreadable glyphs.",
                  text: "Decorative fonts can export “fi” or “fl” as single ligature code points (U+FB00–FB06) or drop replacement characters where bullets and contact icons appear. Words like “profile” or “workflow” break silently during keyword search.",
                },
                {
                  label: "Links hidden behind icons disappear from plain text.",
                  text: "Linking a small LinkedIn or GitHub icon without printing the readable URL leaves a clickable annotation that plain-text parsers ignore completely.",
                },
                {
                  label: "Heavy graphics push files past portal limits.",
                  text: "Embedded high-resolution headshots, vector textures and multiple font subsets can push a one-page resume past Greenhouse’s 2.5 MB parsing cap. When parsing fails because of size, the file may attach without populating searchable fields.",
                },
              ],
            },
            {
              type: "beforeAfter",
              context: "What a plain-text parser sees when extracting a decorative multi-box PDF versus a structured PDF",
              before:
                "W O R K  E X P E R I E N C E\n2021 –\nBrightcart  S K I L L S  Python  React\nPresent  Built checkout API handling 40,000 orders\n[LinkedIn icon — no URL text]",
              after:
                "WORK EXPERIENCE\nSoftware Engineer — Brightcart | Mar 2022 – Present\n• Built the checkout API in TypeScript and Node.js, handling 40,000 orders a day with 99.95% uptime.\nContact: linkedin.com/in/emilycarter | github.com/emilycarter",
              why: "Clean heading tracking keeps section names intact, single-line dates stay tied to the employer, skills remain separated from job bullets and visible URLs survive plain-text extraction.",
            },
          ],
        },
        {
          id: "single-column-vs-two-column",
          heading: "Single-column vs. two-column resumes: the honest tradeoff",
          blocks: [
            {
              type: "paragraph",
              text: "Two-column resumes are not automatically broken, and single-column resumes are not a guarantee on their own. The real difference shows up when a resume spans more than one page or goes through a simpler stream-order parser.",
            },
            {
              type: "paragraph",
              text: "A PDF stores text page by page. On a two-page sidebar layout, if your Experience section continues onto page 2, the text of page 1’s sidebar often sits between the end of page 1’s experience and the continuation on page 2. Enterprise parsers such as Textkernel detect and reconstruct columns per page, while simpler stream-order parsers read straight through and can misfile the top of page 2 under the last sidebar heading.",
            },
            {
              type: "table",
              caption: "Practical comparison of single-column and two-column resume layouts",
              headers: [
                "Factor",
                "Single-column layout",
                "Two-column / sidebar layout",
              ],
              rows: [
                [
                  "Reading order on 1 page",
                  "Linear from top to bottom in both visual and stream order",
                  "Clean when kept to 1 page and headings stay distinct",
                ],
                [
                  "Reading order across 2+ pages",
                  "Sections remain uninterrupted across page breaks",
                  "Side column can sit between split sections in stream-order parsers",
                ],
                [
                  "Strict portals (e.g. Gupy, legacy portals)",
                  "Recommended by Gupy alongside DOCX and clear headings",
                  "Higher risk of prefilled fields needing manual fixes after upload",
                ],
                [
                  "Best CV Sapiens templates",
                  "Classic, Modern, Compact, Slant, Banner (16 single-column options)",
                  "Sidebar, Split, Duo, Contrast, Diagonal, Spine (6 sidebar options)",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Applying through Gupy or portals that prefill a profile",
              text: "Gupy parses uploaded PDF or DOCX files to prefill your profile fields and notes itself that parsing is not 100% accurate. Always review the prefilled Experience and Skills fields after uploading, and prefer a single-column layout when applying to high-volume corporate portals.",
            },
          ],
        },
        {
          id: "six-checks-for-your-pdf",
          heading: "Six checks you can run on your own resume PDF today",
          blocks: [
            {
              type: "paragraph",
              text: "You do not need to guess whether your PDF extracts cleanly. Open your exported resume in a desktop PDF viewer, select all text (Ctrl+A / Cmd+A), paste it into a plain text editor, and run through these six checks:",
            },
            {
              type: "checklist",
              title: "Manual and automated PDF parseability checklist",
              items: [
                {
                  label: "1. Full text round-trip (roundTrip)",
                  detail: "Every word from your resume appears in the pasted plain text—nothing trapped inside raster graphics, skill charts or header images.",
                },
                {
                  label: "2. Clean characters and normal letter spacing (glyphs)",
                  detail: "No garbled symbols, missing boxes, fused ligatures (fi/fl breaking words) or headings split into individual letters like “E D U C A T I O N”.",
                },
                {
                  label: "3. Dates stay on one line (datesOnOneLine)",
                  detail: "Each role’s date range (“Mar 2022 – Present”) stays on a single unbroken line so parsers can compute tenure without dropping the end year.",
                },
                {
                  label: "4. Visible URLs as plain text (visibleUrls)",
                  detail: "Your LinkedIn, GitHub or portfolio address appears as readable text in the document, not only as a hidden hyperlink behind an icon or the word “LinkedIn”.",
                },
                {
                  label: "5. File size at or below 2.5 MB (fileSize)",
                  detail: "Keep the exported PDF lean and under 2.5 MB so portals like Greenhouse parse it instead of skipping text extraction.",
                },
                {
                  label: "6. No repeated headers or footers (repeatedText)",
                  detail: "Avoid putting your name, email or page banner inside a repeating running header/footer on every page, where parsers either ignore contact info or splice it into mid-sentence bullets.",
                },
              ],
            },
          ],
        },
        {
          id: "how-cv-sapiens-tests-templates",
          heading: "How CV Sapiens tests all 22 templates in CI before you export",
          blocks: [
            {
              type: "paragraph",
              text: "Rather than slapping an “ATS-friendly” badge on templates without testing them, CV Sapiens renders all 22 resume templates headlessly to PDF in continuous integration across their bundled fonts and all three document languages (English, Brazilian Portuguese and Spanish). Each generated PDF is extracted back with pdf.js and verified against the exact six checks above.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Concrete engineering safeguards—plus honest design caveats",
              text: "Every CV Sapiens template disables automatic word hyphenation and caps heading letter spacing at 0.06 em so headings never split into spaced letters during extraction. We also test design options and document the exact edge cases our test suite catches:",
              bullets: [
                "Turning off visible URL text for contact or portfolio links fails the visibleUrls check across templates—keep link text visible when applying online.",
                "In Timeline, raising body text to 13 pt or above wraps date ranges onto two lines; keep Timeline at 10–12 pt.",
                "In Editorial, Modern and Split, setting an extreme 18 pt body size can clip isolated words; standard 10–14 pt sizing passes all six checks.",
              ],
            },
            {
              type: "paragraph",
              text: "All 22 templates are available on the Free plan with free PDF and TXT export—no account required to start drafting in the public builder and no credit card needed. If a portal specifically asks for Microsoft Word format, paid plans (including the non-renewing $9.90 5-Day Pass) add DOCX export alongside application kits and tailoring suggestions.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Are Canva resumes automatically rejected by ATS software?",
          answer:
            "No ATS automatically rejects a file simply because it was made in Canva. The issue is mechanical: many Canva templates rely on floating text boxes, wide letter spacing, icons hiding URLs or large embedded graphics that scramble text extraction or prevent profile fields from populating cleanly.",
        },
        {
          question: "Should I upload a PDF or a DOCX file when applying?",
          answer:
            "A structured text-layer PDF works reliably on modern systems like Greenhouse, Lever and Workday while preserving your exact layout. If a portal explicitly asks for Word format—or on platforms like Gupy that note DOCX parses slightly more reliably—upload a clean DOCX and still check the prefilled profile fields.",
        },
        {
          question: "Does a single-column resume work better than a two-column resume?",
          answer:
            "A single-column layout is the safest default, especially for two-page resumes or strict portals, because visual order and PDF text-stream order always match. A two-column layout can still parse cleanly on one page when built with real text layers and tested for readable text extraction.",
        },
        {
          question: "How can I check my current resume before sending it?",
          answer:
            "First copy and paste all text from your PDF into a plain text file to confirm every word, date and URL extracts in order. Then run your text and a real job description through CV Sapiens’s free Job Match checker to verify how your wording aligns with the posting’s requirements.",
        },
      ],
    },
    "pt-BR": {
      slug: "por-que-ats-le-errado-curriculo-canva-pdf",
      title: "Por que sistemas ATS leem errado currículos do Canva (e como testar o PDF)",
      description:
        "Entenda o que sistemas ATS como Gupy, Greenhouse e Workday extraem de um PDF, por que modelos do Canva falham e 6 verificações para testar seu currículo.",
      excerpt:
        "PDFs montados em ferramentas gráficas parecem organizados na tela, mas podem entregar texto embaralhado para Gupy, Greenhouse ou Workday. Veja o que os leitores extraem e seis verificações práticas.",
      readingTimeMinutes: 8,
      keywords: [
        "currículo canva ats",
        "currículo ats pdf",
        "como fazer currículo para gupy",
        "currículo coluna única ou duas colunas",
        "testar leitura por ats",
      ],
      keyTakeaways: [
        "Sistemas ATS extraem texto, organizam campos e ordenam candidaturas; eliminações automáticas vêm de perguntas eliminatórias e filtros da empresa.",
        "PDFs do Canva costumam falhar por caixas de texto soltas, espaçamento exagerado entre letras, links escondidos em ícones e arquivos pesados.",
        "Seis verificações objetivas permitem testar se 100% do seu texto, datas e URLs sobrevivem à extração antes de enviar.",
      ],
      sections: [
        {
          id: "o-que-o-ats-realmente-faz",
          heading: "O que um sistema ATS realmente faz (e três mitos para ignorar)",
          blocks: [
            {
              type: "paragraph",
              text: "Um ATS (Applicant Tracking System) é o software que empresas usam para receber, organizar e pesquisar candidaturas. Quando você envia um currículo na Gupy, no Greenhouse, no Workday ou no Lever, um leitor extrai o texto do arquivo para preencher campos estruturados: contato, cargos, empresas, datas, formação e habilidades.",
            },
            {
              type: "paragraph",
              text: "Grande parte das dicas sobre ATS na internet usa medo em vez de documentação real. Antes de refazer seu currículo, vale separar fatos de três mitos comuns:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Mito: “75% dos currículos são descartados por robôs.”",
                  text: "Esse número nasceu em um material comercial de 2012, sem estudo público que o sustente. Na prática, ferramentas como Greenhouse e Gupy usam o texto extraído para classificar ou ordenar perfis; a eliminação automática ocorre por perguntas eliminatórias do formulário ou critérios obrigatórios definidos pela empresa.",
                },
                {
                  label: "Mito: “O ATS dá uma nota única de 0 a 100% para o seu currículo.”",
                  text: "Nenhum ATS principal exibe uma nota percentual universal. Essas pontuações são heurísticas de palavras-chave criadas por verificadores comerciais, que divergem entre si e incentivam o excesso artificial de termos.",
                },
                {
                  label: "Mito: “Sistemas ATS não conseguem ler PDF.”",
                  text: "Leitores modernos extraem PDF perfeitamente quando o arquivo tem camada real de texto e ordem lógica de leitura. O problema surge quando ferramentas gráficas exportam texto como imagem, caixas sobrepostas ou fontes com mapeamento quebrado.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "O papel real do seu arquivo PDF",
              text: "Você não precisa enganar nenhum algoritmo secreto. Seu arquivo só precisa entregar texto completo, limpo e na ordem certa para que buscadores internos e recrutadores encontrem suas experiências, datas, links e competências sem ruído.",
            },
          ],
        },
        {
          id: "por-que-modelos-do-canva-falham",
          heading: "Por que currículos do Canva e PDFs gráficos quebram na extração",
          blocks: [
            {
              type: "paragraph",
              text: "O Canva foi projetado para peças gráficas e apresentações, não para documentos estruturados. Cada título, data, barra de nível e ícone fica em uma caixa posicionada por coordenadas na tela. Na exportação para PDF, o fluxo interno de texto frequentemente segue a ordem em que você criou ou moveu cada caixa, não a ordem visual de leitura.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Uma seta salta entre duas colunas do currículo. Na versão de uma coluna, a seta segue direto para baixo.",
              caption:
                "Cole o texto do PDF em um editor de texto simples. Confira se cada cargo continua junto da empresa e das datas correspondentes.",
            },
            {
              type: "list",
              items: [
                {
                  label: "Caixas soltas misturam seções e datas.",
                  text: "Ao duplicar blocos ou reposicionar colunas, o texto extraído pode jogar habilidades ou datas no meio da descrição de outra experiência.",
                },
                {
                  label: "Espaçamento largo quebra títulos em letras isoladas.",
                  text: "Títulos estilizados com letras muito separadas costumam ser extraídos como “F O R M A Ç Ã O” ou “E X P E R I Ê N C I A”. Sem reconhecer o título da seção, o leitor pode classificar todo o bloco no lugar errado.",
                },
                {
                  label: "Ligaduras tipográficas e fontes de ícones geram caracteres inválidos.",
                  text: "Certas fontes juntam pares como “fi” ou “fl” em códigos de ligadura (U+FB00–FB06) ou inserem símbolos corrompidos no lugar de marcadores, quebrando a busca por palavras comuns.",
                },
                {
                  label: "Links escondidos atrás de ícones somem do texto puro.",
                  text: "Colocar o endereço do LinkedIn ou GitHub apenas como hyperlink em um ícone faz a URL desaparecer em leitores que processam somente o texto visível.",
                },
                {
                  label: "Arquivos pesados passam do limite de leitura.",
                  text: "Fotos sem compressão, vetores decorativos e muitas fontes embutidas podem ultrapassar o limite de 2,5 MB usado por plataformas como o Greenhouse, fazendo o sistema anexar o arquivo sem extrair os campos.",
                },
              ],
            },
            {
              type: "beforeAfter",
              context: "Texto extraído de um PDF gráfico com caixas soltas comparado a um PDF estruturado",
              before:
                "E X P E R I Ê N C I A\n2022 –\nNuvemPay  H A B I L I D A D E S  SQL  Python\nAtual  Desenvolvi API de pagamentos para 40 mil pedidos\n[Ícone do LinkedIn sem texto da URL]",
              after:
                "EXPERIÊNCIA PROFISSIONAL\nEngenheiro de Software — NuvemPay | mar/2022 – atual\n• Desenvolvi a API de checkout em TypeScript e Node.js para 40.000 pedidos por dia com 99,95% de disponibilidade.\nContato: linkedin.com/in/emilycarter | github.com/emilycarter",
              why: "Títulos sem espaçamento excessivo preservam o nome da seção, datas em linha única ficam associadas ao cargo e links visíveis sobrevivem à leitura em texto puro.",
            },
          ],
        },
        {
          id: "coluna-unica-ou-duas-colunas",
          heading: "Coluna única ou duas colunas: a troca real sem exagero",
          blocks: [
            {
              type: "paragraph",
              text: "Modelos de duas colunas não falham automaticamente, assim como coluna única sozinha não resolve um PDF mal construído. A diferença prática aparece principalmente quando o currículo passa de uma página ou entra em leitores mais simples.",
            },
            {
              type: "paragraph",
              text: "O PDF armazena o texto página por página. Em um modelo com barra lateral de duas páginas, se a seção de Experiência continua na página 2, o conteúdo da barra lateral da página 1 pode aparecer no meio do caminho dentro do fluxo de texto. Leitores corporativos como o Textkernel reconstroem colunas por página, mas leitores sequenciais podem misturar o início da página 2 com o último título da coluna lateral.",
            },
            {
              type: "table",
              caption: "Comparação prática entre coluna única e duas colunas na leitura por ATS",
              headers: [
                "Critério",
                "Modelo de coluna única",
                "Modelo de duas colunas / barra lateral",
              ],
              rows: [
                [
                  "Ordem de leitura em 1 página",
                  "Linear de cima para baixo, idêntica no visual e no fluxo de texto",
                  "Limpa quando bem estruturada em 1 página com títulos claros",
                ],
                [
                  "Quebra para 2 páginas",
                  "Seções continuam sem interrupção entre páginas",
                  "A barra lateral pode ficar no meio de uma seção quebrada em leitores simples",
                ],
                [
                  "Portais rigorosos (ex.: Gupy)",
                  "Recomendado pela própria Gupy junto a títulos padrão e revisão do perfil",
                  "Maior chance de exigir ajustes manuais no preenchimento automático",
                ],
                [
                  "Modelos no CV Sapiens",
                  "Classic, Modern, Compact, Slant, Banner (16 opções de coluna única)",
                  "Sidebar, Split, Duo, Contrast, Diagonal, Spine (6 opções com barra lateral)",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Atenção especial ao se candidatar pela Gupy",
              text: "A Gupy extrai dados do PDF ou DOCX para preencher automaticamente seu perfil e informa que o preenchimento não é 100% preciso. Depois de subir o arquivo, sempre revise as abas de Experiência e Habilidades antes de concluir a candidatura.",
            },
          ],
        },
        {
          id: "seis-verificacoes-no-seu-pdf",
          heading: "Seis verificações para testar seu currículo em PDF hoje",
          blocks: [
            {
              type: "paragraph",
              text: "Você pode testar seu PDF atual em dois minutos. Abra o arquivo em um leitor de PDF no computador, selecione tudo (Ctrl+A / Cmd+A), cole em um bloco de notas simples e confira estes seis pontos:",
            },
            {
              type: "checklist",
              title: "Checklist de leitura por ATS para PDFs",
              items: [
                {
                  label: "1. Recuperação completa do texto (roundTrip)",
                  detail: "100% das palavras do currículo aparecem no texto colado, sem nada preso em imagens, gráficos de barras ou quadros decorativos.",
                },
                {
                  label: "2. Caracteres íntegros e espaçamento normal (glyphs)",
                  detail: "Nenhum símbolo quebrado, nenhuma ligadura corrompendo palavras e nenhum título quebrado em letras soltas como “H A B I L I D A D E S”.",
                },
                {
                  label: "3. Datas em uma única linha (datesOnOneLine)",
                  detail: "Cada período (“mar/2022 – atual”) aparece inteiro na mesma linha, evitando que o leitor perca o ano final ao calcular tempo de experiência.",
                },
                {
                  label: "4. URLs visíveis em texto (visibleUrls)",
                  detail: "Endereços de LinkedIn, GitHub ou portfólio aparecem escritos como texto legível, não apenas ocultos atrás de ícones.",
                },
                {
                  label: "5. Arquivo até 2,5 MB (fileSize)",
                  detail: "PDFs leves ficam abaixo do limite de 2,5 MB adotado por plataformas como o Greenhouse e evitam falhas silenciosas de importação.",
                },
                {
                  label: "6. Sem cabeçalhos ou rodapés repetidos (repeatedText)",
                  detail: "Evite repetir nome, e-mail ou faixas fixas em todas as páginas; leitores costumam ignorar rodapés ou misturá-los no meio dos tópicos.",
                },
              ],
            },
          ],
        },
        {
          id: "como-o-cv-sapiens-testa-os-22-modelos",
          heading: "Como o CV Sapiens testa todos os 22 modelos em CI antes do download",
          blocks: [
            {
              type: "paragraph",
              text: "Em vez de apenas rotular modelos como “compatíveis com ATS”, o CV Sapiens gera automaticamente o PDF de todos os 22 modelos na rotina de integração contínua (CI), testando suas fontes e os três idiomas de documento (inglês, português do Brasil e espanhol). Cada PDF é lido de volta com pdf.js e precisa passar nas seis verificações acima.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Garantias técnicas e ressalvas transparentes de design",
              text: "Todos os modelos desativam hifenização automática e limitam o espaçamento entre letras dos títulos a 0,06 em para evitar palavras quebradas. Os testes também registram efeitos reais das opções de design:",
              bullets: [
                "Ocultar o texto das URLs de contato ou links faz a verificação visibleUrls falhar em qualquer modelo — mantenha os endereços visíveis ao enviar online.",
                "No modelo Timeline, fontes a partir de 13 pt quebram datas em duas linhas; mantenha o tamanho entre 10 pt e 12 pt.",
                "Nos modelos Editorial, Modern e Split, o tamanho extremo de 18 pt pode cortar palavras isoladas; os tamanhos usuais (10–14 pt) passam nas seis verificações.",
              ],
            },
            {
              type: "paragraph",
              text: "Todos os 22 modelos estão liberados no plano Gratuito com download livre em PDF e TXT, sem cartão e sem precisar criar conta para começar a editar. Quando uma plataforma pedir arquivo Word, os planos pagos — incluindo o Passe de 5 dias de US$ 9,90 em pagamento único sem renovação — incluem exportação em DOCX, kits de candidatura e sugestões de adaptação.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "Currículo feito no Canva é rejeitado automaticamente pelo ATS?",
          answer:
            "Nenhum sistema descarta um currículo apenas porque veio do Canva. O problema é técnico: muitos modelos gráficos usam caixas de texto soltas, espaçamento largo em títulos, links escondidos em ícones ou arquivos pesados que atrapalham a extração automática de texto.",
        },
        {
          question: "Para vagas na Gupy, devo enviar PDF ou DOCX?",
          answer:
            "Um PDF com camada real de texto e coluna única funciona bem na maioria dos portais. A própria Gupy recomenda coluna única sem imagens e aponta que o DOCX costuma preencher os campos um pouco melhor; em qualquer formato, revise o perfil preenchido antes de finalizar.",
        },
        {
          question: "Coluna única é sempre melhor que duas colunas?",
          answer:
            "Coluna única é a escolha mais segura para currículos de duas páginas e portais rigorosos porque preserva uma única ordem de leitura. Modelos de duas colunas também passam nas seis verificações de extração quando bem estruturados em uma página.",
        },
        {
          question: "Como testar meu currículo atual antes de me candidatar?",
          answer:
            "Copie e cole o texto do PDF em um editor simples para verificar se todas as palavras, datas e URLs aparecem em ordem. Depois, use o verificador gratuito de compatibilidade do CV Sapiens para comparar seu texto diretamente com a descrição da vaga.",
        },
      ],
    },
    es: {
      slug: "por-que-los-ats-leen-mal-curriculum-canva-pdf",
      title: "Por qué los sistemas ATS leen mal los currículums de Canva (y cómo probar tu PDF)",
      description:
        "Descubre qué extraen de un PDF los sistemas ATS como Workday o Greenhouse, por qué fallan los diseños de Canva y 6 comprobaciones para revisar tu currículum.",
      excerpt:
        "Un PDF diseñado en herramientas gráficas puede verse limpio en pantalla y entregar texto desordenado a Workday o Greenhouse. Aquí tienes cómo funciona la lectura por ATS y seis pruebas concretas.",
      readingTimeMinutes: 8,
      keywords: [
        "currículum canva ats",
        "currículum ats pdf",
        "cómo saber si mi currículum es compatible con ats",
        "plantilla currículum una columna ats",
        "lectura por ats pdf",
      ],
      keyTakeaways: [
        "Los sistemas ATS extraen texto, rellenan campos y ordenan candidaturas; el descarte automático viene de preguntas eliminatorias y filtros de la empresa.",
        "Los PDF de Canva suelen fallar por cuadros de texto sueltos, títulos con letras separadas, URLs ocultas en iconos y peso excesivo.",
        "Seis comprobaciones claras permiten verificar que todo tu texto, tus fechas y tus enlaces se leen bien antes de enviar la candidatura.",
      ],
      sections: [
        {
          id: "que-hace-realmente-un-ats",
          heading: "Qué hace realmente un sistema ATS (y tres mitos que conviene ignorar)",
          blocks: [
            {
              type: "paragraph",
              text: "Un ATS (Applicant Tracking System) es la base de datos que usan los equipos de selección para recibir y gestionar candidaturas. Cuando subes un currículum a Workday, Greenhouse, Lever o plataformas similares, un lector extrae el texto del archivo para rellenar campos estructurados: contacto, puestos, empresas, fechas, formación y habilidades.",
            },
            {
              type: "paragraph",
              text: "Gran parte del contenido sobre ATS en internet recurre al miedo en lugar de la documentación real. Conviene despejar tres afirmaciones muy repetidas que no reflejan cómo trabajan estas herramientas:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Mito: “Los robots rechazan automáticamente el 75% de los currículums.”",
                  text: "Esa cifra procede de un argumento comercial de 2012 sin ningún estudio que la respalde. En plataformas como Greenhouse, las herramientas de coincidencia ordenan candidaturas por relevancia y no descartan archivos por formato; el rechazo automático se produce por preguntas eliminatorias del formulario o requisitos obligatorios configurados por la empresa.",
                },
                {
                  label: "Mito: “Todos los ATS asignan una nota universal de 0 a 100%.”",
                  text: "Ningún ATS principal muestra un porcentaje único de compatibilidad. Esas puntuaciones provienen de analizadores comerciales con ponderaciones propias que cambian de una herramienta a otra y empujan a rellenar palabras clave sin contexto.",
                },
                {
                  label: "Mito: “Los ATS no pueden leer archivos PDF.”",
                  text: "Los lectores actuales procesan PDF sin dificultad cuando el documento tiene una capa real de texto y un orden de lectura lógico. El fallo aparece cuando una herramienta gráfica exporta texto como imagen, cuadros superpuestos o codificaciones rotas.",
                },
              ],
            },
            {
              type: "callout",
              tone: "info",
              title: "El objetivo real de tu archivo PDF",
              text: "No se trata de engañar a ningún algoritmo oculto. Tu PDF debe entregar texto íntegro y ordenado para que los buscadores del ATS y la persona de selección encuentren tus empresas, fechas, enlaces y competencias sin pérdidas.",
            },
          ],
        },
        {
          id: "por-que-fallan-los-disenos-de-canva",
          heading: "Por qué los diseños de Canva y los PDF gráficos rompen la extracción de texto",
          blocks: [
            {
              type: "paragraph",
              text: "Canva está pensado para carteles, presentaciones y piezas visuales, no para documentos estructurados. Cada título, fecha, bloque de habilidades o icono vive dentro de un cuadro independiente colocado por coordenadas. Al exportar a PDF, el flujo de texto interno suele seguir el orden en que creaste o moviste los cuadros, no el orden en que una persona lee la página.",
            },
            {
              type: "illustration",
              ...illustration,
              alt: "Una flecha salta entre las dos columnas del currículum. En la versión de una columna, la flecha baja en línea recta.",
              caption:
                "Pega el contenido del PDF en un editor de texto sin formato. Comprueba que cada puesto siga junto a la empresa y las fechas correspondientes.",
            },
            {
              type: "list",
              items: [
                {
                  label: "Los cuadros flotantes mezclan el orden de lectura.",
                  text: "Si duplicas una caja de fechas o ajustas una barra lateral al final de la edición, el texto extraído puede intercalar habilidades o años en mitad de otro puesto.",
                },
                {
                  label: "El espaciado ancho rompe los títulos en letras sueltas.",
                  text: "Los encabezados con mucho espacio entre caracteres suelen extraerse como “E X P E R I E N C I A” o “F O R M A C I Ó N”. Si el lector no reconoce el título, puede archivar mal todo el bloque inferior.",
                },
                {
                  label: "Las ligaduras y fuentes de iconos generan caracteres ilegibles.",
                  text: "Algunas tipografías combinan letras como “fi” o “fl” en códigos de ligadura (U+FB00–FB06) o insertan símbolos de sustitución en viñetas e iconos, rompiendo la búsqueda de términos reales.",
                },
                {
                  label: "Las URLs ocultas detrás de iconos desaparecen en texto plano.",
                  text: "Si enlazas tu perfil de LinkedIn o GitHub solo sobre un icono sin escribir la dirección visible, cualquier extractor de texto plano perderá el enlace.",
                },
                {
                  label: "Los elementos pesados superan el límite de archivo.",
                  text: "Imágenes sin optimizar, texturas vectoriales y varias fuentes incrustadas pueden superar el límite de 2,5 MB que aplican sistemas como Greenhouse para analizar el archivo.",
                },
              ],
            },
            {
              type: "beforeAfter",
              context: "Texto extraído de un PDF gráfico con cuadros sueltos frente a un PDF estructurado",
              before:
                "E X P E R I E N C I A\n2022 –\nBrightcart  H A B I L I D A D E S  SQL  Python\nActualidad  Desarrollé API de pagos para 40.000 pedidos\n[Icono de LinkedIn sin dirección visible]",
              after:
                "EXPERIENCIA LABORAL\nIngeniero de Software — Brightcart | mar. 2022 – actualidad\n• Desarrollé la API de pagos en TypeScript y Node.js para 40.000 pedidos diarios con 99,95% de disponibilidad.\nContacto: linkedin.com/in/emilycarter | github.com/emilycarter",
              why: "Los encabezados sin espaciado excesivo conservan el nombre de sección, las fechas en una sola línea quedan unidas a su empresa y las URLs visibles se mantienen en texto plano.",
            },
          ],
        },
        {
          id: "una-columna-o-dos-columnas",
          heading: "Una columna frente a dos columnas: el equilibrio real",
          blocks: [
            {
              type: "paragraph",
              text: "Una plantilla de dos columnas no falla por definición, ni una sola columna arregla un archivo mal exportado. La diferencia real aparece cuando el currículum ocupa dos páginas o pasa por un lector secuencial simple.",
            },
            {
              type: "paragraph",
              text: "Un PDF guarda el texto página por página. En un diseño con columna lateral de dos páginas, si tu Experiencia Laboral continúa en la segunda página, el texto de la columna lateral de la página 1 suele quedar intercalado entre ambas mitades. Lectores avanzados como Textkernel reconstruyen columnas por página, pero los lectores secuenciales pueden agrupar el inicio de la página 2 bajo el último título de la barra lateral.",
            },
            {
              type: "table",
              caption: "Comparación práctica entre plantillas de una columna y de dos columnas",
              headers: [
                "Factor",
                "Plantilla de una columna",
                "Plantilla de dos columnas / barra lateral",
              ],
              rows: [
                [
                  "Orden de lectura en 1 página",
                  "Lineal de arriba abajo tanto visualmente como en el flujo de texto",
                  "Limpia cuando se mantiene en 1 página con encabezados claros",
                ],
                [
                  "Salto a 2 o más páginas",
                  "Las secciones siguen intactas al cambiar de página",
                  "La columna lateral puede intercalarse entre secciones en lectores simples",
                ],
                [
                  "Portales estrictos de autocompletado",
                  "Opción más segura para evitar campos desordenados al importar",
                  "Conviene revisar siempre los campos autorrellenados tras subir el archivo",
                ],
                [
                  "Plantillas en CV Sapiens",
                  "Classic, Modern, Compact, Slant, Banner (16 opciones de una columna)",
                  "Sidebar, Split, Duo, Contrast, Diagonal, Spine (6 opciones laterales)",
                ],
              ],
            },
            {
              type: "callout",
              tone: "warning",
              title: "Revisa siempre los campos autorrellenados",
              text: "Cuando un portal de empleo importa tu PDF o DOCX para rellenar tu perfil automáticamente, dedica un minuto a comprobar que las fechas, el último puesto y las habilidades se cargaron en el campo correcto antes de enviar tu candidatura.",
            },
          ],
        },
        {
          id: "seis-comprobaciones-para-tu-pdf",
          heading: "Seis comprobaciones que puedes hacer hoy con tu PDF",
          blocks: [
            {
              type: "paragraph",
              text: "No hace falta adivinar si tu archivo se lee bien. Abre tu currículum en un visor de PDF, selecciona todo el texto (Ctrl+A / Cmd+A), pégalo en un editor de texto plano y verifica estos seis puntos:",
            },
            {
              type: "checklist",
              title: "Lista de comprobación de lectura por ATS",
              items: [
                {
                  label: "1. Recuperación íntegra del texto (roundTrip)",
                  detail: "Todas las palabras del currículum aparecen al pegar en texto plano, sin contenido atrapado en imágenes ni gráficos de barras.",
                },
                {
                  label: "2. Caracteres limpios y espaciado normal (glyphs)",
                  detail: "Sin símbolos rotos, sin ligaduras que partan palabras y sin encabezados divididos letra por letra como “E X P E R I E N C I A”.",
                },
                {
                  label: "3. Fechas en una sola línea (datesOnOneLine)",
                  detail: "Cada rango de fechas (“mar. 2022 – actualidad”) permanece en una sola línea para que el lector calcule la duración sin perder años.",
                },
                {
                  label: "4. URLs visibles como texto (visibleUrls)",
                  detail: "Tu dirección de LinkedIn, GitHub o portafolio se muestra como texto legible, no oculta únicamente tras un icono.",
                },
                {
                  label: "5. Peso igual o inferior a 2,5 MB (fileSize)",
                  detail: "Mantener el PDF por debajo de 2,5 MB evita que plataformas como Greenhouse omitan el análisis de texto.",
                },
                {
                  label: "6. Sin encabezados ni pies repetidos (repeatedText)",
                  detail: "Evita colocar datos de contacto o bandas repetidas en cada página, donde suelen ignorarse o cortarse en mitad de una frase.",
                },
              ],
            },
          ],
        },
        {
          id: "como-prueba-cv-sapiens-sus-22-plantillas",
          heading: "Cómo prueba CV Sapiens sus 22 plantillas en CI antes de exportar",
          blocks: [
            {
              type: "paragraph",
              text: "En lugar de afirmar sin pruebas que un diseño funciona en ATS, CV Sapiens genera el PDF de las 22 plantillas de forma automática en integración continua (CI) con sus fuentes y en los tres idiomas de documento (inglés, portugués de Brasil y español). Cada PDF se lee de vuelta con pdf.js y se valida contra las seis comprobaciones anteriores.",
            },
            {
              type: "callout",
              tone: "proof",
              title: "Controles en código y matices honestos de diseño",
              text: "Todas las plantillas desactivan la división automática de palabras con guion y limitan el espaciado entre letras de encabezados a 0,06 em para que ningún título se fragmente. También documentamos los efectos reales de las opciones de diseño detectados en CI:",
              bullets: [
                "Ocultar el texto visible de enlaces de contacto o portafolio hace fallar visibleUrls en cualquier plantilla; mantén las direcciones visibles al enviar candidaturas online.",
                "En la plantilla Timeline, usar 13 pt o más divide las fechas en dos líneas; mantenla entre 10 pt y 12 pt.",
                "En Editorial, Modern y Split, el tamaño extremo de 18 pt puede recortar palabras aisladas; los tamaños habituales (10–14 pt) superan los seis controles.",
              ],
            },
            {
              type: "paragraph",
              text: "Las 22 plantillas están disponibles en el plan Gratis con descarga libre en PDF y TXT, sin tarjeta y sin necesidad de crear cuenta para empezar en el editor público. Si una empresa solicita archivo Word, los planes de pago —incluido el Pase de 5 días de 9,90 USD en pago único sin renovación— añaden exportación en DOCX, kits de candidatura y sugerencias revisadas por ti.",
            },
          ],
        },
      ],
      faq: [
        {
          question: "¿Los sistemas ATS rechazan automáticamente los currículums de Canva?",
          answer:
            "Ningún ATS rechaza un documento por haberse creado en Canva. El problema es mecánico: muchos diseños gráficos utilizan cuadros flotantes, espaciado ancho en títulos, iconos sin texto de enlace o archivos demasiado pesados que degradan la extracción de texto.",
        },
        {
          question: "¿Conviene enviar el currículum en PDF o en DOCX?",
          answer:
            "Un PDF estructurado con capa real de texto funciona de forma fiable en sistemas como Greenhouse, Lever y Workday y conserva intacto el diseño. Si una oferta pide explícitamente Word, sube un DOCX limpio y revisa siempre los campos importados.",
        },
        {
          question: "¿Siempre funciona mejor una plantilla de una columna que de dos?",
          answer:
            "Una sola columna es la opción más predecible para currículums de dos páginas y portales estrictos porque el orden visual coincide siempre con el flujo de texto. Una plantilla de dos columnas bien construida en una página también supera los seis controles de lectura.",
        },
        {
          question: "¿Cómo puedo comprobar mi currículum actual antes de enviar una candidatura?",
          answer:
            "Copia y pega todo el texto de tu PDF en un editor plano para confirmar que palabras, fechas y enlaces salen completos y en orden. Después, compáralo con la descripción real de la oferta en el comprobador gratuito de CV Sapiens.",
        },
      ],
    },
  },
};
