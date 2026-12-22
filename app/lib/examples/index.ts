import type { Locale } from "../i18n/config";
import { PROFESSION_SEEDS_EN } from "./data-en";
import { PROFESSION_SEEDS_ES } from "./data-es";
import { PROFESSION_SEEDS_PT_BR } from "./data-pt-br";
import { PROFESSION_GUIDANCE } from "./guidance";
import type {
  ProfessionGuidance,
  ProfessionResumeDataset,
  ProfessionResumeSeed,
  ProfessionTemplateId,
} from "./types";

const DATASETS: Record<Locale, ProfessionResumeDataset> = {
  en: PROFESSION_SEEDS_EN,
  "pt-BR": PROFESSION_SEEDS_PT_BR,
  es: PROFESSION_SEEDS_ES,
};

export function getExampleResumeSeed(
  id: ProfessionTemplateId,
  locale: Locale,
): ProfessionResumeSeed {
  return DATASETS[locale][id];
}

export function getExampleGuidance(
  id: ProfessionTemplateId,
): ProfessionGuidance {
  return PROFESSION_GUIDANCE[id];
}

export * from "./types";
export * from "./document-strings";
export * from "./catalog";
export * from "./guidance";
