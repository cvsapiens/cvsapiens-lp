import type { Metadata } from "next";
import {
  LOCALE_OG,
  absoluteUrl,
  blogPath,
  buildAlternates,
  type Locale,
} from "../i18n/config";
import {
  BLOG_UI_COPY,
  getBlogArticleAlternatePaths,
  getBlogArticleBySlug,
  getBlogHubAlternatePaths,
} from "./index";

export function buildBlogHubMetadata(locale: Locale): Metadata {
  const copy = BLOG_UI_COPY[locale];
  const alternatePaths = getBlogHubAlternatePaths();
  const canonicalUrl = absoluteUrl(blogPath(locale));

  return {
    title: copy.hubMetaTitle,
    description: copy.hubMetaDescription,
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      type: "website",
      url: canonicalUrl,
      siteName: "CV Sapiens",
      locale: LOCALE_OG[locale],
      title: copy.hubMetaTitle,
      description: copy.hubMetaDescription,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: copy.hubMetaTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.hubMetaTitle,
      description: copy.hubMetaDescription,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}

export function buildBlogArticleMetadata(
  locale: Locale,
  slug: string,
): Metadata {
  const article = getBlogArticleBySlug(locale, slug);
  if (!article) {
    return {
      title: "Guide not found | CV Sapiens",
      robots: { index: false, follow: false },
    };
  }

  const alternatePaths = getBlogArticleAlternatePaths(article.id);
  const canonicalUrl = absoluteUrl(blogPath(locale, article.slug));
  const fullTitle = `${article.title} | CV Sapiens`;
  const image = {
    url: absoluteUrl(article.illustration?.src ?? "/opengraph-image"),
    width: article.illustration?.width ?? 1200,
    height: article.illustration?.height ?? 630,
    alt: article.illustration?.alt ?? article.title,
  };

  return {
    title: fullTitle,
    description: article.description,
    keywords: [...article.keywords],
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: "CV Sapiens",
      locale: LOCALE_OG[locale],
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: ["CV Sapiens"],
      tags: [...article.keywords],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [image],
    },
  };
}
