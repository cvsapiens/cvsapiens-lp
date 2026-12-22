import type { Locale } from "../i18n/config";

/**
 * Word lists per document language, ported from CV Sapiens's resume-analysis engine.
 * Detection reads every language's list because people mix languages in one resume;
 * how strongly a personal-data signal is treated follows the active locale's norms.
 */

export type IdDocument = "ssn" | "cpf" | "rg" | "dni" | "nie";
export type FindingSeverity = "issue" | "suggestion";

export interface Lexicon {
  weakOpeners: string[];
  cliches: string[];
  firstPersonStarts: string[];
  maritalStatus: string[];
  dateOfBirth: string[];
  age: RegExp[];
  health: string[];
  streetAddress: RegExp[];
  idNumbers: Array<{ document: IdDocument; pattern: RegExp }>;
  personalData: {
    idNumber: FindingSeverity | null;
    maritalStatus: FindingSeverity | null;
    dateOfBirth: FindingSeverity | null;
    health: FindingSeverity | null;
    streetAddress: FindingSeverity | null;
  };
}

export const LEXICONS: Record<Locale, Lexicon> = {
  en: {
    weakOpeners: [
      "responsible for",
      "worked on",
      "helped",
      "helped to",
      "assisted",
      "assisted with",
      "assisted in",
      "tasked with",
      "duties included",
      "in charge of",
      "participated in",
      "involved in",
    ],
    cliches: [
      "team player",
      "results-driven",
      "results driven",
      "results-oriented",
      "hard-working",
      "hardworking",
      "go-getter",
      "self-starter",
      "think outside the box",
      "proven track record",
      "synergy",
      "dynamic professional",
      "detail-oriented",
    ],
    firstPersonStarts: ["i", "my", "me"],
    maritalStatus: ["marital status", "married", "divorced", "widowed"],
    dateOfBirth: ["date of birth", "birth date", "born on", "dob"],
    age: [/\b\d{2}\s+years\s+old\b/i, /\bage:\s*\d{2}\b/i],
    health: ["health condition", "medical condition", "chronic illness"],
    streetAddress: [
      /\b\d{1,5}\s+\p{L}+(?:\s+\p{L}+)*\s+(street|st\.|avenue|ave\.?|road|rd\.|boulevard|blvd\.?)(?=\s|,|$)/iu,
      /\bapt\.?\s*\d+/i,
    ],
    idNumbers: [{ document: "ssn", pattern: /\b\d{3}-\d{2}-\d{4}\b/ }],
    personalData: {
      idNumber: "issue",
      maritalStatus: "issue",
      dateOfBirth: "issue",
      health: "issue",
      streetAddress: "suggestion",
    },
  },
  "pt-BR": {
    weakOpeners: [
      "responsável por",
      "responsável pela",
      "responsável pelo",
      "fui responsável",
      "trabalhei em",
      "trabalhei com",
      "ajudei",
      "auxiliei",
      "participei de",
      "participei do",
      "participei da",
      "encarregado de",
      "encarregada de",
      "envolvido em",
      "envolvida em",
    ],
    cliches: [
      "proativo",
      "proativa",
      "pró-ativo",
      "pró-ativa",
      "dinâmico",
      "dinâmica",
      "focado em resultados",
      "focada em resultados",
      "orientado a resultados",
      "orientada a resultados",
      "vestir a camisa",
      "perfil multitarefa",
      "facilidade de aprendizado",
    ],
    firstPersonStarts: ["eu", "meu", "minha"],
    maritalStatus: [
      "estado civil",
      "casado",
      "casada",
      "solteiro",
      "solteira",
      "divorciado",
      "divorciada",
      "viúvo",
      "viúva",
    ],
    dateOfBirth: ["data de nascimento", "nascido em", "nascida em"],
    age: [/\b\d{2}\s+anos\s+de\s+idade\b/i, /\bidade:\s*\d{2}\b/i],
    health: ["condição de saúde", "problema de saúde", "doença crônica"],
    streetAddress: [
      /\b(rua|r\.|avenida|av\.|travessa|alameda|rodovia)\s+\p{L}/iu,
      /\bcep:?\s*\d{5}-?\d{3}\b/i,
      /\b\d{5}-\d{3}\b/,
    ],
    idNumbers: [
      { document: "cpf", pattern: /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/ },
      { document: "cpf", pattern: /\bcpf:?\s*\d{11}\b/i },
      { document: "rg", pattern: /\brg:?\s*[\d.]{7,12}-?[\dxX]?\b/i },
    ],
    personalData: {
      idNumber: "issue",
      maritalStatus: "suggestion",
      dateOfBirth: "suggestion",
      // PcD is often declared on purpose for Brazil's hiring quotas; health is not flagged.
      health: null,
      streetAddress: "suggestion",
    },
  },
  es: {
    weakOpeners: [
      "responsable de",
      "fui responsable",
      "encargado de",
      "encargada de",
      "trabajé en",
      "ayudé a",
      "asistí en",
      "participé en",
      "involucrado en",
      "involucrada en",
    ],
    cliches: [
      "proactivo",
      "proactiva",
      "orientado a resultados",
      "orientada a resultados",
      "dinámico",
      "dinámica",
      "pensar fuera de la caja",
      "trabajador incansable",
      "trabajadora incansable",
      "don de gentes",
    ],
    firstPersonStarts: ["yo", "mi", "mis"],
    maritalStatus: [
      "estado civil",
      "casado",
      "casada",
      "soltero",
      "soltera",
      "divorciado",
      "divorciada",
      "viudo",
      "viuda",
    ],
    dateOfBirth: ["fecha de nacimiento", "nacido el", "nacida el"],
    age: [/\b\d{2}\s+años\s+de\s+edad\b/i, /\bedad:\s*\d{2}\b/i],
    health: ["discapacidad", "condición médica", "enfermedad crónica", "estado de salud"],
    streetAddress: [
      /\b(calle|c\/|avenida|avda\.?|av\.|paseo|plaza)\s+\p{L}/iu,
      /\bc\.?p\.?:?\s*\d{5}\b/i,
    ],
    idNumbers: [
      { document: "dni", pattern: /\b\d{8}-?[a-z]\b/i },
      { document: "nie", pattern: /\b[xyz]-?\d{7}-?[a-z]\b/i },
    ],
    personalData: {
      idNumber: "issue",
      maritalStatus: "suggestion",
      // Date of birth is still common on some Spanish CVs.
      dateOfBirth: null,
      // Spain's Ley 15/2022 bans asking about health; it is never needed on a CV.
      health: "issue",
      streetAddress: "suggestion",
    },
  },
};

export const ALL_LEXICONS: Lexicon[] = Object.values(LEXICONS);
