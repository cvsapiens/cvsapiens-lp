import type { SkillCategory, SkillEntry } from "./skills/dictionary";
import { SKILLS } from "./skills/dictionary";
import { TITLE_WORDS } from "./skills/titles";
import {
  SPOKEN_LANGUAGES,
  findPhrase,
  hasContext,
  isExcelVerb,
} from "./matcher";
import { fold, foldWithMap, hashText } from "./text";

export type RequirementKind = "required" | "nice";

export interface ExtractedRequirement {
  id: string;
  /** Display label written in the job posting's own words (cleanly cased). */
  term: string;
  /** Alternative exact terms that satisfy this requirement ("HubSpot or Salesforce" -> ["HubSpot", "Salesforce"]). */
  terms: string[];
  /** Corresponding SKILLS dictionary entries for each term (when applicable). */
  entries: Array<SkillEntry | null>;
  kind: RequirementKind;
  category: SkillCategory | "language" | "keyword";
  /** Spoken language canonical id when category === "language". */
  languageId?: string;
}

export interface ExtractedJobProfile {
  jobTitle: string | null;
  requirements: ExtractedRequirement[];
  extraKeywords: string[];
  yearsMentioned: number | null;
}

type SectionKind = "intro" | "required" | "nice" | "responsibilities" | "benefits";

interface IndexedForm {
  folded: string;
  display: string;
  entry: SkillEntry;
}

// Precompute all dictionary forms sorted longest-first for deterministic leftmost-longest resolution.
const ALL_INDEXED_FORMS: IndexedForm[] = [];
for (const entry of SKILLS) {
  const seen = new Set<string>();
  for (const raw of [entry.name, ...entry.aliases]) {
    const f = fold(raw).trim();
    if (!f || seen.has(f)) continue;
    seen.add(f);
    ALL_INDEXED_FORMS.push({ folded: f, display: raw, entry });
  }
}
ALL_INDEXED_FORMS.sort((a, b) => b.folded.length - a.folded.length);

// Build title-word lookup so we can recognize role titles across EN, PT-BR and ES.
const TITLE_WORD_SET = new Set<string>();
for (const word of TITLE_WORDS) {
  TITLE_WORD_SET.add(fold(word.id));
  for (const form of word.forms) {
    TITLE_WORD_SET.add(fold(form));
  }
}

const NICE_HEADING_RE =
  /^(nice[\s-]to[\s-]haves?|preferred(?:\s+qualifications|\s+skills|\s+experience)?|bonus(?:\s+points)?|good\s+to\s+have|plus(?:es)?|desired(?:\s+skills|\s+qualifications)?|extra\s+credit|it'?s\s+a\s+plus|stand\s+out|desejave(?:l|is)|diferencia(?:l|is)|sera\s+um\s+diferencial|seria\s+um\s+diferencial|pontos\s+extras|requisitos\s+desejaveis|qualificacoes\s+desejaveis|deseables?|valorables?|se\s+valorara|se\s+valora|preferibles?|requisitos\s+deseables|puntos\s+extra|sera\s+un\s+plus)\b/i;

const REQUIRED_HEADING_RE =
  /^(requirements?|required(?:\s+skills|\s+qualifications|\s+experience)?|must[\s-]haves?|qualifications?|minimum\s+qualifications?|basic\s+qualifications?|what\s+you(?:'ll|\s+will)?\s+need|what\s+you\s+bring|what\s+we(?:'re|\s+are)?\s+looking\s+for|who\s+you\s+are|your\s+(?:profile|background|experience|skills)|key\s+skills|core\s+skills|skills\s*(?:&|and)\s*experience|essential(?:\s+skills|\s+criteria)?|tech\s+stack|requisitos(?:\s+obrigatorios|\s+minimos|\s+indispensaveis)?|obrigatorios?|imprescindive(?:l|is)|o\s+que\s+voce\s+precisa|o\s+que\s+buscamos|o\s+que\s+esperamos|qualificacoes|perfil(?:\s+esperado|\s+desejado|\s+buscado)?|pre[\s-]requisitos|conhecimentos(?:\s+necessarios|\s+tecnicos)?|habilidades(?:\s+necessarias|\s+requeridas)?|lo\s+que\s+necesitas|que\s+buscamos|imprescindibles?|obligatorios?|cualificaciones|conocimientos(?:\s+necesarios|\s+tecnicos)?|indispensables?)\b/i;

const RESPONSIBILITIES_HEADING_RE =
  /^(responsibilities|key\s+responsibilities|what\s+you(?:'ll|\s+will)?\s+do|your\s+role|the\s+role|about\s+the\s+role|in\s+this\s+role|day[\s-]to[\s-]day|role\s+overview|responsabilidades|principais\s+responsabilidades|atividades|principais\s+atividades|suas\s+atividades|o\s+que\s+voce\s+vai\s+fazer|desafios|sobre\s+a\s+vaga|sobre\s+o\s+cargo|funciones|tus\s+funciones|principales\s+funciones|que\s+haras|sobre\s+el\s+puesto|acerca\s+del\s+puesto|acerca\s+de\s+la\s+oferta)\b/i;

const BENEFITS_HEADING_RE =
  /^(benefits?|perks?|what\s+we\s+offer|we\s+offer|compensation(?:\s*(?:&|and)\s*benefits?)?|salary(?:\s+range)?|equal\s+opportunity|about\s+(?:us|the\s+company)|our\s+(?:company|values|culture|mission)|how\s+to\s+apply|beneficios|o\s+que\s+oferecemos|oferecemos|remuneracao|salario|sobre\s+nos|sobre\s+a\s+empresa|nossa\s+cultura|como\s+se\s+candidatar|que\s+ofrecemos|compensacion|sobre\s+nosotros|acerca\s+de\s+la\s+empresa|nuestra\s+cultura|como\s+(?:aplicar|postular))\b/i;

const INLINE_NICE_RE =
  /\((?:nice[\s-]to[\s-]have|plus|bonus|preferred|optional|desejavel|diferencial|opcional|valorable|deseable)\)|\b(?:is\s+a\s+plus|a\s+big\s+plus|would\s+be\s+a\s+plus|nice\s+to\s+have|bonus\s+if|e\s+um\s+diferencial|sera\s+um\s+diferencial|conta\s+como\s+diferencial|se\s+valora(?:ra)?|es\s+un\s+plus|seria\s+un\s+plus)\b/i;

const LANGUAGE_PROFICIENCY_RE =
  /\b(fluent|fluency|advanced|intermediate|bilingual|proficient|native|spoken|written|working\s+knowledge|business\s+level|c1|c2|b2|fluente|avancado|intermediario|bilingue|nativo|escrita|falada|conversacao|idioma|idiomas|fluido|avanzado|intermedio|hablado|escrito|nivel|languages?)\b/i;

const YEARS_RE =
  /\b(\d{1,2})\s*\+?\s*(?:to\s*\d{1,2}\s*|a\s*\d{1,2}\s*)?(?:years?|yrs?|anos|años)\b(?:\s+(?:of|de|com|con|building|working|in|desarrollando|em|en)\b)?|\bexperi(?:e|ê)ncia\s+(?:m[ií]nima\s+)?de\s+(\d{1,2})\s*\+?\s*(?:anos|años)\b/i;

const BOILERPLATE_HEADING_SKIP =
  /^(job\s+description|about\s+the\s+job|about\s+the\s+role|descricao\s+da\s+vaga|sobre\s+a\s+vaga|descripcion\s+de\s+la\s+oferta|sobre\s+el\s+puesto|overview)\s*:?$/i;

// High-precision domain acronyms that aren't in SKILLS (and never job-ad noise).
const DOMAIN_ACRONYMS = new Set([
  "ARR", "MRR", "NRR", "GRR", "LTV", "CAC", "ROI", "ROAS", "CTR", "CPM", "CPC",
  "P&L", "B2C", "D2C", "RevOps", "SalesOps", "FinTech", "EdTech", "HealthTech",
  "BIM", "CAD", "HVAC", "OSHA", "FDA", "SOX",
  "SDK", "SAML", "RBAC", "DNS", "CDN",
  "EBR", "EBRs", "SOW", "RFP", "RFI",
  "CES", "MQL", "SDR", "BDR",
  "PaaS", "IaaS", "EDI", "MES", "PLC", "SCADA", "IoT", "RFID",
]);

const ACRONYM_NOISE = new Set([
  "USA", "US", "UK", "EU", "BR", "LATAM", "EMEA", "APAC", "USD", "BRL", "EUR", "MXN",
  "CLT", "PJ", "FTE", "PTO", "WFH", "EST", "PST", "CST", "MST", "GMT", "UTC", "BRT",
  "CEO", "CTO", "CFO", "COO", "VP", "SVP", "EVP", "HR", "RH", "RRHH", "IT", "TI",
  "LLC", "INC", "LTD", "LTDA", "SA", "EEO", "ADA", "PDF", "DOC", "URL", "FAQ", "CV",
]);

// Comprehensive trilingual stopwords + generic HR posting words for extra keyword extraction.
const STOPWORDS = new Set([
  // English
  "the", "and", "for", "with", "that", "this", "from", "your", "you", "our", "are", "will",
  "have", "has", "had", "been", "being", "about", "into", "over", "across", "within", "through",
  "more", "most", "other", "such", "their", "them", "they", "what", "when", "where", "which",
  "while", "who", "whom", "whose", "why", "how", "all", "any", "both", "each", "few", "many",
  "some", "can", "could", "should", "would", "may", "might", "must", "shall", "not", "only",
  "own", "same", "than", "too", "very", "just", "also", "well", "new", "make", "made", "take",
  "work", "working", "worked", "role", "position", "job", "team", "teams", "company", "business",
  "experience", "years", "year", "strong", "ability", "skills", "skill", "knowledge", "using",
  "including", "build", "building", "help", "helping", "support", "supporting", "manage",
  "managing", "lead", "leading", "drive", "driving", "create", "creating", "develop", "developing",
  "ensure", "ensuring", "maintain", "maintaining", "provide", "providing", "deliver", "delivering",
  "collaborate", "collaborating", "partner", "partnering", "closely", "effectively", "high",
  "fast", "paced", "environment", "remote", "hybrid", "onsite", "full", "time", "part", "level",
  "looking", "join", "ideal", "candidate", "candidates", "people", "person", "great", "excellent",
  "proven", "track", "record", "hands", "deep", "solid", "plus", "bonus", "nice", "preferred",
  "required", "requirements", "qualifications", "responsibilities", "benefits", "offer", "apply",
  "equal", "opportunity", "employer", "salary", "compensation", "perks", "culture", "values",
  "growth", "impact", "day", "weekly", "monthly", "quarterly", "annual", "internal", "external",
  "multiple", "various", "key", "core", "end", "best", "practices", "tools", "systems", "based",
  "need", "needs", "needed", "understand", "understanding", "familiarity", "comfortable",
  // Portuguese
  "para", "com", "por", "uma", "uns", "umas", "dos", "das", "nos", "nas", "pelo", "pela",
  "pelos", "pelas", "como", "mais", "menos", "muito", "muita", "muitos", "muitas", "sobre",
  "entre", "apos", "ate", "sem", "sob", "seu", "sua", "seus", "suas", "nosso", "nossa",
  "nossos", "nossas", "voce", "voces", "eles", "elas", "isso", "isto", "esse", "essa", "este",
  "esta", "estes", "estas", "aquele", "aquela", "aqui", "onde", "quando", "qual", "quais",
  "quem", "que", "porque", "pois", "mas", "porem", "tambem", "ainda", "sempre", "nunca",
  "todos", "todas", "todo", "toda", "outro", "outra", "outros", "outras", "mesmo", "mesma",
  "cada", "ser", "estar", "ter", "fazer", "ir", "vir", "poder", "dever", "querer", "saber",
  "trabalho", "trabalhar", "vaga", "cargo", "funcao", "empresa", "equipe", "equipes", "time",
  "times", "experiencia", "anos", "ano", "conhecimento", "conhecimentos", "habilidade",
  "habilidades", "requisitos", "requisito", "diferencial", "diferenciais", "desejavel",
  "obrigatorio", "beneficios", "oferecemos", "buscamos", "procuramos", "atuar", "atuacao",
  "garantir", "apoiar", "realizar", "desenvolver", "gerenciar", "acompanhar", "participar",
  "colaborar", "contribuir", "manter", "criar", "construir", "otimo", "otima", "bom", "boa",
  "forte", "solido", "solida", "remoto", "hibrido", "presencial", "tempo", "integral",
  "candidato", "candidata", "candidatos", "perfil", "ambiente", "dinamico", "crescimento",
  "cultura", "valores", "oportunidade", "processo", "seletivo", "area", "areas", "nivel",
  "pleno", "senior", "junior", "dia", "interno", "externo", "diversos", "diversas", "novo",
  "nova", "novos", "novas", "forma", "partir", "atraves", "junto", "dentro", "fora",
  // Spanish
  "con", "por", "para", "una", "uno", "unos", "unas", "los", "las", "del", "al", "como",
  "mas", "menos", "muy", "mucho", "mucha", "muchos", "muchas", "sobre", "entre", "hasta",
  "desde", "sin", "bajo", "sus", "nuestro", "nuestra", "nuestros", "nuestras", "tus", "ellos",
  "ellas", "esto", "ese", "esa", "este", "esta", "estos", "estas", "aquel", "aquella", "donde",
  "cuando", "cual", "cuales", "quien", "quienes", "porque", "pero", "tambien", "aun", "siempre",
  "nunca", "todos", "todas", "todo", "toda", "otro", "otra", "otros", "otras", "mismo", "misma",
  "cada", "tener", "hacer", "poder", "deber", "querer", "trabajo", "trabajar", "oferta",
  "puesto", "posicion", "empresa", "equipo", "equipos", "experiencia", "anos", "ano",
  "conocimiento", "conocimientos", "habilidad", "habilidades", "requisito", "deseable",
  "valorable", "imprescindible", "obligatorio", "beneficios", "ofrecemos", "buscamos",
  "garantizar", "apoyar", "realizar", "desarrollar", "gestionar", "colaborar", "contribuir",
  "mantener", "crear", "construir", "buen", "buena", "fuerte", "solido", "solida", "remoto",
  "hibrido", "presencial", "jornada", "completa", "candidato", "candidata", "candidatos",
  "entorno", "dinamico", "crecimiento", "cultura", "valores", "oportunidad", "seleccion",
  "interno", "externo", "nuevo", "nueva", "nuevos", "nuevas", "forma", "traves", "junto",
  "dentro", "fuera", "mediante", "segun", "durante", "hacia", "nivel",
]);

function classifyHeading(line: string): { kind: SectionKind; remainder: string } | null {
  const withoutBullet = line.replace(/^[#*\-•·–—\d.)\s]+/, "").trim();
  if (!withoutBullet) return null;

  // Support inline headings with content after a colon, e.g. "Nice to have: Kubernetes, Excel".
  const colonIdx = withoutBullet.indexOf(":");
  const headingPart =
    colonIdx > 0 && colonIdx <= 60 ? withoutBullet.slice(0, colonIdx).trim() : withoutBullet.replace(/[:\-–—\s]+$/, "").trim();
  const remainder = colonIdx > 0 && colonIdx <= 60 ? withoutBullet.slice(colonIdx + 1).trim() : "";

  if (!headingPart || headingPart.length > 85) return null;
  if (headingPart.endsWith(".") && headingPart.split(/\s+/).length > 6) return null;

  const folded = fold(headingPart);
  if (BENEFITS_HEADING_RE.test(folded)) return { kind: "benefits", remainder };
  if (NICE_HEADING_RE.test(folded)) return { kind: "nice", remainder };
  if (REQUIRED_HEADING_RE.test(folded)) return { kind: "required", remainder };
  if (RESPONSIBILITIES_HEADING_RE.test(folded)) return { kind: "responsibilities", remainder };
  return null;
}

function cleanJobTitle(raw: string): string {
  return raw
    .replace(/^(?:job\s+title|role|position|title|cargo|vaga|puesto)\s*[:\-–—]\s*/i, "")
    .replace(/\s+(?:at|@|na|no|em|en)\s+[A-Z][\p{L}\p{N}&.\s-]{1,40}$/u, "")
    .replace(/\s*[|—–]\s*.+$/, "")
    .replace(/\s+-\s+(?:remote|remoto|hybrid|h[ií]brido|onsite|presencial|full[\s-]time|part[\s-]time|[A-Z][\p{L}\s]+,\s*[A-Z]{2}).*$/iu, "")
    .replace(/\s*\([^)]*(?:remote|remoto|hybrid|h[ií]brido|full[\s-]time|clt|pj|sp|rj|tx|ca|ny|uk|es|br)[^)]*\)\s*$/i, "")
    .replace(/[,;:\s]+$/, "")
    .trim();
}

function detectJobTitle(lines: string[]): string | null {
  for (const rawLine of lines.slice(0, 6)) {
    const line = rawLine.trim();
    if (!line || /^https?:\/\//i.test(line)) continue;
    if (/^(?:job\s+title|role|position|cargo|vaga|puesto)\s*[:\-–—]/i.test(line)) {
      const cleaned = cleanJobTitle(line);
      if (cleaned.length >= 3 && cleaned.length <= 75) return cleaned;
    }
  }

  for (const rawLine of lines.slice(0, 4)) {
    const line = rawLine.replace(/^[#*\-•·\s]+/, "").trim();
    if (!line || line.length > 90 || /^https?:\/\//i.test(line)) continue;
    if (BOILERPLATE_HEADING_SKIP.test(fold(line))) continue;
    if (classifyHeading(line) !== null) continue;

    const cleaned = cleanJobTitle(line);
    const words = fold(cleaned).split(/[^\p{L}\p{N}+#]+/u).filter(Boolean);
    if (words.length >= 1 && words.length <= 9 && words.some((w) => TITLE_WORD_SET.has(w))) {
      return cleaned;
    }
  }

  return null;
}

interface LineSkillHit {
  start: number;
  end: number;
  origStart: number;
  origEnd: number;
  surface: string;
  entry: SkillEntry;
}

function scanLineForSkills(
  line: string,
  candidates: IndexedForm[],
): LineSkillHit[] {
  const { folded, startMap, endMap } = foldWithMap(line);
  const rawHits: LineSkillHit[] = [];

  for (const candidate of candidates) {
    if (!folded.includes(candidate.folded)) continue;
    const positions = findPhrase(folded, candidate.folded);
    for (const pos of positions) {
      if (candidate.entry.id === "excel" && isExcelVerb(folded, pos, candidate.folded.length)) {
        continue;
      }
      // "Ownership of annual renewals" is a noun phrase, not the standalone soft skill "Ownership".
      if (
        candidate.entry.id === "ownership" &&
        /^\s+of\b/.test(folded.slice(pos + candidate.folded.length, pos + candidate.folded.length + 6))
      ) {
        continue;
      }
      if (
        candidate.entry.context &&
        !hasContext(folded, candidate.folded, candidate.entry.context)
      ) {
        continue;
      }
      const origStart = startMap[pos] ?? 0;
      const lastIdx = Math.min(pos + candidate.folded.length - 1, endMap.length - 1);
      const origEnd = endMap[lastIdx] ?? line.length;
      rawHits.push({
        start: pos,
        end: pos + candidate.folded.length,
        origStart,
        origEnd,
        surface: line.slice(origStart, origEnd).trim(),
        entry: candidate.entry,
      });
    }
  }

  // Leftmost-longest non-overlapping resolution: longer spans win when overlapping.
  rawHits.sort((a, b) => {
    const lenDiff = b.end - b.start - (a.end - a.start);
    if (lenDiff !== 0) return lenDiff;
    return a.start - b.start;
  });

  const accepted: LineSkillHit[] = [];
  for (const hit of rawHits) {
    const overlaps = accepted.some(
      (existing) => hit.start < existing.end && hit.end > existing.start,
    );
    if (!overlaps) {
      accepted.push(hit);
    }
  }

  accepted.sort((a, b) => a.start - b.start);
  return accepted;
}

function formatDisplayLabel(surface: string, fallback: string): string {
  const cleaned = surface.trim();
  if (!cleaned) return fallback;
  // Preserve acronyms and mixed-case product names (HubSpot, TypeScript, Power BI, SQL, k8s).
  if (/[A-Z]/.test(cleaned)) return cleaned;
  // Capitalize first letter of all-lowercase phrases for clean UI scannability.
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function extractFallbackDomainKeywords(
  lines: Array<{ text: string; section: SectionKind }>,
  coveredFoldedTerms: Set<string>,
): { bulletTerms: Array<{ term: string; kind: RequirementKind }>; extra: string[] } {
  const bigramCounts = new Map<string, { display: string; count: number; inReq: boolean; kind: RequirementKind }>();
  const acronymCounts = new Map<string, { display: string; count: number; inReq: boolean; kind: RequirementKind }>();

  for (const { text, section } of lines) {
    if (section === "benefits") continue;
    const isReq = section === "required" || section === "nice";
    const lineKind: RequirementKind =
      section === "nice" || INLINE_NICE_RE.test(fold(text)) ? "nice" : "required";

    // 1. Scan recognized domain acronyms (e.g., ARR, MRR, NRR, P&L, BIM, HVAC, QBRs).
    const acronymMatches = text.match(/\b[A-Z][A-Za-z0-9&]{1,7}\b/g) ?? [];
    for (const raw of acronymMatches) {
      if (ACRONYM_NOISE.has(raw.toUpperCase())) continue;
      if (!DOMAIN_ACRONYMS.has(raw) && !DOMAIN_ACRONYMS.has(raw.toUpperCase())) continue;
      const key = fold(raw);
      if (coveredFoldedTerms.has(key)) continue;
      const prev = acronymCounts.get(key);
      if (prev) {
        prev.count += 1;
        prev.inReq = prev.inReq || isReq;
      } else {
        acronymCounts.set(key, { display: raw, count: 1, inReq: isReq, kind: lineKind });
      }
    }

    // 2. Scan domain bigrams (two meaningful content words side by side).
    const tokens = text
      .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
      .split(/\s+/)
      .map((t) => t.replace(/^['-]+|['-]+$/g, ""))
      .filter((t) => t.length >= 3);

    for (let i = 0; i < tokens.length - 1; i += 1) {
      const a = tokens[i];
      const b = tokens[i + 1];
      const fa = fold(a);
      const fb = fold(b);
      if (
        fa.length < 3 ||
        fb.length < 3 ||
        /^\d+$/.test(fa) ||
        /^\d+$/.test(fb) ||
        STOPWORDS.has(fa) ||
        STOPWORDS.has(fb)
      ) {
        continue;
      }
      const phraseKey = `${fa} ${fb}`;
      if (coveredFoldedTerms.has(phraseKey) || coveredFoldedTerms.has(fa) || coveredFoldedTerms.has(fb)) {
        continue;
      }
      const display = `${a.charAt(0).toUpperCase()}${a.slice(1).toLowerCase()} ${b.toLowerCase()}`;
      const prev = bigramCounts.get(phraseKey);
      if (prev) {
        prev.count += 1;
        prev.inReq = prev.inReq || isReq;
      } else {
        bigramCounts.set(phraseKey, { display, count: 1, inReq: isReq, kind: lineKind });
      }
    }
  }

  const bulletTerms: Array<{ term: string; kind: RequirementKind }> = [];
  const extra: string[] = [];
  const seen = new Set<string>();

  for (const [key, item] of [...acronymCounts.entries()].sort((a, b) => b[1].count - a[1].count)) {
    if (seen.has(key)) continue;
    seen.add(key);
    if (item.inReq) {
      bulletTerms.push({ term: item.display, kind: item.kind });
    } else {
      extra.push(item.display);
    }
  }

  const rankedBigrams = [...bigramCounts.entries()]
    .filter(([, item]) => item.count >= 2 || item.inReq)
    .sort((a, b) => {
      if (b[1].count !== a[1].count) return b[1].count - a[1].count;
      return Number(b[1].inReq) - Number(a[1].inReq);
    });

  for (const [key, item] of rankedBigrams) {
    if (seen.has(key)) continue;
    seen.add(key);
    if (item.count >= 2) {
      extra.push(item.display);
    } else if (item.inReq && bulletTerms.length < 8) {
      bulletTerms.push({ term: item.display, kind: item.kind });
    }
    if (extra.length >= 10 && bulletTerms.length >= 8) break;
  }

  return { bulletTerms, extra };
}

/**
 * Deterministically extracts job title, required vs. nice-to-have skills/requirements,
 * spoken languages, and notable domain keywords from a plain-text job description
 * in English, Brazilian Portuguese, or Spanish.
 */
export function extractJobProfile(jobText: string): ExtractedJobProfile {
  const rawLines = jobText
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (rawLines.length === 0) {
    return { jobTitle: null, requirements: [], extraKeywords: [], yearsMentioned: null };
  }

  const jobTitle = detectJobTitle(rawLines);
  const fullFolded = fold(jobText);

  // Fast pre-filter: only scan dictionary forms that actually appear as substrings in the posting.
  const activeCandidates = ALL_INDEXED_FORMS.filter((form) => fullFolded.includes(form.folded));

  // Detect years of experience mentioned anywhere in the posting.
  let yearsMentioned: number | null = null;
  const yearsMatch = YEARS_RE.exec(jobText);
  if (yearsMatch) {
    const parsed = Number(yearsMatch[1] ?? yearsMatch[2]);
    if (parsed >= 1 && parsed <= 25) {
      yearsMentioned = parsed;
    }
  }

  let currentSection: SectionKind = "intro";
  const classifiedLines: Array<{ text: string; section: SectionKind }> = [];

  for (let lineIdx = 0; lineIdx < rawLines.length; lineIdx += 1) {
    const line = rawLines[lineIdx];
    const heading = classifyHeading(line);
    if (heading !== null) {
      currentSection = heading.kind;
      if (heading.remainder) {
        classifiedLines.push({ text: heading.remainder, section: currentSection });
      }
      continue;
    }
    // On the opening title/company line, strip the company/location tail so company names
    // like "Claridad Cloud" or "Fieldnote" are not misread as skills.
    const effectiveLine =
      lineIdx === 0 && jobTitle && line.includes(jobTitle) ? jobTitle : line;
    classifiedLines.push({ text: effectiveLine, section: currentSection });
  }

  const requirements: ExtractedRequirement[] = [];
  const seenEntryIds = new Set<string>();
  const seenLanguageIds = new Set<string>();
  const coveredFoldedTerms = new Set<string>();

  const addRequirement = (req: ExtractedRequirement) => {
    requirements.push(req);
    for (const term of req.terms) {
      coveredFoldedTerms.add(fold(term));
    }
    for (const entry of req.entries) {
      if (entry) {
        seenEntryIds.add(entry.id);
        coveredFoldedTerms.add(fold(entry.name));
        for (const alias of entry.aliases) {
          coveredFoldedTerms.add(fold(alias));
        }
      }
    }
  };

  for (const { text, section } of classifiedLines) {
    if (section === "benefits") continue;

    const foldedLine = fold(text);
    const lineKind: RequirementKind =
      section === "nice" || INLINE_NICE_RE.test(foldedLine) ? "nice" : "required";

    // 1. Dictionary skill scan with leftmost-longest non-overlapping hits.
    const hits = scanLineForSkills(text, activeCandidates);

    let i = 0;
    while (i < hits.length) {
      const current = hits[i];
      if (seenEntryIds.has(current.entry.id)) {
        i += 1;
        continue;
      }

      // Check for alternative skill groups like "HubSpot or Salesforce" or "AWS, GCP, or Azure".
      const group: LineSkillHit[] = [current];
      let j = i + 1;
      while (j < hits.length && group.length < 3) {
        const prev = group[group.length - 1];
        const next = hits[j];
        if (seenEntryIds.has(next.entry.id) || group.some((g) => g.entry.id === next.entry.id)) {
          break;
        }
        const between = text.slice(prev.origEnd, next.origStart);
        const isOrConnector =
          /^\s+(?:or|ou|o)\s+$/i.test(between) ||
          /^\s*,\s*(?:or|ou|o)\s+$/i.test(between) ||
          /^\s*\/\s*$/.test(between);

        // Allow "A, B, or C" only if the upcoming connector after B is "or/ou/o".
        const isCommaBeforeOr =
          /^\s*,\s*$/.test(between) &&
          j + 1 < hits.length &&
          /^\s*,?\s+(?:or|ou|o)\s+$/i.test(text.slice(next.origEnd, hits[j + 1].origStart));

        if (isOrConnector || isCommaBeforeOr) {
          group.push(next);
          j += 1;
        } else {
          break;
        }
      }

      if (group.length > 1) {
        const label = text.slice(group[0].origStart, group[group.length - 1].origEnd).trim();
        addRequirement({
          id: `req-${hashText(label.toLowerCase())}`,
          term: label,
          terms: group.map((g) => g.surface),
          entries: group.map((g) => g.entry),
          kind: lineKind,
          category: group[0].entry.category,
        });
        i = j;
      } else {
        const displayTerm = formatDisplayLabel(current.surface, current.entry.name);
        addRequirement({
          id: `req-${current.entry.id}`,
          term: displayTerm,
          terms: [current.surface],
          entries: [current.entry],
          kind: lineKind,
          category: current.entry.category,
        });
        i += 1;
      }
    }

    // 2. Spoken languages (only when inside requirement/nice sections or with proficiency wording).
    const allowLanguageScan =
      section === "required" ||
      section === "nice" ||
      LANGUAGE_PROFICIENCY_RE.test(foldedLine);

    if (allowLanguageScan) {
      const { folded: fl, startMap, endMap } = foldWithMap(text);
      for (const lang of SPOKEN_LANGUAGES) {
        if (seenLanguageIds.has(lang.id)) continue;
        for (const rawForm of lang.forms) {
          const fForm = fold(rawForm);
          const positions = findPhrase(fl, fForm);
          if (positions.length > 0) {
            const pos = positions[0];
            const origStart = startMap[pos] ?? 0;
            const lastIdx = Math.min(pos + fForm.length - 1, endMap.length - 1);
            const origEnd = endMap[lastIdx] ?? text.length;
            const surface = text.slice(origStart, origEnd).trim();
            seenLanguageIds.add(lang.id);
            addRequirement({
              id: `lang-${lang.id}`,
              term: formatDisplayLabel(surface, rawForm),
              terms: [surface],
              entries: [null],
              kind: lineKind,
              category: "language",
              languageId: lang.id,
            });
            break;
          }
        }
      }
    }
  }

  // 3. Domain acronyms & recurring phrases outside the dictionary.
  const { bulletTerms, extra } = extractFallbackDomainKeywords(
    classifiedLines,
    coveredFoldedTerms,
  );

  // Promote high-signal domain acronyms from requirement sections; if dictionary hits were sparse,
  // also promote top requirement bigrams so niche non-tech jobs still get rich coverage.
  const sparseDictionary = requirements.length < 6;
  const maxPromoted = sparseDictionary ? 6 : 3;
  let promoted = 0;

  for (const item of bulletTerms) {
    const isAcronym = DOMAIN_ACRONYMS.has(item.term) || DOMAIN_ACRONYMS.has(item.term.toUpperCase());
    if (!isAcronym && !sparseDictionary) continue;
    if (promoted >= maxPromoted) break;
    if (coveredFoldedTerms.has(fold(item.term))) continue;

    addRequirement({
      id: `kw-${hashText(fold(item.term))}`,
      term: item.term,
      terms: [item.term],
      entries: [null],
      kind: item.kind,
      category: "keyword",
    });
    promoted += 1;
  }

  // Keep the final requirement list crisp and ordered: required first, then nice-to-have.
  const requiredItems = requirements.filter((r) => r.kind === "required").slice(0, 22);
  const niceItems = requirements.filter((r) => r.kind === "nice").slice(0, 10);
  const orderedRequirements = [...requiredItems, ...niceItems];

  const extraKeywords = extra
    .filter((kw) => !coveredFoldedTerms.has(fold(kw)))
    .slice(0, 10);

  return {
    jobTitle,
    requirements: orderedRequirements,
    extraKeywords,
    yearsMentioned,
  };
}
