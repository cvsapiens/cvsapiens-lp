import type { CSSProperties } from "react";
import Link from "next/link";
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
  formatResumeDateRange,
  getDocumentStrings,
  localizeProficiency,
  type ProfessionGuidance,
  type ProfessionResumeSeed,
  type ProfessionTemplateMeta,
} from "../../lib/examples";
import {
  getColorScheme,
  type ResumeTemplateSpec,
} from "../../lib/templates";
import { TemplatePreview } from "../templates/template-preview";
import { BUILDER_URL, EXAMPLES_COPY } from "./copy";
import styles from "./examples.module.css";

export interface ExampleDetailViewProps {
  locale: Locale;
  meta: ProfessionTemplateMeta;
  seed: ProfessionResumeSeed;
  guidance: ProfessionGuidance;
  recommendedTemplate: ResumeTemplateSpec;
  relatedExamples: readonly ProfessionTemplateMeta[];
}

export function ExampleDetailView({
  locale,
  meta,
  seed,
  guidance,
  recommendedTemplate,
  relatedExamples,
}: ExampleDetailViewProps) {
  const copy = EXAMPLES_COPY[locale];
  const docStrings = getDocumentStrings(locale);
  const scheme = getColorScheme(meta.colorSchemeId);
  const faqs = copy.detailFaqs(meta, recommendedTemplate.name);

  const contactParts = [
    seed.contactInformation.email,
    seed.contactInformation.phone,
    seed.contactInformation.location,
    seed.contactInformation.linkedin
      ? `linkedin.com/in/${seed.contactInformation.linkedin}`
      : undefined,
    seed.contactInformation.github
      ? `github.com/${seed.contactInformation.github}`
      : undefined,
    seed.contactInformation.website,
  ].filter((part): part is string => Boolean(part));

  const sheetCssVars = {
    "--doc-accent": scheme.primary,
    "--doc-chip": scheme.secondary,
  } as CSSProperties;

  return (
    <>
      <section className={styles.heroBand}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href={homePath(locale)}>{copy.homeLabel}</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">
              /
            </span>
            <Link href={examplesPath(locale)}>{copy.hubLabel}</Link>
            <span className={styles.breadcrumbSep} aria-hidden="true">
              /
            </span>
            <span aria-current="page">{meta.labels[locale]}</span>
          </nav>

          <div className={styles.heroHeader}>
            <div className={styles.eyebrowRow}>
              <span className={styles.eyebrow}>
                {CATEGORY_LABELS[meta.category][locale]}
              </span>
              <Link
                href={templatesPath(locale, recommendedTemplate.id)}
                className={styles.metaPill}
              >
                {copy.templatePrefix}: {recommendedTemplate.name}
              </Link>
            </div>

            <h1 className={styles.heroTitle}>
              {copy.detailTitle(meta.labels[locale])}
            </h1>

            <p className={styles.heroLead}>
              {copy.detailLead(meta.labels[locale], recommendedTemplate.name)}
            </p>

            <div className={styles.heroActions}>
              <a href={BUILDER_URL} className="button button--primary">
                {copy.detailPrimaryCta}
              </a>
              <Link
                href={jobMatchPath(locale)}
                className="button button--secondary"
              >
                {copy.detailJobMatchCta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.detailMainBand}
        aria-label={copy.detailTitle(meta.labels[locale])}
      >
        <div className="container">
          <div className={styles.detailLayout}>
            <div className={styles.resumeColumn}>
              <article className={styles.resumeSheet} style={sheetCssVars}>
                <header className={styles.sheetHeader}>
                  <h2 className={styles.sheetName}>
                    {seed.personalDetails.firstName}{" "}
                    {seed.personalDetails.lastName}
                  </h2>
                  <p className={styles.sheetRole}>
                    {seed.personalDetails.jobTitle}
                  </p>
                  <div className={styles.sheetContact}>
                    {contactParts.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </header>

                <section className={styles.sheetSection}>
                  <h3 className={styles.sheetSectionTitle}>
                    {docStrings.sectionTitles.professionalSummary}
                  </h3>
                  <p className={styles.sheetSummary}>{seed.summary}</p>
                </section>

                <section className={styles.sheetSection}>
                  <h3 className={styles.sheetSectionTitle}>
                    {docStrings.sectionTitles.employmentHistory}
                  </h3>
                  <div className={styles.entryList}>
                    {seed.employmentHistory.map((job) => (
                      <div
                        key={`${job.company}-${job.startDate}`}
                        className={styles.entryBlock}
                      >
                        <div className={styles.entryHeader}>
                          <h4 className={styles.entryTitle}>{job.position}</h4>
                          <span className={styles.entryDate}>
                            {formatResumeDateRange(
                              job.startDate,
                              job.endDate,
                              job.current,
                              locale,
                            )}
                          </span>
                        </div>
                        <p className={styles.entryOrg}>
                          {job.company} · {job.location}
                        </p>
                        <ul className={styles.bulletList}>
                          {job.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={styles.sheetSection}>
                  <h3 className={styles.sheetSectionTitle}>
                    {docStrings.sectionTitles.education}
                  </h3>
                  <div className={styles.entryList}>
                    {seed.education.map((edu) => (
                      <div
                        key={`${edu.institution}-${edu.startDate}`}
                        className={styles.entryBlock}
                      >
                        <div className={styles.entryHeader}>
                          <h4 className={styles.entryTitle}>
                            {edu.degree}, {edu.field}
                          </h4>
                          <span className={styles.entryDate}>
                            {formatResumeDateRange(
                              edu.startDate,
                              edu.endDate,
                              edu.current,
                              locale,
                            )}
                          </span>
                        </div>
                        <p className={styles.entryOrg}>{edu.institution}</p>
                      </div>
                    ))}
                  </div>
                </section>

                <section className={styles.sheetSection}>
                  <h3 className={styles.sheetSectionTitle}>
                    {docStrings.sectionTitles.skills}
                  </h3>
                  <div className={styles.sheetSkillsGrid}>
                    {seed.skills.map((skill) => (
                      <span key={skill.name} className={styles.sheetSkillChip}>
                        <span>{skill.name}</span>
                        {skill.level !== "None" ? (
                          <span className={styles.sheetSkillLevel}>
                            · {docStrings.skillLevel[skill.level]}
                          </span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </section>

                {seed.languages && seed.languages.length > 0 ? (
                  <section className={styles.sheetSection}>
                    <h3 className={styles.sheetSectionTitle}>
                      {docStrings.sectionTitles.languages}
                    </h3>
                    <div className={styles.sheetLanguages}>
                      {seed.languages.map((lang) => (
                        <span key={lang.language}>
                          <strong>{lang.language}</strong> —{" "}
                          {localizeProficiency(lang.proficiency, locale)}
                        </span>
                      ))}
                    </div>
                  </section>
                ) : null}
              </article>

              <p className={styles.sheetFootnote}>{copy.sheetFootnote}</p>
            </div>

            <aside className={styles.railColumn}>
              <div className={styles.railCard}>
                <h2 className={styles.railTitle}>{copy.recruiterScanTitle}</h2>
                <p className={styles.railBody}>
                  {guidance.recruiterScan[locale]}
                </p>
              </div>

              <div className={styles.railCard}>
                <h2 className={styles.railTitle}>{copy.keywordsTitle}</h2>
                <p className={styles.keywordGroupLabel}>
                  {copy.highlightsLabel}
                </p>
                <div className={styles.chipRow}>
                  {meta.highlights[locale].map((tag) => (
                    <span key={tag} className={styles.highlightChip}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className={styles.keywordGroupLabel}>
                  {copy.searchTermsLabel}
                </p>
                <div className={styles.chipRow}>
                  {meta.keywords[locale].map((kw) => (
                    <span key={kw} className={styles.keywordChip}>
                      {kw}
                    </span>
                  ))}
                </div>
                <p className={styles.railBody}>
                  {guidance.whatToVerify[locale]}
                </p>
              </div>

              <div className={styles.railCard}>
                <h2 className={styles.railTitle}>{copy.tailoringTitle}</h2>
                <ol className={styles.tipList}>
                  {guidance.tailoringTips[locale].map((tip, index) => (
                    <li key={tip} className={styles.tipItem}>
                      <span className={styles.tipNum}>{index + 1}</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ol>
                <div>
                  <Link href={jobMatchPath(locale)} className="text-link">
                    {copy.tailoringJobMatchCta} →
                  </Link>
                </div>
              </div>

              <div className={styles.railCard}>
                <h2 className={styles.railTitle}>
                  {copy.recommendedTemplateTitle}
                </h2>
                <div className={styles.recTemplateWrap}>
                  <Link
                    href={templatesPath(locale, recommendedTemplate.id)}
                    className={styles.miniSheetFrame}
                    aria-label={recommendedTemplate.name}
                  >
                    <TemplatePreview
                      template={recommendedTemplate}
                      locale={locale}
                      colorSchemeId={meta.colorSchemeId}
                    />
                  </Link>
                  <div className={styles.recTemplateInfo}>
                    <h3 className={styles.recTemplateName}>
                      {recommendedTemplate.name}
                    </h3>
                    <p className={styles.railBody}>
                      {recommendedTemplate.shortDescription[locale]}
                    </p>
                    <Link
                      href={templatesPath(locale, recommendedTemplate.id)}
                      className="text-link"
                    >
                      {copy.inspectTemplateLink(recommendedTemplate.name)} →
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.sectionBand} aria-labelledby="related-roles">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="related-roles" className={styles.sectionTitle}>
              {copy.relatedTitle}
            </h2>
            <p className={styles.sectionLead}>{copy.relatedLead}</p>
          </div>

          <div className={styles.grid}>
            {relatedExamples.map((rel) => {
              const href = examplesPath(locale, rel.slugs[locale]);
              return (
                <article key={rel.id} className={styles.card}>
                  <span className={styles.categoryLabel}>
                    {CATEGORY_LABELS[rel.category][locale]}
                  </span>
                  <h3 className={styles.cardTitle}>
                    <Link href={href}>{rel.labels[locale]}</Link>
                  </h3>
                  <div className={styles.chipRow}>
                    {rel.highlights[locale].map((tag) => (
                      <span key={tag} className={styles.chip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className={styles.cardFooter}>
                    <Link href={href} className="text-link">
                      {copy.readExample} →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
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

      <section className={styles.sectionBand} aria-labelledby="example-faq">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 id="example-faq" className={styles.sectionTitle}>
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
