import type { MetadataRoute } from "next";
import {
  LOCALES,
  absoluteUrl,
  blogPath,
  buildAllLocalePaths,
  type Locale,
} from "../i18n/config";
import { atsCanvaArticle } from "./articles/ats-canva";
import { customerServiceSuccessArticle } from "./articles/customer-service-success";
import { latamEnglishRemoteArticle } from "./articles/latam-english-remote";
import { registeredNurseArticle } from "./articles/registered-nurse";
import { softwareEngineerArticle } from "./articles/software-engineer";
import { tailorToJobDescriptionArticle } from "./articles/tailor-to-job-description";
import type {
  BlogArticle,
  BlogArticleId,
  BlogArticlePreview,
  BlogArticleRecord,
  BlogCategoryId,
} from "./types";

export const BLOG_CATEGORIES: readonly BlogCategoryId[] = [
  "ats-parsing",
  "tailoring",
  "international",
  "profession-guides",
] as const;

export const BLOG_ARTICLE_RECORDS: readonly BlogArticleRecord[] = [
  atsCanvaArticle,
  tailorToJobDescriptionArticle,
  latamEnglishRemoteArticle,
  softwareEngineerArticle,
  customerServiceSuccessArticle,
  registeredNurseArticle,
] as const;

function resolveArticle(
  record: BlogArticleRecord,
  locale: Locale,
): BlogArticle {
  const localized = record.locales[locale];
  return {
    id: record.id,
    illustration: localized.sections
      .flatMap((section) => section.blocks)
      .find((block) => block.type === "illustration"),
    locale,
    category: record.category,
    publishedAt: record.publishedAt,
    updatedAt: record.updatedAt,
    relatedTemplateIds: record.relatedTemplateIds,
    relatedExampleIds: record.relatedExampleIds,
    relatedArticleIds: record.relatedArticleIds,
    primaryExampleId: record.primaryExampleId,
    ...localized,
  };
}

// The interactive category filter needs only card content, not entire articles.
export function getBlogArticlePreviews(locale: Locale): BlogArticlePreview[] {
  return BLOG_ARTICLE_RECORDS.map((record) => {
    const article = resolveArticle(record, locale);
    return {
      id: article.id,
      category: article.category,
      slug: article.slug,
      title: article.title,
      excerpt: article.excerpt,
      updatedAt: article.updatedAt,
      readingTimeMinutes: article.readingTimeMinutes,
      keyTakeaways: article.keyTakeaways,
      relatedExampleIds: article.relatedExampleIds,
      relatedTemplateIds: article.relatedTemplateIds,
      illustration: article.illustration,
    };
  });
}

export function getBlogArticleById(
  locale: Locale,
  id: BlogArticleId,
): BlogArticle | undefined {
  const record = BLOG_ARTICLE_RECORDS.find((item) => item.id === id);
  return record ? resolveArticle(record, locale) : undefined;
}

export function getBlogArticleBySlug(
  locale: Locale,
  slug: string,
): BlogArticle | undefined {
  const record = BLOG_ARTICLE_RECORDS.find(
    (item) => item.locales[locale].slug === slug,
  );
  return record ? resolveArticle(record, locale) : undefined;
}

export function getBlogArticleSlugs(locale: Locale): string[] {
  return BLOG_ARTICLE_RECORDS.map((record) => record.locales[locale].slug);
}

export function getBlogHubAlternatePaths(): Record<Locale, string> {
  return buildAllLocalePaths((locale) => blogPath(locale));
}

export function getBlogArticleAlternatePaths(
  articleId: BlogArticleId,
): Record<Locale, string> {
  const record = BLOG_ARTICLE_RECORDS.find((item) => item.id === articleId);
  if (!record) {
    return getBlogHubAlternatePaths();
  }
  return buildAllLocalePaths((locale) =>
    blogPath(locale, record.locales[locale].slug),
  );
}

export function getRelatedBlogArticles(
  locale: Locale,
  article: BlogArticle,
): BlogArticle[] {
  return article.relatedArticleIds
    .map((id) => getBlogArticleById(locale, id))
    .filter((item): item is BlogArticle => Boolean(item));
}

function buildSitemapLanguages(
  paths: Record<Locale, string>,
): Record<string, string> {
  return {
    en: absoluteUrl(paths.en),
    "pt-BR": absoluteUrl(paths["pt-BR"]),
    es: absoluteUrl(paths.es),
    "x-default": absoluteUrl(paths.en),
  };
}

export function getBlogSitemapEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const hubPaths = getBlogHubAlternatePaths();
  const hubLanguages = buildSitemapLanguages(hubPaths);
  const latestUpdate = BLOG_ARTICLE_RECORDS.reduce(
    (latest, record) => (record.updatedAt > latest ? record.updatedAt : latest),
    "2026-12-21",
  );

  for (const locale of LOCALES) {
    entries.push({
      url: absoluteUrl(hubPaths[locale]),
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: hubLanguages,
      },
    });
  }

  for (const record of BLOG_ARTICLE_RECORDS) {
    const paths = getBlogArticleAlternatePaths(record.id);
    const languages = buildSitemapLanguages(paths);

    for (const locale of LOCALES) {
      entries.push({
        url: absoluteUrl(paths[locale]),
        lastModified: record.updatedAt,
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}

export * from "./types";
export * from "./links";
export * from "./ui-copy";
