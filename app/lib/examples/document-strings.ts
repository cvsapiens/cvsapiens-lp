import type { Locale } from "../i18n/config";
import type { ProfessionProficiency, ProfessionSkillLevel } from "./types";

/**
 * Resume document strings ported from ../cvsapiens/src/utils/document-locale.ts
 * so our HTML resume previews match CV Sapiens's exact localized headings and dates.
 */
interface ResumeDocumentLocaleStrings {
  months: readonly string[];
  present: string;
  sectionTitles: {
    professionalSummary: string;
    employmentHistory: string;
    skills: string;
    education: string;
    languages: string;
  };
  proficiency: Record<ProfessionProficiency, string>;
  skillLevel: Record<ProfessionSkillLevel, string>;
}

const STRINGS: Record<Locale, ResumeDocumentLocaleStrings> = {
  en: {
    months: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ],
    present: "Present",
    sectionTitles: {
      professionalSummary: "Professional Summary",
      employmentHistory: "Employment History",
      skills: "Skills",
      education: "Education",
      languages: "Languages",
    },
    proficiency: {
      Basic: "Basic",
      Conversational: "Conversational",
      Fluent: "Fluent",
      Native: "Native",
    },
    skillLevel: {
      None: "",
      Beginner: "Beginner",
      Intermediate: "Intermediate",
      Advanced: "Advanced",
      Expert: "Expert",
    },
  },
  "pt-BR": {
    months: [
      "jan",
      "fev",
      "mar",
      "abr",
      "mai",
      "jun",
      "jul",
      "ago",
      "set",
      "out",
      "nov",
      "dez",
    ],
    present: "Atual",
    sectionTitles: {
      professionalSummary: "Resumo Profissional",
      employmentHistory: "Experiência Profissional",
      skills: "Habilidades",
      education: "Formação Acadêmica",
      languages: "Idiomas",
    },
    proficiency: {
      Basic: "Básico",
      Conversational: "Conversação",
      Fluent: "Fluente",
      Native: "Nativo",
    },
    skillLevel: {
      None: "",
      Beginner: "Iniciante",
      Intermediate: "Intermediário",
      Advanced: "Avançado",
      Expert: "Especialista",
    },
  },
  es: {
    months: [
      "ene",
      "feb",
      "mar",
      "abr",
      "may",
      "jun",
      "jul",
      "ago",
      "sept",
      "oct",
      "nov",
      "dic",
    ],
    present: "Actualidad",
    sectionTitles: {
      professionalSummary: "Perfil Profesional",
      employmentHistory: "Experiencia Laboral",
      skills: "Habilidades",
      education: "Formación",
      languages: "Idiomas",
    },
    proficiency: {
      Basic: "Básico",
      Conversational: "Conversacional",
      Fluent: "Fluido",
      Native: "Nativo",
    },
    skillLevel: {
      None: "",
      Beginner: "Principiante",
      Intermediate: "Intermedio",
      Advanced: "Avanzado",
      Expert: "Experto",
    },
  },
};

export function getDocumentStrings(locale: Locale): ResumeDocumentLocaleStrings {
  return STRINGS[locale];
}

export function formatResumeMonth(
  value: string | undefined,
  locale: Locale,
): string {
  if (!value) return "";
  const match = /^(\d{4})(?:-(\d{1,2}))?/.exec(value.trim());
  if (!match) return value;
  const [, year, month] = match;
  if (!month) return year;
  const monthIndex = Number(month) - 1;
  const name = STRINGS[locale].months[monthIndex];
  return name ? `${name} ${year}` : year;
}

export function formatResumeDateRange(
  start: string | undefined,
  end: string | undefined,
  current: boolean | undefined,
  locale: Locale,
): string {
  if (!start) return "";
  const from = formatResumeMonth(start, locale);
  if (current) return `${from} - ${STRINGS[locale].present}`;
  if (end) return `${from} - ${formatResumeMonth(end, locale)}`;
  return from;
}

export function localizeProficiency(
  proficiency: ProfessionProficiency,
  locale: Locale,
): string {
  return STRINGS[locale].proficiency[proficiency];
}
