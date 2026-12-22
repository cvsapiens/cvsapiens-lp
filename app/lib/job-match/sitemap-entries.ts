import type { MetadataRoute } from "next";
import {
  LOCALES,
  absoluteUrl,
  buildAllLocalePaths,
  jobMatchPath,
} from "../i18n/config";

export function getJobMatchSitemapEntries(): MetadataRoute.Sitemap {
  const allPaths = buildAllLocalePaths(jobMatchPath);
  const languages: Record<string, string> = {
    en: absoluteUrl(allPaths.en),
    "pt-BR": absoluteUrl(allPaths["pt-BR"]),
    es: absoluteUrl(allPaths.es),
    "x-default": absoluteUrl(allPaths.en),
  };

  return LOCALES.map((locale) => ({
    url: absoluteUrl(allPaths[locale]),
    changeFrequency: "monthly" as const,
    priority: 0.9,
    alternates: {
      languages,
    },
  }));
}
