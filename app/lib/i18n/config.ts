import type { Metadata } from "next";

export type Locale = "en" | "pt-BR" | "es";

export const LOCALES: readonly Locale[] = ["en", "pt-BR", "es"] as const;

export const SITE_URL = "https://cvsapiens.com";

export const LOCALE_PREFIX: Record<Locale, string> = {
  en: "",
  "pt-BR": "/pt-br",
  es: "/es",
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: "en",
  "pt-BR": "pt-BR",
  es: "es",
};

export const LOCALE_OG: Record<Locale, string> = {
  en: "en_US",
  "pt-BR": "pt_BR",
  es: "es_ES",
};

export const LOCALE_LABELS: Record<Locale, { short: string; native: string }> = {
  en: { short: "EN", native: "English" },
  "pt-BR": { short: "PT", native: "Português (BR)" },
  es: { short: "ES", native: "Español" },
};

export function homePath(locale: Locale): string {
  return locale === "en" ? "/" : LOCALE_PREFIX[locale];
}

export function templatesPath(locale: Locale, slug?: string): string {
  const base =
    locale === "pt-BR"
      ? "/pt-br/modelos-de-curriculo"
      : locale === "es"
        ? "/es/plantillas-de-curriculum"
        : "/templates";
  return slug ? `${base}/${slug}` : base;
}

export function examplesPath(locale: Locale, slug?: string): string {
  const base =
    locale === "pt-BR"
      ? "/pt-br/exemplos-de-curriculo"
      : locale === "es"
        ? "/es/ejemplos-de-curriculum"
        : "/resume-examples";
  return slug ? `${base}/${slug}` : base;
}

export function jobMatchPath(locale: Locale): string {
  if (locale === "pt-BR") return "/pt-br/verificador-ats";
  if (locale === "es") return "/es/verificador-ats";
  return "/job-match";
}

export function blogPath(locale: Locale, slug?: string): string {
  const base = `${LOCALE_PREFIX[locale]}/blog`;
  return slug ? `${base}/${slug}` : base;
}

export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}

export function buildAlternates(
  paths: Partial<Record<Locale, string>>,
  currentLocale: Locale,
): NonNullable<Metadata["alternates"]> {
  const current = paths[currentLocale] ?? homePath(currentLocale);
  const languages: Record<string, string> = {};

  if (paths.en) {
    languages.en = absoluteUrl(paths.en);
    languages["x-default"] = absoluteUrl(paths.en);
  }
  if (paths["pt-BR"]) {
    languages["pt-BR"] = absoluteUrl(paths["pt-BR"]);
  }
  if (paths.es) {
    languages.es = absoluteUrl(paths.es);
  }

  return {
    canonical: absoluteUrl(current),
    languages,
  };
}

export function buildAllLocalePaths(
  builder: (locale: Locale) => string,
): Record<Locale, string> {
  return {
    en: builder("en"),
    "pt-BR": builder("pt-BR"),
    es: builder("es"),
  };
}
