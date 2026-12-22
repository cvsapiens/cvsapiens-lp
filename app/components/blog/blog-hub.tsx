"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BLOG_CATEGORIES,
  BLOG_UI_COPY,
  formatBlogDate,
  getExampleMeta,
  getTemplateMeta,
  type BlogArticlePreview,
  type BlogCategoryId,
} from "../../lib/blog";
import {
  blogPath,
  jobMatchPath,
  templatesPath,
  type Locale,
} from "../../lib/i18n/config";
import styles from "./blog.module.css";

type FilterValue = "all" | BlogCategoryId;

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden focusable="false">
      <path
        d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckMarkIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden focusable="false">
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type BlogHubProps = {
  locale: Locale;
  articles: readonly BlogArticlePreview[];
};

export function BlogHub({ locale, articles }: BlogHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>("all");
  const copy = BLOG_UI_COPY[locale];

  const countsByCategory: Record<BlogCategoryId, number> = {
    "ats-parsing": 0,
    tailoring: 0,
    international: 0,
    "profession-guides": 0,
  };
  for (const article of articles) {
    countsByCategory[article.category] += 1;
  }

  const filtered =
    selectedCategory === "all"
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  const showFeatured = selectedCategory === "all" && filtered.length > 0;
  const featuredArticle = showFeatured ? filtered[0] : null;
  const gridArticles = showFeatured ? filtered.slice(1) : filtered;

  return (
    <>
      <section className={styles.hubHero} aria-labelledby="blog-hub-title">
        <div className="container">
          <div className={styles.hubHeroInner}>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h1 id="blog-hub-title" className={styles.hubTitle}>
              {copy.hubHeading}
            </h1>
            <p className={styles.hubLead}>{copy.hubLead}</p>
          </div>

          <div className={styles.filterRow}>
            <div
              className={styles.filterGroup}
              role="group"
              aria-label={copy.filterAriaLabel}
            >
              <button
                type="button"
                className={
                  selectedCategory === "all"
                    ? `${styles.filterButton} ${styles.filterButtonActive}`
                    : styles.filterButton
                }
                aria-pressed={selectedCategory === "all"}
                onClick={() => setSelectedCategory("all")}
              >
                <span>{copy.allCategories}</span>
                <span className={styles.filterCount}>{articles.length}</span>
              </button>

              {BLOG_CATEGORIES.map((categoryId) => {
                const isActive = selectedCategory === categoryId;
                return (
                  <button
                    key={categoryId}
                    type="button"
                    className={
                      isActive
                        ? `${styles.filterButton} ${styles.filterButtonActive}`
                        : styles.filterButton
                    }
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(categoryId)}
                  >
                    <span>{copy.categories[categoryId]}</span>
                    <span className={styles.filterCount}>
                      {countsByCategory[categoryId]}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className={styles.hubCountNote}>
              {copy.articleCount(filtered.length)}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.hubBody} aria-label={copy.blogBreadcrumb}>
        <div className="container">
          {featuredArticle && (
            <article className={styles.featuredCard}>
              <div className={styles.featuredMain}>
                <div className={styles.featuredTagRow}>
                  <span className={styles.categoryBadge}>
                    {copy.categories[featuredArticle.category]}
                  </span>
                  <span className={styles.featuredStamp}>
                    {copy.featuredLabel}
                  </span>
                </div>

                <h2 className={styles.featuredTitle}>
                  <Link href={blogPath(locale, featuredArticle.slug)}>
                    {featuredArticle.title}
                  </Link>
                </h2>

                <p className={styles.featuredExcerpt}>
                  {featuredArticle.excerpt}
                </p>

                <div className={styles.metaRow}>
                  <span>{copy.minRead(featuredArticle.readingTimeMinutes)}</span>
                  <span className={styles.metaSep} aria-hidden />
                  <span>
                    {copy.updatedLabel}{" "}
                    {formatBlogDate(featuredArticle.updatedAt, locale)}
                  </span>
                </div>

                <div className={styles.featuredFooter}>
                  <div className={styles.pillList}>
                    {featuredArticle.relatedTemplateIds.slice(0, 3).map((tplId) => (
                      <span key={tplId} className={styles.metaPill}>
                        {getTemplateMeta(tplId).name}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={blogPath(locale, featuredArticle.slug)}
                    className={styles.inlineLink}
                  >
                    <span>{copy.readGuide}</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </div>

              {featuredArticle.illustration && (
                <Image
                  className={styles.previewImage}
                  src={featuredArticle.illustration.src}
                  width={featuredArticle.illustration.width}
                  height={featuredArticle.illustration.height}
                  alt=""
                  sizes="(min-width: 1280px) 445px, (min-width: 960px) 35vw, 86vw"
                  loading="eager"
                />
              )}

              <div className={styles.featuredTakeaways}>
                <p className={styles.takeawaysLabel}>{copy.tocHeading}</p>
                <ul className={styles.takeawaysList}>
                  {featuredArticle.keyTakeaways.map((point) => (
                    <li key={point}>
                      <CheckMarkIcon />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}

          {gridArticles.length > 0 ? (
            <div className={styles.articlesGrid}>
              {gridArticles.map((article) => (
                <article key={article.id} className={styles.articleCard}>
                  {article.illustration && (
                    <Image
                      className={styles.previewImage}
                      src={article.illustration.src}
                      width={article.illustration.width}
                      height={article.illustration.height}
                      alt=""
                      sizes="(min-width: 1280px) 538px, (min-width: 768px) 42vw, 86vw"
                    />
                  )}
                  <div className={styles.metaRow}>
                    <span className={styles.categoryBadge}>
                      {copy.categories[article.category]}
                    </span>
                    <span>{copy.minRead(article.readingTimeMinutes)}</span>
                  </div>

                  <h2 className={styles.cardTitle}>
                    <Link href={blogPath(locale, article.slug)}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className={styles.cardExcerpt}>{article.excerpt}</p>

                  <div className={styles.pillList}>
                    {article.relatedExampleIds.slice(0, 2).map((exampleId) => (
                      <span key={exampleId} className={styles.metaPill}>
                        {getExampleMeta(exampleId).labels[locale]}
                      </span>
                    ))}
                    {article.relatedTemplateIds.slice(0, 2).map((tplId) => (
                      <span key={tplId} className={styles.metaPill}>
                        {getTemplateMeta(tplId).name}
                      </span>
                    ))}
                  </div>

                  <div className={styles.cardFooter}>
                    <span className={styles.hubCountNote}>
                      {formatBlogDate(article.updatedAt, locale)}
                    </span>
                    <Link
                      href={blogPath(locale, article.slug)}
                      className={styles.inlineLink}
                    >
                      <span>{copy.readGuide}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className={styles.hubLead}>{copy.emptyFilterMessage}</p>
          )}
        </div>
      </section>

      <section
        className={styles.hubUtilityBand}
        aria-labelledby="hub-utility-heading"
      >
        <div className="container">
          <h2 id="hub-utility-heading" className={styles.hubUtilityTitle}>
            {copy.hubUtilityHeading}
          </h2>
          <div className={styles.utilityGrid}>
            <div className={styles.utilityCard}>
              <h3>{copy.hubUtilityJobMatchTitle}</h3>
              <p>{copy.hubUtilityJobMatchBody}</p>
              <div className={styles.utilityActions}>
                <Link
                  href={jobMatchPath(locale)}
                  className="button button--primary button--sm"
                >
                  {copy.hubUtilityJobMatchCta}
                </Link>
              </div>
            </div>

            <div className={styles.utilityCard}>
              <h3>{copy.hubUtilityTemplatesTitle}</h3>
              <p>{copy.hubUtilityTemplatesBody}</p>
              <div className={styles.utilityActions}>
                <Link
                  href={templatesPath(locale)}
                  className="button button--secondary button--sm"
                >
                  {copy.hubUtilityTemplatesCta}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
