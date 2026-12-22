import type { Locale } from "../lib/i18n/config";
import { APP_URLS, content as enContent } from "./en";
import { content as esContent } from "./es";
import { content as ptBrContent } from "./pt-br";
import type { Content } from "./types";

export { APP_URLS };
export type { Content };

const CONTENT_BY_LOCALE: Record<Locale, Content> = {
  en: enContent,
  "pt-BR": ptBrContent,
  es: esContent,
};

export function getContent(locale: Locale = "en"): Content {
  return CONTENT_BY_LOCALE[locale];
}
