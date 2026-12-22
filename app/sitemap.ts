import type { MetadataRoute } from "next";
import { getBlogSitemapEntries } from "./lib/blog";
import { getExampleSitemapEntries } from "./lib/examples";
import { LOCALES, absoluteUrl, homePath } from "./lib/i18n/config";
import { getJobMatchSitemapEntries } from "./lib/job-match";
import { getTemplateSitemapEntries } from "./lib/templates";

function getHomeSitemapEntries(): MetadataRoute.Sitemap {
  const languages: Record<string, string> = {
    en: absoluteUrl(homePath("en")),
    "pt-BR": absoluteUrl(homePath("pt-BR")),
    es: absoluteUrl(homePath("es")),
    "x-default": absoluteUrl(homePath("en")),
  };

  return LOCALES.map((locale) => ({
    url: absoluteUrl(homePath(locale)),
    lastModified: "2026-12-21",
    changeFrequency: "weekly",
    priority: 1,
    alternates: {
      languages,
    },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...getHomeSitemapEntries(),
    ...getTemplateSitemapEntries(),
    ...getExampleSitemapEntries(),
    ...getJobMatchSitemapEntries(),
    ...getBlogSitemapEntries(),
  ];
}
