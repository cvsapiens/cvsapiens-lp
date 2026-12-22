import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  LOCALE_OG,
  absoluteUrl,
  buildAllLocalePaths,
  buildAlternates,
  homePath,
  jobMatchPath,
  type Locale,
} from "../../lib/i18n/config";
import { JOB_MATCH_COPY } from "../../lib/job-match/copy";
import {
  JsonLd,
  breadcrumbSchema,
  faqSchema,
  webApplicationToolSchema,
} from "../../lib/seo/json-ld";
import { SubpageShell } from "../subpage-shell";
import { JobMatchWorkspace } from "./job-match-workspace";
import styles from "./job-match.module.css";

const ALL_TOOL_PATHS = buildAllLocalePaths(jobMatchPath);

export function buildJobMatchMetadata(locale: Locale): Metadata {
  const copy = JOB_MATCH_COPY[locale].meta;
  const path = jobMatchPath(locale);

  return {
    title: copy.title,
    description: copy.description,
    keywords: [...copy.keywords],
    alternates: buildAlternates(ALL_TOOL_PATHS, locale),
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: absoluteUrl(path),
      siteName: "CV Sapiens",
      locale: LOCALE_OG[locale],
      type: "website",
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: copy.toolName,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: copy.title,
      description: copy.description,
      images: ["/opengraph-image"],
    },
  };
}

export function JobMatchPageView({ locale }: { locale: Locale }) {
  const copy = JOB_MATCH_COPY[locale];
  const currentPath = jobMatchPath(locale);
  const currentHome = homePath(locale);

  const structuredData = [
    webApplicationToolSchema({
      name: copy.meta.toolName,
      description: copy.meta.description,
      path: currentPath,
      locale,
    }),
    breadcrumbSchema([
      { name: copy.meta.breadcrumbHome, path: currentHome },
      { name: copy.meta.breadcrumbTool, path: currentPath },
    ]),
    faqSchema(copy.faq.items),
  ];

  return (
    <SubpageShell locale={locale} alternatePaths={ALL_TOOL_PATHS}>
      <JsonLd data={structuredData} />

      {/* Editorial Hero */}
      <section className={styles.heroBand} aria-labelledby="job-match-title">
        <div className="container">
          <nav className={styles.breadcrumbs} aria-label={copy.meta.breadcrumbLabel}>
            <Link href={currentHome}>{copy.meta.breadcrumbHome}</Link>
            <span className={styles.breadcrumbSep} aria-hidden>
              /
            </span>
            <span aria-current="page">{copy.meta.breadcrumbTool}</span>
          </nav>

          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>{copy.hero.eyebrow}</span>
            <h1 id="job-match-title" className={styles.heroTitle}>
              {copy.hero.title}
            </h1>
            <p className={styles.heroLead}>{copy.hero.lead}</p>
            <ul className={styles.trustList}>
              {copy.hero.trustPills.map((pill) => (
                <li key={pill} className={styles.trustItem}>
                  <svg
                    className={styles.trustIcon}
                    viewBox="0 0 20 20"
                    aria-hidden
                    focusable="false"
                  >
                    <path
                      d="M4.5 10.5l3.5 3.5 7.5-8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>{pill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interactive Deterministic Workspace */}
      <JobMatchWorkspace locale={locale} />

      {/* Transparent Explainer Band */}
      <section className={styles.explainerBand} aria-labelledby="explainer-title">
        <div className="container">
          <div className={styles.explainerHead}>
            <h2 id="explainer-title" className="h2 h2--sm">
              {copy.explainer.title}
            </h2>
            <p className="body-lg">{copy.explainer.lead}</p>
          </div>

          <div className={styles.explainerGrid}>
            {copy.explainer.cards.map((card, index) => (
              <article key={card.title} className={styles.explainerCard}>
                <span className={styles.explainerIndex} aria-hidden>
                  {index + 1}
                </span>
                <h3 className={styles.explainerCardTitle}>{card.title}</h3>
                <p className={styles.explainerCardBody}>{card.body}</p>
              </article>
            ))}
          </div>

          <p className={styles.disclaimer}>{copy.explainer.disclaimer}</p>
        </div>
      </section>

      {/* Localized FAQ Band */}
      <section className={styles.faqBand} aria-labelledby="job-match-faq-title">
        <div className={`container ${styles.faqGrid}`}>
          <div className={styles.faqIntro}>
            <h2 id="job-match-faq-title" className="h2 h2--sm">
              {copy.faq.title}
            </h2>
            <Image
              src="/illustration-icons-lp-svg/sapien-thinking.svg"
              alt=""
              width={278}
              height={255}
              className={styles.faqArt}
            />
          </div>

          <div className={styles.faqList}>
            {copy.faq.items.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  <span>{item.question}</span>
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
                </summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
