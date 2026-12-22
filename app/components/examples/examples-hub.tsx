"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  blogPath,
  examplesPath,
  homePath,
  jobMatchPath,
  templatesPath,
  type Locale,
} from "../../lib/i18n/config";
import {
  CATEGORY_LABELS,
  PROFESSION_CATALOG,
  PROFESSION_CATEGORIES,
  filterProfessions,
  getExampleResumeSeed,
  type ProfessionCategoryId,
} from "../../lib/examples";
import { getColorScheme, getTemplateById } from "../../lib/templates";
import { BUILDER_URL, EXAMPLES_COPY } from "./copy";
import styles from "./examples.module.css";

export interface ExamplesHubProps {
  locale: Locale;
}

export function ExamplesHub({ locale }: ExamplesHubProps) {
  const copy = EXAMPLES_COPY[locale];
  const [selectedCategory, setSelectedCategory] = useState<
    ProfessionCategoryId | "all"
  >("all");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<ProfessionCategoryId, number> = {
      techDesign: 0,
      businessFinance: 0,
      salesMarketing: 0,
      healthEducation: 0,
      operationsService: 0,
    };
    for (const item of PROFESSION_CATALOG) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(
    () => filterProfessions(query, locale, selectedCategory),
    [query, locale, selectedCategory],
  );

  const resetFilters = () => {
    setSelectedCategory("all");
    setQuery("");
  };

  return (
    <>
      <section className={styles.heroBand}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href={homePath(locale)}>{copy.homeLabel}</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">
              /
            </span>
            <span aria-current="page">{copy.hubLabel}</span>
          </nav>

          <div className={styles.heroHeader}>
            <span className={styles.eyebrow}>{copy.eyebrow}</span>
            <h1 className={styles.heroTitle}>{copy.hubTitle}</h1>
            <p className={styles.heroLead}>{copy.hubLead}</p>

            <div className={styles.heroActions}>
              <a href={BUILDER_URL} className="button button--primary">
                {copy.primaryCta}
              </a>
              <Link
                href={templatesPath(locale)}
                className="button button--secondary"
              >
                {copy.secondaryTemplatesCta}
              </Link>
              <Link href={jobMatchPath(locale)} className="text-link">
                {copy.secondaryJobMatchCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.catalogBand} aria-label={copy.hubLabel}>
        <div className="container">
          <div className={styles.controlsWrap}>
            <div className={styles.controlsRow}>
              <div
                className={styles.categoryGroup}
                role="group"
                aria-label={copy.allCategories}
              >
                <button
                  type="button"
                  className={`${styles.filterPill} ${selectedCategory === "all" ? styles.filterPillActive : ""}`}
                  aria-pressed={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                >
                  {copy.allCategories}
                  <span className={styles.pillCount}>
                    {PROFESSION_CATALOG.length}
                  </span>
                </button>
                {PROFESSION_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`${styles.filterPill} ${selectedCategory === category ? styles.filterPillActive : ""}`}
                    aria-pressed={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {CATEGORY_LABELS[category][locale]}
                    <span className={styles.pillCount}>
                      {categoryCounts[category]}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.controlsRow}>
              <div className={styles.searchWrap}>
                <svg
                  className={styles.searchIcon}
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <circle
                    cx="9"
                    cy="9"
                    r="5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M13.5 13.5L17 17"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={copy.searchPlaceholder}
                  aria-label={copy.searchAriaLabel}
                  className={styles.searchInput}
                />
              </div>
              <span className={styles.resultCount}>
                {copy.showingCount(filtered.length, PROFESSION_CATALOG.length)}
              </span>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className={styles.emptyState}>
              <p>{copy.noMatchesTitle}</p>
              <button
                type="button"
                className="button button--secondary button--sm"
                onClick={resetFilters}
              >
                {copy.noMatchesReset}
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {filtered.map((item) => {
                const detailHref = examplesPath(locale, item.slugs[locale]);
                const templateHref = templatesPath(locale, item.templateId);
                const template = getTemplateById(item.templateId);
                const scheme = getColorScheme(item.colorSchemeId);
                const seed = getExampleResumeSeed(item.id, locale);
                const candidateLabel = `${seed.personalDetails.firstName} ${seed.personalDetails.lastName}`;

                return (
                  <article key={item.id} className={styles.card}>
                    <div className={styles.cardTop}>
                      <span className={styles.categoryLabel}>
                        {CATEGORY_LABELS[item.category][locale]}
                      </span>
                      {template ? (
                        <Link
                          href={templateHref}
                          className={styles.templateBadge}
                        >
                          <span
                            className={styles.templateSwatch}
                            style={{ backgroundColor: scheme.primary }}
                          />
                          {copy.templatePrefix}: {template.name}
                        </Link>
                      ) : null}
                    </div>

                    <h2 className={styles.cardTitle}>
                      <Link href={detailHref}>{item.labels[locale]}</Link>
                    </h2>

                    <p className={styles.cardSnippet}>{seed.summary}</p>

                    <div className={styles.chipRow}>
                      {item.highlights[locale].map((tag) => (
                        <span key={tag} className={styles.chip}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <span className={styles.candidateCaption}>
                        {candidateLabel}
                      </span>
                      <Link href={detailHref} className="text-link">
                        {copy.readExample} →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className={styles.sectionBandDeep}>
        <div className="container">
          <div className={styles.crossBand}>
            <div>
              <h2 className={styles.crossTitle}>{copy.crossTitle}</h2>
              <p className={styles.crossBody}>{copy.crossBody}</p>
            </div>
            <div className={styles.crossActions}>
              <Link
                href={jobMatchPath(locale)}
                className="button button--primary button--sm"
              >
                {copy.crossJobMatchCta}
              </Link>
              <Link
                href={templatesPath(locale)}
                className="button button--secondary button--sm"
              >
                {copy.crossTemplatesCta}
              </Link>
              <Link
                href={blogPath(locale)}
                className="button button--secondary button--sm"
              >
                {copy.crossBlogCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionBand} aria-labelledby="examples-faq">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="examples-faq" className={styles.sectionTitle}>
              {copy.faqTitle}
            </h2>
          </div>

          <div className={styles.faqList}>
            {copy.hubFaqs.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  <span>{item.question}</span>
                  <svg
                    className={styles.faqChevron}
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 8l5 5 5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
