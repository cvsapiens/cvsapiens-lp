"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  blogPath,
  examplesPath,
  homePath,
  jobMatchPath,
  templatesPath,
  type Locale,
} from "../../lib/i18n/config";
import type { ProfessionTemplateMeta } from "../../lib/examples";
import {
  COLOR_SCHEMES,
  PARSEABILITY_CHECK_IDS,
  type ResumeTemplateSpec,
} from "../../lib/templates";
import { BUILDER_URL, TEMPLATES_COPY } from "./copy";
import { TemplatePreview } from "./template-preview";
import styles from "./templates.module.css";

export interface TemplateDetailViewProps {
  locale: Locale;
  template: ResumeTemplateSpec;
  recommendedProfessions: readonly ProfessionTemplateMeta[];
  relatedTemplates: readonly ResumeTemplateSpec[];
}

export function TemplateDetailView({
  locale,
  template,
  recommendedProfessions,
  relatedTemplates,
}: TemplateDetailViewProps) {
  const copy = TEMPLATES_COPY[locale];
  const hasRealShowcase = Boolean(template.showcase);
  const [viewMode, setViewMode] = useState<"showcase" | "interactive">(
    hasRealShowcase ? "showcase" : "interactive",
  );
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(
    template.defaultColorSchemeId,
  );

  const faqs = copy.detailFaqs(template);

  const handleSelectScheme = (schemeId: string) => {
    setSelectedSchemeId(schemeId);
    setViewMode("interactive");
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
            <Link href={templatesPath(locale)}>{copy.hubLabel}</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">
              /
            </span>
            <span aria-current="page">{template.name}</span>
          </nav>

          <div className={styles.detailHero}>
            <div className={styles.previewColumn}>
              <div className={styles.detailStage}>
                {hasRealShowcase ? (
                  <div className={styles.modeTabs} role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "showcase"}
                      className={`${styles.filterPill} ${viewMode === "showcase" ? styles.filterPillActive : ""}`}
                      onClick={() => setViewMode("showcase")}
                    >
                      {copy.modeRealPdf}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={viewMode === "interactive"}
                      className={`${styles.filterPill} ${viewMode === "interactive" ? styles.filterPillActive : ""}`}
                      onClick={() => setViewMode("interactive")}
                    >
                      {copy.modeInteractive}
                    </button>
                  </div>
                ) : null}

                <div className={styles.detailSheet}>
                  {viewMode === "showcase" && template.showcase ? (
                    <Image
                      src={template.showcase.pngSrc}
                      alt={template.showcase.pngAlt[locale]}
                      width={template.showcase.width}
                      height={template.showcase.height}
                      sizes="(min-width: 960px) 512px, 92vw"
                      priority
                    />
                  ) : (
                    <TemplatePreview
                      template={template}
                      locale={locale}
                      colorSchemeId={selectedSchemeId}
                    />
                  )}
                </div>
              </div>

              <div className={styles.paletteCard}>
                <span className={styles.swatchLabel}>
                  {copy.palettePickerLabel}
                </span>
                <div className={styles.swatchRow}>
                  {COLOR_SCHEMES.map((scheme) => {
                    const active =
                      viewMode === "interactive" &&
                      selectedSchemeId === scheme.id;
                    return (
                      <button
                        key={scheme.id}
                        type="button"
                        className={`${styles.swatchBtn} ${active ? styles.swatchBtnActive : ""}`}
                        aria-pressed={active}
                        onClick={() => handleSelectScheme(scheme.id)}
                      >
                        <span
                          className={styles.swatchDot}
                          style={{ backgroundColor: scheme.primary }}
                        />
                        {scheme.name}
                      </button>
                    );
                  })}
                </div>
                {template.showcase?.pdfSrc ? (
                  <div>
                    <a
                      href={template.showcase.pdfSrc}
                      download
                      className="text-link"
                    >
                      {copy.downloadSamplePdf}
                    </a>
                  </div>
                ) : null}
              </div>
            </div>

            <div className={styles.infoColumn}>
              <div className={styles.badgeRow}>
                <span className={styles.layoutBadge}>
                  {copy.layoutLabels[template.layout]}
                </span>
                <span className={styles.layoutBadge}>
                  {copy.styleGroupLabels[template.styleGroup]}
                </span>
                <span className={styles.freePill}>{copy.freePill}</span>
              </div>

              <h1 className={styles.detailTitle}>
                {copy.detailTitle(template.name)}
              </h1>

              <p className={styles.detailLead}>
                {template.longDescription[locale]}
              </p>

              <div className={styles.ctaGroup}>
                <a href={BUILDER_URL} className="button button--primary">
                  {copy.detailPrimaryCta(template.name)}
                </a>
                <Link
                  href={jobMatchPath(locale)}
                  className="button button--secondary"
                >
                  {copy.secondaryJobMatchCta}
                </Link>
              </div>
              <p className={styles.reassureNote}>{copy.builderReassure}</p>

              <dl className={styles.specTable}>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>{copy.specHeadingLayout}</dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    {copy.layoutLabels[template.layout]}
                  </dd>
                </div>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>{copy.specHeadingHeader}</dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    {copy.headerPlacementLabels[template.style.header.placement]}
                  </dd>
                </div>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>
                    {copy.specHeadingSectionTitles}
                  </dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    {copy.headingVariantLabels[template.style.heading.variant]}
                  </dd>
                </div>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>{copy.specHeadingSkills}</dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    {copy.skillsLayoutLabels[template.style.skills]}
                  </dd>
                </div>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>{copy.specHeadingFonts}</dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    <div className={styles.fontChips}>
                      {template.fonts.map((font) => (
                        <span key={font} className={styles.fontChip}>
                          {font}
                        </span>
                      ))}
                    </div>
                  </dd>
                </div>
                <div className={styles.specRow}>
                  <dt className={styles.specKey}>{copy.specHeadingBestFor}</dt>
                  <dd className={styles.specValue} style={{ margin: 0 }}>
                    {template.bestForSummary[locale]}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.sectionBandDeep}
        aria-labelledby="parseability-heading"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="parseability-heading" className={styles.sectionTitle}>
              {copy.ciSectionTitle}
            </h2>
            <p className={styles.sectionLead}>{copy.ciSectionLead}</p>
          </div>

          <div className={styles.checksGrid}>
            {PARSEABILITY_CHECK_IDS.map((checkId) => {
              const passed = template.parseability.checks[checkId];
              return (
                <div key={checkId} className={styles.checkCard}>
                  <div className={styles.checkTop}>
                    <h3 className={styles.checkName}>
                      {copy.ciChecks[checkId].title}
                    </h3>
                    <span className={styles.passBadge}>
                      {passed ? copy.ciPassLabel : "Check"}
                    </span>
                  </div>
                  <p className={styles.checkDesc}>
                    {copy.ciChecks[checkId].description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={styles.ciNoteBox}>
            <p style={{ margin: 0 }}>{copy.ciGeneralUrlTip}</p>
            {template.parseability.cautionNote ? (
              <p style={{ margin: "0.5rem 0 0", fontWeight: 500 }}>
                {template.parseability.cautionNote[locale]}
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {recommendedProfessions.length > 0 ? (
        <section
          className={styles.sectionBand}
          aria-labelledby="recommended-professions"
        >
          <div className="container">
            <div className={styles.sectionHeader}>
              <h2 id="recommended-professions" className={styles.sectionTitle}>
                {copy.recommendedProfessionsTitle}
              </h2>
              <p className={styles.sectionLead}>
                {copy.recommendedProfessionsLead}
              </p>
            </div>

            <div className={styles.profGrid}>
              {recommendedProfessions.map((prof) => (
                <Link
                  key={prof.id}
                  href={examplesPath(locale, prof.slugs[locale])}
                  className={styles.profCard}
                >
                  <h3 className={styles.profTitle}>{prof.labels[locale]}</h3>
                  <div className={styles.chipRow}>
                    {prof.highlights[locale].map((tag) => (
                      <span key={tag} className={styles.chip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className={styles.cardLinkHint}>
                    {copy.viewExample} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section
        className={styles.sectionBandDeep}
        aria-labelledby="related-templates"
      >
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="related-templates" className={styles.sectionTitle}>
              {copy.relatedTemplatesTitle}
            </h2>
            <p className={styles.sectionLead}>{copy.relatedTemplatesLead}</p>
          </div>

          <div className={styles.grid}>
            {relatedTemplates.map((rel) => {
              const href = templatesPath(locale, rel.id);
              return (
                <article key={rel.id} className={styles.card}>
                  <Link
                    href={href}
                    className={styles.cardStage}
                    aria-label={copy.detailTitle(rel.name)}
                  >
                    <div className={styles.sheetFrame}>
                      <TemplatePreview
                        template={rel}
                        locale={locale}
                        colorSchemeId={rel.defaultColorSchemeId}
                      />
                    </div>
                  </Link>
                  <div className={styles.cardBody}>
                    <div className={styles.cardHead}>
                      <h3 className={styles.cardTitle}>
                        <Link href={href}>{rel.name}</Link>
                      </h3>
                      <span className={styles.layoutBadge}>
                        {copy.layoutLabels[rel.layout]}
                      </span>
                    </div>
                    <p className={styles.cardDesc}>
                      {rel.shortDescription[locale]}
                    </p>
                    <div className={styles.cardActions}>
                      <Link href={href} className="text-link">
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

      <section className={styles.sectionBandDeep} aria-labelledby="detail-faq">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="detail-faq" className={styles.sectionTitle}>
              {copy.faqTitle}
            </h2>
          </div>

          <div className={styles.faqList}>
            {faqs.map((item) => (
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
