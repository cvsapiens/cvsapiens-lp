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
  COLOR_SCHEMES,
  PARSEABILITY_CHECK_IDS,
  RESUME_TEMPLATES,
  type TemplateStyleGroup,
} from "../../lib/templates";
import { BUILDER_URL, TEMPLATES_COPY } from "./copy";
import { TemplatePreview } from "./template-preview";
import styles from "./templates.module.css";

type LayoutFilter = "all" | "single-column" | "sidebar";
type StyleFilter = "all" | TemplateStyleGroup;

const STYLE_FILTERS: readonly StyleFilter[] = [
  "all",
  "classic",
  "clean",
  "sidebar",
  "editorial",
  "bold",
];

const HUB_PALETTES = COLOR_SCHEMES.slice(0, 7);

export interface TemplatesHubProps {
  locale: Locale;
}

export function TemplatesHub({ locale }: TemplatesHubProps) {
  const copy = TEMPLATES_COPY[locale];
  const [layoutFilter, setLayoutFilter] = useState<LayoutFilter>("all");
  const [styleFilter, setStyleFilter] = useState<StyleFilter>("all");
  const [query, setQuery] = useState("");
  const [globalSchemeId, setGlobalSchemeId] = useState<string>("default");

  const singleColumnCount = useMemo(
    () =>
      RESUME_TEMPLATES.filter((t) => t.layout === "single-column").length,
    [],
  );
  const sidebarCount = RESUME_TEMPLATES.length - singleColumnCount;

  const filteredTemplates = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return RESUME_TEMPLATES.filter((tpl) => {
      if (layoutFilter === "single-column" && tpl.layout !== "single-column") {
        return false;
      }
      if (layoutFilter === "sidebar" && tpl.layout === "single-column") {
        return false;
      }
      if (styleFilter !== "all" && tpl.styleGroup !== styleFilter) {
        return false;
      }
      if (!normalized) return true;
      const haystack = [
        tpl.name,
        tpl.id,
        tpl.shortDescription[locale],
        tpl.bestForSummary[locale],
        copy.layoutLabels[tpl.layout],
        copy.styleGroupLabels[tpl.styleGroup],
        ...tpl.fonts,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [layoutFilter, styleFilter, query, locale, copy]);

  const resetFilters = () => {
    setLayoutFilter("all");
    setStyleFilter("all");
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

            <ul className={styles.trustList}>
              {copy.trustPoints.map((point) => (
                <li key={point} className={styles.trustItem}>
                  <svg
                    className={styles.trustCheck}
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      d="M4.5 10.5l3.5 3.5 7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>

            <div className={styles.heroActions}>
              <a href={BUILDER_URL} className="button button--primary">
                {copy.primaryCta}
              </a>
              <Link href={examplesPath(locale)} className="button button--secondary">
                {copy.secondaryExamplesCta}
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
            <div className={styles.controlsTop}>
              <div className={styles.filterGroup} role="group" aria-label={copy.specHeadingLayout}>
                <button
                  type="button"
                  className={`${styles.filterPill} ${layoutFilter === "all" ? styles.filterPillActive : ""}`}
                  aria-pressed={layoutFilter === "all"}
                  onClick={() => setLayoutFilter("all")}
                >
                  {copy.filterAllLayouts}
                  <span className={styles.pillCount}>{RESUME_TEMPLATES.length}</span>
                </button>
                <button
                  type="button"
                  className={`${styles.filterPill} ${layoutFilter === "single-column" ? styles.filterPillActive : ""}`}
                  aria-pressed={layoutFilter === "single-column"}
                  onClick={() => setLayoutFilter("single-column")}
                >
                  {copy.filterSingleColumn}
                  <span className={styles.pillCount}>{singleColumnCount}</span>
                </button>
                <button
                  type="button"
                  className={`${styles.filterPill} ${layoutFilter === "sidebar" ? styles.filterPillActive : ""}`}
                  aria-pressed={layoutFilter === "sidebar"}
                  onClick={() => setLayoutFilter("sidebar")}
                >
                  {copy.filterSidebar}
                  <span className={styles.pillCount}>{sidebarCount}</span>
                </button>
              </div>

              <div className={styles.searchInputWrap}>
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
            </div>

            <div className={styles.controlsTop}>
              <div className={styles.filterGroup} role="group" aria-label={copy.filterAllStyles}>
                {STYLE_FILTERS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    className={`${styles.filterPill} ${styleFilter === group ? styles.filterPillActive : ""}`}
                    aria-pressed={styleFilter === group}
                    onClick={() => setStyleFilter(group)}
                  >
                    {group === "all"
                      ? copy.filterAllStyles
                      : copy.styleGroupLabels[group]}
                  </button>
                ))}
              </div>
              <span className={styles.resultCount}>
                {copy.showingCount(filteredTemplates.length, RESUME_TEMPLATES.length)}
              </span>
            </div>

            <div className={styles.controlsBottom}>
              <div className={styles.swatchRow} role="group" aria-label={copy.colorPaletteLabel}>
                <span className={styles.swatchLabel}>{copy.colorPaletteLabel}:</span>
                <button
                  type="button"
                  className={`${styles.swatchBtn} ${globalSchemeId === "default" ? styles.swatchBtnActive : ""}`}
                  aria-pressed={globalSchemeId === "default"}
                  onClick={() => setGlobalSchemeId("default")}
                >
                  <span
                    className={styles.swatchDot}
                    style={{
                      background:
                        "conic-gradient(#1E3A5F 0 120deg, #9A3412 120deg 240deg, #166534 240deg 360deg)",
                    }}
                  />
                  {copy.colorDefaultLabel}
                </button>
                {HUB_PALETTES.map((scheme) => (
                  <button
                    key={scheme.id}
                    type="button"
                    className={`${styles.swatchBtn} ${globalSchemeId === scheme.id ? styles.swatchBtnActive : ""}`}
                    aria-pressed={globalSchemeId === scheme.id}
                    onClick={() => setGlobalSchemeId(scheme.id)}
                  >
                    <span
                      className={styles.swatchDot}
                      style={{ backgroundColor: scheme.primary }}
                    />
                    {scheme.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredTemplates.length === 0 ? (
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
              {filteredTemplates.map((tpl) => {
                const detailHref = templatesPath(locale, tpl.id);
                const schemeId =
                  globalSchemeId === "default"
                    ? tpl.defaultColorSchemeId
                    : globalSchemeId;

                return (
                  <article key={tpl.id} className={styles.card}>
                    <Link
                      href={detailHref}
                      className={styles.cardStage}
                      aria-label={copy.detailTitle(tpl.name)}
                    >
                      {tpl.showcase ? (
                        <span className={styles.showcaseBadge}>
                          {copy.showcaseBadge}
                        </span>
                      ) : null}
                      <div className={styles.sheetFrame}>
                        <TemplatePreview
                          template={tpl}
                          locale={locale}
                          colorSchemeId={schemeId}
                        />
                      </div>
                    </Link>

                    <div className={styles.cardBody}>
                      <div className={styles.cardHead}>
                        <h2 className={styles.cardTitle}>
                          <Link href={detailHref}>{tpl.name}</Link>
                        </h2>
                        <span className={styles.layoutBadge}>
                          {copy.layoutLabels[tpl.layout]}
                        </span>
                      </div>

                      <p className={styles.cardDesc}>
                        {tpl.shortDescription[locale]}
                      </p>

                      <div className={styles.cardMeta}>
                        <span className={styles.ciTag}>
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                          >
                            <path
                              d="M4.5 10.5l3.5 3.5 7.5-8"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {copy.ciPassShort}
                        </span>
                        <span>{tpl.fonts[0]}</span>
                      </div>

                      <div className={styles.cardActions}>
                        <Link href={detailHref} className="text-link">
                          {copy.inspectTemplate}
                        </Link>
                        <a
                          href={BUILDER_URL}
                          className="button button--primary button--xs"
                        >
                          {copy.useFree}
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className={styles.sectionBandDeep} aria-labelledby="ci-checks-hub">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="ci-checks-hub" className={styles.sectionTitle}>
              {copy.ciSectionTitle}
            </h2>
            <p className={styles.sectionLead}>{copy.ciSectionLead}</p>
          </div>

          <div className={styles.checksGrid}>
            {PARSEABILITY_CHECK_IDS.map((checkId) => (
              <div key={checkId} className={styles.checkCard}>
                <div className={styles.checkTop}>
                  <h3 className={styles.checkName}>
                    {copy.ciChecks[checkId].title}
                  </h3>
                  <span className={styles.passBadge}>{copy.ciPassLabel}</span>
                </div>
                <p className={styles.checkDesc}>
                  {copy.ciChecks[checkId].description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionBand}>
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
                href={examplesPath(locale)}
                className="button button--secondary button--sm"
              >
                {copy.crossExamplesCta}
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

      <section className={styles.sectionBandDeep} aria-labelledby="templates-faq">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="templates-faq" className={styles.sectionTitle}>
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
