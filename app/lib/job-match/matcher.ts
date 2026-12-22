import type { SkillEntry } from "./skills/dictionary";
import { SKILLS } from "./skills/dictionary";
import { extractExcerpt, fold, foldWithMap } from "./text";

/**
 * Deterministic token-boundary matcher ported from CV Sapiens's resume-analysis engine.
 * Text and phrases are folded (case, accents) and matched on whole tokens:
 * "Java" is not in "JavaScript", "SQL" is not in "NoSQL", "C" is not in "C++",
 * "Node" is not in "Node.js", "Go" is not in "go-to", "R" is not in "R$ 500".
 */

const WORD = /[\p{L}\p{N}]/u;

function isWordChar(char: string | undefined): boolean {
  return char !== undefined && WORD.test(char);
}

/**
 * Characters that join two words into one token when letters sit on both
 * sides: "node.js", "fp&a", and a hyphen after a short name ("go-to", "c-level").
 * A hyphen after a longer name is a compound ("Terraform-managed") and the name
 * still counts.
 */
function joins(
  char: string | undefined,
  neighbour: string | undefined,
  phraseLength: number,
): boolean {
  if (char === undefined || !isWordChar(neighbour)) return false;
  if (char === "." || char === "&") return true;
  return char === "-" && phraseLength <= 3;
}

/** Whether the match at [start, end) stands as its own token. */
export function hasBoundaries(text: string, start: number, end: number): boolean {
  const length = end - start;
  const before = text[start - 1];
  if (isWordChar(before)) return false;
  if (joins(before, text[start - 2], length)) return false;
  if (before === "+" || before === "#") return false;

  const after = text[end];
  if (isWordChar(after)) return false;
  if (after !== undefined && "+#$".includes(after)) return false;
  if (joins(after, text[end + 1], length)) return false;
  return true;
}

/** Start offsets of whole-token occurrences of a folded phrase in folded text. */
export function findPhrase(foldedText: string, foldedPhrase: string): number[] {
  const phrase = foldedPhrase.trim();
  if (!phrase) return [];
  const positions: number[] = [];
  let from = 0;
  for (;;) {
    const index = foldedText.indexOf(phrase, from);
    if (index === -1) return positions;
    if (hasBoundaries(foldedText, index, index + phrase.length)) {
      positions.push(index);
    }
    from = index + 1;
  }
}

const BY_FORM = new Map<string, SkillEntry>();
for (const entry of SKILLS) {
  for (const form of [entry.name, ...entry.aliases]) {
    BY_FORM.set(fold(form), entry);
  }
}

const IMPLIED_BY = new Map<string, SkillEntry[]>();
for (const entry of SKILLS) {
  for (const implied of entry.implies ?? []) {
    IMPLIED_BY.set(implied, [...(IMPLIED_BY.get(implied) ?? []), entry]);
  }
}

/** The dictionary entry a job's term names, if any ("k8s" → Kubernetes). */
export function entryForTerm(term: string): SkillEntry | null {
  const folded = fold(term).trim();
  return BY_FORM.get(folded) ?? BY_FORM.get(folded.replace(/\s*\(.*\)$/, "")) ?? null;
}

export function formsOf(entry: SkillEntry): string[] {
  return [entry.name, ...entry.aliases].map(fold);
}

/** Skills that imply this one: someone with PostgreSQL has SQL. */
export function entriesImplying(entry: SkillEntry): SkillEntry[] {
  return IMPLIED_BY.get(entry.id) ?? [];
}

/** Spoken languages across en, pt-BR and es (kept outside SKILLS on purpose). */
export const SPOKEN_LANGUAGES: ReadonlyArray<{
  id: string;
  forms: readonly string[];
}> = [
  { id: "english", forms: ["english", "ingles", "inglês", "inglés"] },
  { id: "portuguese", forms: ["portuguese", "portugues", "português", "portugués"] },
  { id: "spanish", forms: ["spanish", "espanhol", "español", "espanol", "castellano"] },
  { id: "french", forms: ["french", "frances", "francês", "francés"] },
  { id: "german", forms: ["german", "alemao", "alemão", "alemán", "aleman"] },
  { id: "italian", forms: ["italian", "italiano"] },
  { id: "mandarin", forms: ["mandarin", "chinese", "chines", "chinês", "chino", "mandarim", "mandarín"] },
  { id: "japanese", forms: ["japanese", "japones", "japonês", "japonés"] },
];

export function spokenLanguageForms(term: string): string[] | null {
  const folded = fold(term).trim();
  const group = SPOKEN_LANGUAGES.find((lang) => lang.forms.map(fold).includes(folded));
  return group ? [...new Set(group.forms.map(fold))] : null;
}

const SENTENCE_BREAK = /(?<=[.!?;])\s+|\n+/;

/** "to excel in this role" is a verb, not the spreadsheet. */
export function isExcelVerb(folded: string, start: number, length: number): boolean {
  return (
    /\bto\s+$/.test(folded.slice(Math.max(0, start - 4), start)) ||
    /^\s+(at|in|as)\b/.test(folded.slice(start + length, start + length + 4))
  );
}

export function hasContext(
  foldedSentence: string,
  form: string,
  context: string[],
): boolean {
  const words = context.map(fold);
  if (words.includes(form)) return true;
  return words.some((word) => word !== form && findPhrase(foldedSentence, word).length > 0);
}

export interface FormMatchResult {
  /** Exact surface substring matched in the user's original text (preserves casing & accents). */
  matchedText: string;
  /** Short readable excerpt from the line/sentence where the match occurred. */
  excerpt: string;
  /** Total valid occurrences of this form in the text. */
  count: number;
}

/**
 * Finds occurrences of `form` (already folded) in plain text, preserving the exact
 * surface form and snippet from the user's resume, while respecting context guards
 * (Go, R, Spring, Excel, etc.).
 *
 * `structured` marks short skill-list lines (e.g., "Skills: Go, R, Rust, SQL")
 * where bare names don't need narrative sentence context.
 */
export function findFormInText(
  text: string,
  form: string,
  options: { entry?: SkillEntry | null; structured?: boolean } = {},
): FormMatchResult | null {
  const sentences = options.structured ? [text] : text.split(SENTENCE_BREAK);
  let firstMatchedText: string | null = null;
  let firstExcerpt: string | null = null;
  let totalCount = 0;

  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed) continue;
    const { folded, startMap, endMap } = foldWithMap(trimmed);
    const positions = findPhrase(folded, form);
    if (positions.length === 0) continue;

    // Short comma/bullet skill lines behave like structured skill lists.
    const looksLikeSkillLine =
      options.structured === true ||
      (/^(skills|habilidades|competencias|competências|stack|tech stack|ferramentas|herramientas|tools|idiomas|languages)\s*[:\-–—]/i.test(
        trimmed,
      ) &&
        trimmed.length <= 240);

    for (const position of positions) {
      if (options.entry?.id === "excel" && isExcelVerb(folded, position, form.length)) {
        continue;
      }
      if (
        !looksLikeSkillLine &&
        options.entry?.context &&
        !hasContext(folded, form, options.entry.context)
      ) {
        continue;
      }
      totalCount += 1;
      if (firstMatchedText === null) {
        const origStart = startMap[position] ?? 0;
        const lastIdx = Math.min(position + form.length - 1, endMap.length - 1);
        const origEnd = endMap[lastIdx] ?? trimmed.length;
        firstMatchedText = trimmed.slice(origStart, origEnd);
        firstExcerpt = extractExcerpt(trimmed, origStart, origEnd);
      }
    }
  }

  if (firstMatchedText === null || firstExcerpt === null) return null;
  return {
    matchedText: firstMatchedText,
    excerpt: firstExcerpt,
    count: totalCount,
  };
}

/** Whether text contains a form (boolean convenience wrapper). */
export function containsForm(
  text: string,
  form: string,
  options: { entry?: SkillEntry | null; structured?: boolean } = {},
): boolean {
  return findFormInText(text, form, options) !== null;
}

/** Whole-token occurrences of a form across texts, for repetition checks. */
export function countForm(texts: string[], form: string): number {
  return texts.reduce((total, text) => total + findPhrase(fold(text), form).length, 0);
}
