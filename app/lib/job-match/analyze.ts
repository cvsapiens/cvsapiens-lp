import type { Locale } from "../i18n/config";
import type { SkillCategory } from "./skills/dictionary";
import { SENIORITY_WORD_IDS, TITLE_WORDS } from "./skills/titles";
import { ALL_LEXICONS, LEXICONS, type IdDocument } from "./lexicons";
import {
  entriesImplying,
  entryForTerm,
  findFormInText,
  formsOf,
  spokenLanguageForms,
} from "./matcher";
import {
  extractJobProfile,
  type ExtractedRequirement,
  type RequirementKind,
} from "./extract-job-terms";
import { containsPhrase, countWords, fold } from "./text";

export type MatchStatus = "found" | "synonym" | "notFound";
export type CheckStatus = "pass" | "attention" | "issue";
export type ResumeCheckId =
  | "contact"
  | "metrics"
  | "length"
  | "repetition"
  | "personalData"
  | "wording";

export interface RequirementMatchItem {
  id: string;
  term: string;
  kind: RequirementKind;
  category: SkillCategory | "language" | "keyword";
  status: MatchStatus;
  /** Exact matched surface text in the resume when matched via synonym, implication, or alternative. */
  foundAs: string | null;
  /** Short readable snippet from the resume where the match occurred. */
  excerpt: string | null;
  /** Exact number of whole-token matches found in the resume. */
  matchCount: number;
  /** Whether the job listed alternatives ("HubSpot or Salesforce"). */
  isAlternativeGroup: boolean;
}

export interface ExtraKeywordMatch {
  term: string;
  found: boolean;
  foundAs: string | null;
}

export interface TitleComparison {
  jobTitle: string;
  matched: boolean;
  missingWords: string[];
}

export interface ResumeCheckItem {
  id: ResumeCheckId;
  status: CheckStatus;
  /** Concrete factual values or matched examples for transparent rendering. */
  details: {
    hasEmail?: boolean;
    hasPhone?: boolean;
    hasLink?: boolean;
    metricLines?: number;
    wordCount?: number;
    repeatedTerms?: Array<{ term: string; count: number }>;
    hasKeywordBlock?: boolean;
    personalDataFlags?: Array<
      | { kind: "idNumber"; document: IdDocument }
      | { kind: "maritalStatus" }
      | { kind: "dateOfBirth" }
      | { kind: "health" }
      | { kind: "streetAddress" }
      | { kind: "photo" }
    >;
    weakExamples?: string[];
    clicheExamples?: string[];
  };
}

export interface BucketCounts {
  found: number;
  exact: number;
  synonym: number;
  total: number;
}

export interface JobMatchAnalysis {
  jobTitle: string | null;
  titleComparison: TitleComparison | null;
  yearsMentioned: number | null;
  required: BucketCounts;
  niceToHave: BucketCounts;
  totals: BucketCounts & { missing: number };
  matches: RequirementMatchItem[];
  extraKeywords: ExtraKeywordMatch[];
  checks: ResumeCheckItem[];
  stats: {
    jobWords: number;
    resumeWords: number;
    resumeLines: number;
  };
}

const REPETITION_LIMIT = 6;

const TITLE_FORMS = new Map<string, string>();
for (const word of TITLE_WORDS) {
  TITLE_FORMS.set(fold(word.id), word.id);
  for (const form of word.forms) {
    TITLE_FORMS.set(fold(form), word.id);
  }
}

const TITLE_STOPWORDS = new Set([
  "de", "do", "da", "dos", "das", "of", "the", "and", "e", "y",
  "em", "en", "para", "for", "a", "an", "with", "com", "con", "in", "at",
]);

function normalizeTitleWords(title: string): string[] {
  return fold(title)
    .split(/[^\p{L}\p{N}+#]+/u)
    .filter((word) => word && !TITLE_STOPWORDS.has(word))
    .map((word) => TITLE_FORMS.get(word) ?? word)
    .filter((word) => !SENIORITY_WORD_IDS.has(word));
}

function compareJobTitle(jobTitle: string | null, resumeText: string): TitleComparison | null {
  if (!jobTitle) return null;
  const targetWords = [...new Set(normalizeTitleWords(jobTitle))];
  if (targetWords.length === 0) return null;

  // Compare against the resume's full word set (canonicalized through TITLE_WORDS).
  const resumeCanonicalWords = new Set(normalizeTitleWords(resumeText));
  const missingWords = targetWords.filter((w) => !resumeCanonicalWords.has(w));
  return {
    jobTitle,
    matched: missingWords.length === 0,
    missingWords,
  };
}

function matchSingleRequirement(
  req: ExtractedRequirement,
  resumeText: string,
): RequirementMatchItem {
  const isAlternativeGroup = req.terms.length > 1;

  // 1. Exact whole-token pass across the job's written term(s).
  for (let i = 0; i < req.terms.length; i += 1) {
    const rawTerm = req.terms[i];
    const entry = req.entries[i] ?? (req.category === "language" ? null : entryForTerm(rawTerm));
    const exact = findFormInText(resumeText, fold(rawTerm), { entry });
    if (exact) {
      return {
        id: req.id,
        term: req.term,
        kind: req.kind,
        category: req.category,
        status: "found",
        foundAs: isAlternativeGroup ? exact.matchedText : null,
        excerpt: exact.excerpt,
        matchCount: exact.count,
        isAlternativeGroup,
      };
    }
  }

  // 2. Synonym / alias / spoken-language pass.
  for (let i = 0; i < req.terms.length; i += 1) {
    const rawTerm = req.terms[i];
    const asWritten = fold(rawTerm);
    const spoken = req.category === "language" ? spokenLanguageForms(rawTerm) : null;
    const entry = spoken ? null : (req.entries[i] ?? entryForTerm(rawTerm));

    const aliasForms = (spoken ?? (entry ? formsOf(entry) : [])).filter((f) => f !== asWritten);
    for (const candidate of aliasForms) {
      const hit = findFormInText(resumeText, candidate, { entry });
      if (hit) {
        return {
          id: req.id,
          term: req.term,
          kind: req.kind,
          category: req.category,
          status: "synonym",
          foundAs: hit.matchedText,
          excerpt: hit.excerpt,
          matchCount: hit.count,
          isAlternativeGroup,
        };
      }
    }

    // 3. Implication pass (e.g., PostgreSQL implies SQL, Next.js implies React, HubSpot implies CRM).
    if (entry) {
      for (const implying of entriesImplying(entry)) {
        for (const form of formsOf(implying)) {
          const hit = findFormInText(resumeText, form, { entry: implying });
          if (hit) {
            return {
              id: req.id,
              term: req.term,
              kind: req.kind,
              category: req.category,
              status: "synonym",
              foundAs: hit.matchedText,
              excerpt: hit.excerpt,
              matchCount: hit.count,
              isAlternativeGroup,
            };
          }
        }
      }
    }
  }

  return {
    id: req.id,
    term: req.term,
    kind: req.kind,
    category: req.category,
    status: "notFound",
    foundAs: null,
    excerpt: null,
    matchCount: 0,
    isAlternativeGroup,
  };
}

function summarizeBucket(items: RequirementMatchItem[]): BucketCounts {
  let exact = 0;
  let synonym = 0;
  for (const item of items) {
    if (item.status === "found") exact += 1;
    else if (item.status === "synonym") synonym += 1;
  }
  return {
    found: exact + synonym,
    exact,
    synonym,
    total: items.length,
  };
}

const EMAIL_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i;
const PHONE_RE =
  /(?:\+\d{1,3}[\s.-]?(?:\(\d{1,4}\)|\d{1,4})(?:[\s.-]?\d{2,5}){2,3}\b|(?:\(\d{2,3}\)|\b\d{2,3})[\s.-]\d{3,5}[\s.-]\d{3,4}\b)/;
const LINK_RE = /\b(?:linkedin\.com\/in\/|github\.com\/|https?:\/\/[a-z0-9.-]+\.[a-z]{2,})/i;
const PURE_YEAR_RANGE_RE = /\b(?:19|20)\d{2}\s*(?:[-–—to/a]+\s*(?:(?:19|20)\d{2}|present|atual|current|actualidad))?\b/gi;
const METRIC_RE = /(?:\b\d+(?:[.,]\d+)?\s*(?:%|\+|k\b|m\b|b\b|mil\b|x\b)|(?:R\$|US\$|€|£|\$)\s*\d|\b\d{1,3}(?:[.,]\d{3})+\b|\b(?:increased|reduced|grew|saved|managed|led|launched|closed|delivered|built|handled|maintained|cut|boosted|raised|improved|aumentei|reduzi|gerenciei|liderei|atendi|entreguei|alcancei|economizei|aumente|reduje|gestione|lidere|atendi|logre|ahorre)\b[^.\n]{0,45}\b\d+\b|\b\d+\+?\s*(?:accounts?|clients?|customers?|users?|projects?|teams?|people|engineers?|reports?|stores?|tickets?|calls?|hours?|days?|weeks?|months?|clientes?|contas?|usu[aá]rios?|projetos?|pessoas?|equipes?|chamados?|cuentas?|proyectos?|personas?|equipos?)\b)/i;
const PHOTO_MENTION_RE = /\b(foto\s*3x4|foto\s+anexa|com\s+foto|photo\s+attached|headshot|fotograf[ií]a\s+adjunta)\b/i;

const ID_NUMBERS = ALL_LEXICONS.flatMap((l) => l.idNumbers);
const MARITAL_TERMS = [...new Set(ALL_LEXICONS.flatMap((l) => l.maritalStatus))];
const BIRTH_TERMS = [...new Set(ALL_LEXICONS.flatMap((l) => l.dateOfBirth))];
const AGE_PATTERNS = ALL_LEXICONS.flatMap((l) => l.age);
const HEALTH_TERMS = [...new Set(ALL_LEXICONS.flatMap((l) => l.health))];
const STREET_PATTERNS = ALL_LEXICONS.flatMap((l) => l.streetAddress);
const WEAK_OPENERS = [...new Set(ALL_LEXICONS.flatMap((l) => l.weakOpeners.map(fold)))];
const CLICHES = [...new Set(ALL_LEXICONS.flatMap((l) => l.cliches))];

function runResumeChecks(
  resumeText: string,
  matches: RequirementMatchItem[],
  locale: Locale,
): ResumeCheckItem[] {
  const lines = resumeText
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  // 1. Contact info check (email, phone, LinkedIn/link)
  const hasEmail = EMAIL_RE.test(resumeText);
  const hasPhone = PHONE_RE.test(resumeText);
  const hasLink = LINK_RE.test(resumeText);
  const contactStatus: CheckStatus = !hasEmail
    ? "issue"
    : hasPhone || hasLink
      ? "pass"
      : "attention";

  // 2. Quantified results check (digits/%, currency outside pure dates & contact header)
  let metricLines = 0;
  for (const line of lines) {
    if (EMAIL_RE.test(line) && line.length < 100) continue;
    // Strip year ranges, phone numbers, and postal codes before testing for metrics.
    const cleaned = line
      .replace(PHONE_RE, " ")
      .replace(PURE_YEAR_RANGE_RE, " ")
      .replace(/\b\d{5}-\d{3}\b/g, " ");
    if (METRIC_RE.test(cleaned)) {
      metricLines += 1;
    }
  }
  const metricsStatus: CheckStatus =
    metricLines >= 3 ? "pass" : metricLines >= 1 ? "attention" : "issue";

  // 3. Word count / length balance check
  const wordCount = countWords(resumeText);
  const lengthStatus: CheckStatus =
    wordCount >= 240 && wordCount <= 950
      ? "pass"
      : wordCount < 150 || wordCount > 1150
        ? "issue"
        : "attention";

  // 4. Keyword repetition / stuffing check (mirrors CV Sapiens's job-match.ts thresholds)
  const repeatedTerms: Array<{ term: string; count: number }> = [];
  for (const item of matches) {
    if (item.matchCount > REPETITION_LIMIT) {
      repeatedTerms.push({ term: item.term, count: item.matchCount });
    }
  }
  let hasKeywordBlock = false;
  for (const line of lines) {
    const parts = line
      .split(/[,;|•·]/)
      .map((part) => part.trim())
      .filter(Boolean);
    if (parts.length >= 12) {
      const avgWords =
        parts.reduce((sum, part) => sum + part.split(/\s+/).length, 0) / parts.length;
      if (avgWords <= 2.5) {
        hasKeywordBlock = true;
        break;
      }
    }
  }
  const repetitionStatus: CheckStatus =
    repeatedTerms.length > 0 || hasKeywordBlock ? "attention" : "pass";

  // 5. Personal data privacy check (mirrors personal-data.ts + locale norms)
  const policy = LEXICONS[locale].personalData;
  const personalDataFlags: NonNullable<ResumeCheckItem["details"]["personalDataFlags"]> = [];

  const foundId = ID_NUMBERS.find((id) => id.pattern.test(resumeText));
  if (foundId && policy.idNumber) {
    personalDataFlags.push({ kind: "idNumber", document: foundId.document });
  }
  if (policy.maritalStatus && MARITAL_TERMS.some((term) => containsPhrase(resumeText, term))) {
    personalDataFlags.push({ kind: "maritalStatus" });
  }
  if (
    policy.dateOfBirth &&
    (BIRTH_TERMS.some((term) => containsPhrase(resumeText, term)) ||
      AGE_PATTERNS.some((pattern) => pattern.test(resumeText)))
  ) {
    personalDataFlags.push({ kind: "dateOfBirth" });
  }
  if (policy.health && HEALTH_TERMS.some((term) => containsPhrase(resumeText, term))) {
    personalDataFlags.push({ kind: "health" });
  }
  if (policy.streetAddress && STREET_PATTERNS.some((pattern) => pattern.test(resumeText))) {
    personalDataFlags.push({ kind: "streetAddress" });
  }
  if (PHOTO_MENTION_RE.test(resumeText)) {
    personalDataFlags.push({ kind: "photo" });
  }

  const hasSeverePersonalData = personalDataFlags.some(
    (flag) => flag.kind === "idNumber" || flag.kind === "health",
  );
  const personalDataStatus: CheckStatus =
    personalDataFlags.length === 0
      ? "pass"
      : hasSeverePersonalData
        ? "issue"
        : "attention";

  // 6. Duty openers & clichés check (mirrors openers.ts + wording.ts)
  const weakExamples: string[] = [];
  for (const line of lines) {
    const start = fold(line).replace(/^[^\p{L}]+/u, "");
    const hit = WEAK_OPENERS.find(
      (opener) =>
        start === opener || start.startsWith(`${opener} `) || start.startsWith(`${opener},`),
    );
    if (hit && weakExamples.length < 3) {
      const cleanLine = line.replace(/^[-•·*–—]\s*/, "").trim();
      const firstWords = cleanLine.split(/\s+/).slice(0, 4).join(" ");
      if (!weakExamples.includes(firstWords)) {
        weakExamples.push(firstWords);
      }
    }
  }
  const clicheExamples = CLICHES.filter((phrase) => containsPhrase(resumeText, phrase)).slice(0, 3);
  const wordingStatus: CheckStatus =
    weakExamples.length === 0 && clicheExamples.length === 0 ? "pass" : "attention";

  return [
    {
      id: "contact",
      status: contactStatus,
      details: { hasEmail, hasPhone, hasLink },
    },
    {
      id: "metrics",
      status: metricsStatus,
      details: { metricLines },
    },
    {
      id: "length",
      status: lengthStatus,
      details: { wordCount },
    },
    {
      id: "repetition",
      status: repetitionStatus,
      details: { repeatedTerms, hasKeywordBlock },
    },
    {
      id: "personalData",
      status: personalDataStatus,
      details: { personalDataFlags },
    },
    {
      id: "wording",
      status: wordingStatus,
      details: { weakExamples, clicheExamples },
    },
  ];
}

/**
 * Runs CV Sapiens's deterministic job match and resume health check locally in memory.
 * Zero AI calls, zero network calls, zero arbitrary fake percentages.
 */
export function analyzeJobMatch(
  jobText: string,
  resumeText: string,
  locale: Locale,
): JobMatchAnalysis {
  const profile = extractJobProfile(jobText);
  const matches = profile.requirements.map((req) => matchSingleRequirement(req, resumeText));

  const requiredMatches = matches.filter((m) => m.kind === "required");
  const niceMatches = matches.filter((m) => m.kind === "nice");

  const required = summarizeBucket(requiredMatches);
  const niceToHave = summarizeBucket(niceMatches);
  const totalFound = required.found + niceToHave.found;
  const totalCount = required.total + niceToHave.total;

  const extraKeywords: ExtraKeywordMatch[] = profile.extraKeywords.map((term) => {
    const entry = entryForTerm(term);
    const exact = findFormInText(resumeText, fold(term), { entry });
    if (exact) {
      return { term, found: true, foundAs: null };
    }
    if (entry) {
      for (const form of formsOf(entry)) {
        const hit = findFormInText(resumeText, form, { entry });
        if (hit) return { term, found: true, foundAs: hit.matchedText };
      }
      for (const implying of entriesImplying(entry)) {
        for (const form of formsOf(implying)) {
          const hit = findFormInText(resumeText, form, { entry: implying });
          if (hit) return { term, found: true, foundAs: hit.matchedText };
        }
      }
    }
    return { term, found: false, foundAs: null };
  });

  const checks = runResumeChecks(resumeText, matches, locale);

  return {
    jobTitle: profile.jobTitle,
    titleComparison: compareJobTitle(profile.jobTitle, resumeText),
    yearsMentioned: profile.yearsMentioned,
    required,
    niceToHave,
    totals: {
      found: totalFound,
      exact: required.exact + niceToHave.exact,
      synonym: required.synonym + niceToHave.synonym,
      missing: totalCount - totalFound,
      total: totalCount,
    },
    matches,
    extraKeywords,
    checks,
    stats: {
      jobWords: countWords(jobText),
      resumeWords: countWords(resumeText),
      resumeLines: resumeText
        .split(/\n+/)
        .map((l) => l.trim())
        .filter(Boolean).length,
    },
  };
}
