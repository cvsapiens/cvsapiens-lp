import Image from "next/image";
import Link from "next/link";
import {
  BLOG_UI_COPY,
  BUILDER_URL,
  exampleHref,
  formatBlogDate,
  getExampleMeta,
  getRelatedBlogArticles,
  getTemplateMeta,
  templateHref,
  type ArticleBlock,
  type BlogArticle,
  type BlogUiCopy,
} from "../../lib/blog";
import {
  blogPath,
  examplesPath,
  homePath,
  jobMatchPath,
  templatesPath,
  type Locale,
} from "../../lib/i18n/config";
import {
  JsonLd,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
} from "../../lib/seo/json-ld";
import { ArticleToc } from "./article-toc";
import styles from "./blog.module.css";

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

function CheckIconSmall() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden focusable="false">
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className={styles.faqChevron}
      viewBox="0 0 20 20"
      aria-hidden
      focusable="false"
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
  );
}

function renderBlock(
  block: ArticleBlock,
  index: number,
  locale: Locale,
  copy: BlogUiCopy,
) {
  switch (block.type) {
    case "illustration":
      return (
        <figure key={index} className={styles.illustration}>
          <Image
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            sizes="(min-width: 1160px) 715px, (min-width: 1024px) calc(100vw - 440px), 92vw"
          />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );

    case "paragraph":
      return (
        <p key={index} className={styles.paragraph}>
          {block.text}
        </p>
      );

    case "list": {
      const ListTag = block.ordered ? "ol" : "ul";
      return (
        <ListTag key={index} className={styles.list}>
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx}>
              {item.label && (
                <>
                  <strong className={styles.listLabel}>{item.label}</strong>{" "}
                </>
              )}
              {item.text}
            </li>
          ))}
        </ListTag>
      );
    }

    case "callout": {
      const toneClass =
        block.tone === "proof"
          ? styles.calloutProof
          : block.tone === "warning"
            ? styles.calloutWarning
            : styles.calloutInfo;

      return (
        <aside key={index} className={`${styles.callout} ${toneClass}`}>
          <span className={styles.calloutBadge}>
            {copy.calloutLabels[block.tone]}
          </span>
          <h3 className={styles.calloutTitle}>{block.title}</h3>
          <p className={styles.calloutText}>{block.text}</p>
          {block.bullets && block.bullets.length > 0 && (
            <ul className={styles.calloutBullets}>
              {block.bullets.map((bullet, bulletIdx) => (
                <li key={bulletIdx}>{bullet}</li>
              ))}
            </ul>
          )}
        </aside>
      );
    }

    case "beforeAfter":
      return (
        <figure key={index} className={styles.beforeAfter}>
          <figcaption className={styles.beforeAfterContext}>
            {block.context}
          </figcaption>
          <div className={styles.beforeAfterGrid}>
            <div className={`${styles.diffPane} ${styles.diffPaneBefore}`}>
              <span className={`${styles.diffLabel} ${styles.diffLabelBefore}`}>
                <span className={styles.diffDot} aria-hidden />
                {copy.beforeLabel}
              </span>
              <p className={styles.diffText}>{block.before}</p>
            </div>
            <div className={`${styles.diffPane} ${styles.diffPaneAfter}`}>
              <span className={`${styles.diffLabel} ${styles.diffLabelAfter}`}>
                <span className={styles.diffDot} aria-hidden />
                {copy.afterLabel}
              </span>
              <p className={styles.diffText}>{block.after}</p>
            </div>
          </div>
          <div className={styles.beforeAfterWhy}>
            <strong>{copy.whyItWorksLabel}:</strong> {block.why}
          </div>
        </figure>
      );

    case "table":
      return (
        <div key={index} className={styles.tableWrap}>
          <table className={styles.table}>
            {block.caption && (
              <caption className={styles.tableCaption}>{block.caption}</caption>
            )}
            <thead>
              <tr>
                {block.headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {row.map((cell, cellIdx) => (
                    <td key={cellIdx}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "checklist":
      return (
        <div key={index} className={styles.checklistCard}>
          {block.title && (
            <h3 className={styles.checklistTitle}>{block.title}</h3>
          )}
          <ul className={styles.checklistItems}>
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className={styles.checklistItem}>
                <span className={styles.checklistIcon} aria-hidden>
                  <CheckIconSmall />
                </span>
                <div>
                  <span className={styles.checklistItemTitle}>
                    {item.label}
                  </span>
                  <p className={styles.checklistItemDetail}>{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      );

    case "walkthrough": {
      const tpl = getTemplateMeta(block.templateId);
      return (
        <div key={index} className={styles.walkthrough}>
          <span className={styles.walkthroughPin} aria-hidden />
          <div className={styles.walkthroughMeta}>
            <span className={styles.walkthroughEyebrow}>
              {copy.walkthroughEyebrow}
            </span>
            <span>
              {copy.walkthroughTemplateLabel}:{" "}
              <Link
                href={templateHref(locale, block.templateId)}
                className="text-link"
              >
                {tpl.name}
              </Link>
            </span>
          </div>

          <div className={styles.walkthroughHeader}>
            <p className={styles.walkthroughName}>{block.candidateName}</p>
            <p className={styles.walkthroughRole}>{block.roleLine}</p>
            <p className={styles.walkthroughContact}>{block.locationLine}</p>
          </div>

          <p className={styles.walkthroughSummary}>{block.summary}</p>

          <div>
            <p className={styles.walkthroughSectionHead}>
              {block.experienceHeading}
            </p>
            <div className={styles.walkthroughExpRow}>
              <span className={styles.walkthroughExpRole}>
                {block.experienceRole} — {block.experienceOrg}
              </span>
              <span className={styles.walkthroughExpDates}>
                {block.experienceDates}
              </span>
            </div>
            <ul className={styles.walkthroughBullets}>
              {block.bullets.map((bullet, bulletIdx) => (
                <li key={bulletIdx}>{bullet}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className={styles.walkthroughSectionHead}>
              {block.skillsHeading}
            </p>
            <div className={styles.walkthroughSkills}>
              {block.skills.map((skill) => (
                <span key={skill} className={styles.walkthroughSkillChip}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.walkthroughFooter}>
            <p className={styles.walkthroughNote}>{block.note}</p>
            <Link
              href={exampleHref(locale, block.exampleId)}
              className={styles.inlineLink}
            >
              <span>{copy.walkthroughOpenExample}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      );
    }
  }
}

type ArticleViewProps = {
  article: BlogArticle;
};

export function ArticleView({ article }: ArticleViewProps) {
  const { locale } = article;
  const copy = BLOG_UI_COPY[locale];
  const categoryLabel = copy.categories[article.category];
  const relatedArticles = getRelatedBlogArticles(locale, article);
  const articlePath = blogPath(locale, article.slug);

  const primaryExample = article.primaryExampleId
    ? getExampleMeta(article.primaryExampleId)
    : null;

  const tocItems = article.sections.map((section) => ({
    id: section.id,
    heading: section.heading,
  }));

  const structuredData = [
    articleSchema({
      title: article.title,
      description: article.description,
      path: articlePath,
      locale,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      keywords: article.keywords,
      section: categoryLabel,
      image: article.illustration?.src,
    }),
    breadcrumbSchema([
      { name: copy.homeBreadcrumb, path: homePath(locale) },
      { name: copy.blogBreadcrumb, path: blogPath(locale) },
      { name: article.title, path: articlePath },
    ]),
    faqSchema(article.faq),
  ];

  return (
    <>
      <JsonLd data={structuredData} />

      <article>
        <header className={styles.articleHeaderBand}>
          <div className="container">
            <nav
              className={styles.breadcrumb}
              aria-label={copy.breadcrumbAria}
            >
              <Link href={homePath(locale)}>{copy.homeBreadcrumb}</Link>
              <span className={styles.breadcrumbSep} aria-hidden>
                /
              </span>
              <Link href={blogPath(locale)}>{copy.blogBreadcrumb}</Link>
              <span className={styles.breadcrumbSep} aria-hidden>
                /
              </span>
              <span>{categoryLabel}</span>
            </nav>

            <div className={styles.articleHeaderInner}>
              <div className={styles.metaRow}>
                <span className={styles.categoryBadge}>{categoryLabel}</span>
                <span>{copy.minRead(article.readingTimeMinutes)}</span>
                <span className={styles.metaSep} aria-hidden />
                <time dateTime={article.updatedAt}>
                  {copy.updatedLabel}{" "}
                  {formatBlogDate(article.updatedAt, locale)}
                </time>
              </div>

              <h1 className={styles.articleTitle}>{article.title}</h1>
              <p className={styles.articleLead}>{article.excerpt}</p>

              <div className={styles.quickJumpRow}>
                <Link
                  href={jobMatchPath(locale)}
                  className={styles.inlineLink}
                >
                  <span>{copy.quickJumpJobMatch}</span>
                  <ArrowRightIcon />
                </Link>
                {primaryExample && (
                  <Link
                    href={exampleHref(locale, primaryExample.id)}
                    className={styles.inlineLink}
                  >
                    <span>
                      {copy.quickJumpExample(primaryExample.labels[locale])}
                    </span>
                    <ArrowRightIcon />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>

        <div className={styles.readerBand}>
          <div className="container">
            <div className={styles.readerGrid}>
              <div className={styles.articleProse}>
                <details className={styles.mobileToc}>
                  <summary>
                    <span>{copy.tocMobileToggle}</span>
                    <ChevronDownIcon />
                  </summary>
                  <ol className={styles.mobileTocList}>
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a href={`#${item.id}`}>
                          {String(idx + 1).padStart(2, "0")}. {item.heading}
                        </a>
                      </li>
                    ))}
                  </ol>
                </details>

                {article.sections.map((section, sectionIdx) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={styles.section}
                    aria-labelledby={`heading-${section.id}`}
                  >
                    <span className={styles.sectionIndex} aria-hidden>
                      {String(sectionIdx + 1).padStart(2, "0")}
                    </span>
                    <h2
                      id={`heading-${section.id}`}
                      className={styles.sectionHeading}
                    >
                      {section.heading}
                    </h2>
                    <div className={styles.blockStack}>
                      {section.blocks.map((block, blockIdx) =>
                        renderBlock(block, blockIdx, locale, copy),
                      )}
                    </div>
                  </section>
                ))}

                {/* Recommended Templates Strip */}
                <section
                  className={styles.resourceStrip}
                  aria-labelledby="recommended-templates-heading"
                >
                  <div className={styles.resourceStripHeader}>
                    <h2
                      id="recommended-templates-heading"
                      className={styles.resourceStripTitle}
                    >
                      {copy.templatesStripHeading}
                    </h2>
                    <Link
                      href={templatesPath(locale)}
                      className={styles.inlineLink}
                    >
                      <span>{copy.allTemplatesLink}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                  <p className={styles.resourceStripLead}>
                    {copy.templatesStripLead}
                  </p>
                  <div className={styles.resourceCards}>
                    {article.relatedTemplateIds.map((tplId) => {
                      const tpl = getTemplateMeta(tplId);
                      return (
                        <Link
                          key={tplId}
                          href={templateHref(locale, tplId)}
                          className={styles.resourceCard}
                        >
                          <div className={styles.resourceCardTop}>
                            <span className={styles.resourceCardName}>
                              {tpl.name}
                            </span>
                            <span className={styles.resourceCardBadge}>
                              {tpl.layout === "single-column"
                                ? copy.singleColumnBadge
                                : copy.twoColumnBadge}
                            </span>
                          </div>
                          <p className={styles.resourceCardDesc}>
                            {tpl.tagline[locale]}
                          </p>
                        </Link>
                      );
                    })}
                  </div>
                </section>

                {/* Matching Resume Examples Strip */}
                <section
                  className={styles.resourceStrip}
                  aria-labelledby="matching-examples-heading"
                >
                  <div className={styles.resourceStripHeader}>
                    <h2
                      id="matching-examples-heading"
                      className={styles.resourceStripTitle}
                    >
                      {copy.examplesStripHeading}
                    </h2>
                    <Link
                      href={examplesPath(locale)}
                      className={styles.inlineLink}
                    >
                      <span>{copy.allExamplesLink}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                  <p className={styles.resourceStripLead}>
                    {copy.examplesStripLead}
                  </p>
                  <div className={styles.resourceCards}>
                    {article.relatedExampleIds.map((exampleId) => {
                      const ex = getExampleMeta(exampleId);
                      return (
                        <Link
                          key={exampleId}
                          href={exampleHref(locale, exampleId)}
                          className={styles.resourceCard}
                        >
                          <span className={styles.resourceCardName}>
                            {ex.labels[locale]}
                          </span>
                          <span className={styles.resourceCardDesc}>
                            {copy.walkthroughOpenExample}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </section>

                {/* FAQ Accordion */}
                <section
                  className={styles.faqBlock}
                  aria-labelledby="article-faq-heading"
                >
                  <h2
                    id="article-faq-heading"
                    className={styles.resourceStripTitle}
                  >
                    {copy.faqHeading}
                  </h2>
                  <div className={styles.faqList}>
                    {article.faq.map((item) => (
                      <details key={item.question} className={styles.faqItem}>
                        <summary>
                          <span>{item.question}</span>
                          <ChevronDownIcon />
                        </summary>
                        <p className={styles.faqAnswer}>{item.answer}</p>
                      </details>
                    ))}
                  </div>
                </section>

                {/* Calm Dual CTA Sheet */}
                <section
                  className={styles.bottomCta}
                  aria-labelledby="article-cta-heading"
                >
                  <span className={styles.eyebrow}>
                    {copy.bottomCtaEyebrow}
                  </span>
                  <h2 id="article-cta-heading" className={styles.bottomCtaTitle}>
                    {copy.bottomCtaHeading}
                  </h2>
                  <p className={styles.bottomCtaBody}>{copy.bottomCtaBody}</p>
                  <div className={styles.bottomCtaActions}>
                    <Link
                      href={jobMatchPath(locale)}
                      className="button button--primary"
                    >
                      {copy.bottomCtaPrimary}
                    </Link>
                    <a
                      href={BUILDER_URL}
                      className="button button--secondary"
                    >
                      {copy.bottomCtaSecondary}
                    </a>
                  </div>
                  <p className={styles.bottomCtaReassure}>
                    {copy.bottomCtaReassure}
                  </p>
                </section>
              </div>

              {/* Sticky Right Rail */}
              <aside className={styles.sidebarRail}>
                <ArticleToc heading={copy.tocHeading} sections={tocItems} />

                <div className={styles.sidebarCtaCard}>
                  <span className={styles.sidebarCtaEyebrow}>
                    {copy.sidebarCardEyebrow}
                  </span>
                  <h2 className={styles.sidebarCtaTitle}>
                    {copy.sidebarCardHeading}
                  </h2>
                  <p className={styles.sidebarCtaBody}>
                    {copy.sidebarCardBody}
                  </p>
                  <div className={styles.sidebarCtaActions}>
                    <Link
                      href={jobMatchPath(locale)}
                      className={`button button--primary button--sm ${styles.sidebarCtaBtn}`}
                    >
                      {copy.sidebarCardPrimaryCta}
                    </Link>
                    <a
                      href={BUILDER_URL}
                      className={`button button--secondary button--sm ${styles.sidebarCtaBtn}`}
                    >
                      {copy.sidebarCardSecondaryCta}
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 && (
        <section
          className={styles.relatedBand}
          aria-labelledby="related-articles-heading"
        >
          <div className="container">
            <h2 id="related-articles-heading" className={styles.relatedHeading}>
              {copy.relatedHeading}
            </h2>
            <div className={styles.relatedGrid}>
              {relatedArticles.map((related) => (
                <article key={related.id} className={styles.articleCard}>
                  <div className={styles.metaRow}>
                    <span className={styles.categoryBadge}>
                      {copy.categories[related.category]}
                    </span>
                    <span>{copy.minRead(related.readingTimeMinutes)}</span>
                  </div>
                  <h3 className={styles.cardTitle}>
                    <Link href={blogPath(locale, related.slug)}>
                      {related.title}
                    </Link>
                  </h3>
                  <p className={styles.cardExcerpt}>{related.excerpt}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.hubCountNote}>
                      {formatBlogDate(related.updatedAt, locale)}
                    </span>
                    <Link
                      href={blogPath(locale, related.slug)}
                      className={styles.inlineLink}
                    >
                      <span>{copy.readGuide}</span>
                      <ArrowRightIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
