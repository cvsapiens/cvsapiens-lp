/**
 * Pure text helpers ported from CV Sapiens's deterministic resume-analysis engine.
 * Zero external dependencies — runs entirely in the browser.
 */

export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Lowercase, NFKC, without accents: for comparing words, never for display. */
export function fold(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export interface FoldedTextMap {
  folded: string;
  /** For each UTF-16 index in `folded`, the start UTF-16 index in the original string. */
  startMap: number[];
  /** For each UTF-16 index in `folded`, the exclusive end UTF-16 index in the original string. */
  endMap: number[];
}

/**
 * Folds text while keeping an exact character-level map back to the original string,
 * so matched tokens can be sliced with their original casing and accents preserved.
 */
export function foldWithMap(text: string): FoldedTextMap {
  let folded = "";
  const startMap: number[] = [];
  const endMap: number[] = [];

  let i = 0;
  while (i < text.length) {
    const codePoint = text.codePointAt(i);
    const charLen = codePoint !== undefined && codePoint > 0xffff ? 2 : 1;
    // Group any trailing combining marks with their base character.
    let end = i + charLen;
    while (end < text.length) {
      const next = text[end];
      if (/\p{Diacritic}/u.test(next)) {
        end += 1;
      } else {
        break;
      }
    }

    const piece = fold(text.slice(i, end));
    for (let j = 0; j < piece.length; j += 1) {
      folded += piece[j];
      startMap.push(i);
      endMap.push(end);
    }

    i = end;
  }

  return { folded, startMap, endMap };
}

/** A djb2 hash in base 36: short, stable ids for findings and requirement rows. */
export function hashText(text: string): string {
  let hash = 5381;
  for (let index = 0; index < text.length; index += 1) {
    hash = (hash * 33) ^ text.charCodeAt(index);
  }
  return (hash >>> 0).toString(36);
}

/** True when the text contains the phrase as whole words, ignoring case and accents. */
export function containsPhrase(text: string, phrase: string): boolean {
  const folded = fold(text);
  const needle = fold(phrase)
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\s+/g, "\\s+");
  return new RegExp(`(^|[^\\p{L}\\p{N}])${needle}($|[^\\p{L}\\p{N}])`, "u").test(folded);
}

/** Extracts a concise, readable excerpt around [start, end) in a line/sentence. */
export function extractExcerpt(source: string, start: number, end: number, maxLength = 156): string {
  const cleaned = source.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLength) return cleaned;

  const half = Math.floor((maxLength - (end - start)) / 2);
  let sliceStart = Math.max(0, start - Math.max(24, half));
  let sliceEnd = Math.min(source.length, sliceStart + maxLength);

  if (sliceEnd - sliceStart < maxLength && sliceStart > 0) {
    sliceStart = Math.max(0, sliceEnd - maxLength);
  }

  // Snap to word boundaries where practical so excerpts never cut words in half.
  if (sliceStart > 0) {
    const nextSpace = source.indexOf(" ", sliceStart);
    if (nextSpace !== -1 && nextSpace < start) {
      sliceStart = nextSpace + 1;
    }
  }
  if (sliceEnd < source.length) {
    const prevSpace = source.lastIndexOf(" ", sliceEnd);
    if (prevSpace > end) {
      sliceEnd = prevSpace;
    }
  }

  const prefix = sliceStart > 0 ? "…" : "";
  const suffix = sliceEnd < source.length ? "…" : "";
  return `${prefix}${source.slice(sliceStart, sliceEnd).replace(/\s+/g, " ").trim()}${suffix}`;
}
