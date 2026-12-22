"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import {
  blogPath,
  examplesPath,
  templatesPath,
  type Locale,
} from "../../lib/i18n/config";
import {
  analyzeJobMatch,
  type CheckStatus,
  type RequirementMatchItem,
} from "../../lib/job-match/analyze";
import { formatResumeCheck, JOB_MATCH_COPY } from "../../lib/job-match/copy";
import { findPhrase } from "../../lib/job-match/matcher";
import { SAMPLES_BY_LOCALE, type JobMatchSample } from "../../lib/job-match/samples";
import { countWords, fold, foldWithMap } from "../../lib/job-match/text";
import styles from "./job-match.module.css";

const BUILDER_URL = "https://app.cvsapiens.com/builder";

type FilterKey = "all" | "missing" | "found" | "synonym";

function HighlightedExcerpt({
  excerpt,
  highlightTerm,
}: {
  excerpt: string;
  highlightTerm: string;
}) {
  const foldedNeedle = fold(highlightTerm).trim();
  if (!foldedNeedle) return <>{excerpt}</>;

  const { folded, startMap, endMap } = foldWithMap(excerpt);
  const positions = findPhrase(folded, foldedNeedle);
  if (positions.length === 0) return <>{excerpt}</>;

  const pos = positions[0];
  const origStart = startMap[pos] ?? 0;
  const lastIdx = Math.min(pos + foldedNeedle.length - 1, endMap.length - 1);
  const origEnd = endMap[lastIdx] ?? excerpt.length;

  return (
    <>
      {excerpt.slice(0, origStart)}
      <span className={styles.excerptHit}>{excerpt.slice(origStart, origEnd)}</span>
      {excerpt.slice(origEnd)}
    </>
  );
}

function CheckStatusIcon({ status }: { status: CheckStatus }) {
  if (status === "pass") {
    return (
      <span className={`${styles.checkIconWrap} ${styles.checkIconPass}`} aria-hidden>
        <svg className={styles.checkIconSvg} viewBox="0 0 20 20" focusable="false">
          <path
            d="M4.5 10.5l3.5 3.5 7.5-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      className={`${styles.checkIconWrap} ${
        status === "issue" ? styles.checkIconIssue : styles.checkIconAttention
      }`}
      aria-hidden
    >
      <svg className={styles.checkIconSvg} viewBox="0 0 20 20" focusable="false">
        <path
          d="M10 6v4.75M10 14h.01"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function RequirementRow({
  item,
  locale,
}: {
  item: RequirementMatchItem;
  locale: Locale;
}) {
  const t = JOB_MATCH_COPY[locale].results;

  let badgeClass = styles.statusBadgeMissing;
  let badgeText = t.statusMissing;

  if (item.status === "found") {
    badgeClass = styles.statusBadgeFound;
    badgeText =
      item.isAlternativeGroup && item.foundAs
        ? t.statusFoundChoice(item.foundAs)
        : t.statusFound;
  } else if (item.status === "synonym") {
    badgeClass = styles.statusBadgeSynonym;
    badgeText = item.foundAs ? t.statusSynonym(item.foundAs) : t.statusFound;
  }

  const highlightTarget = item.foundAs ?? item.term;

  return (
    <li className={styles.matchRow}>
      <div className={styles.matchRowTop}>
        <span className={styles.matchTermWrap}>
          <span className={styles.matchTerm}>{item.term}</span>
        </span>
        <span className={`${styles.statusBadge} ${badgeClass}`}>
          <span className={styles.statusDot} aria-hidden />
          {badgeText}
        </span>
      </div>
      {item.excerpt ? (
        <p className={styles.excerptBox}>
          <span className={styles.excerptPrefix}>{t.matchedInResume}</span>
          “<HighlightedExcerpt excerpt={item.excerpt} highlightTerm={highlightTarget} />”
        </p>
      ) : null}
    </li>
  );
}

export function JobMatchWorkspace({ locale }: { locale: Locale }) {
  const copy = JOB_MATCH_COPY[locale];
  const samples = SAMPLES_BY_LOCALE[locale];

  const [jobText, setJobText] = useState("");
  const [resumeText, setResumeText] = useState("");
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
  const [hasRun, setHasRun] = useState(false);
  const [showEmptyHint, setShowEmptyHint] = useState(false);
  const [filter, setFilter] = useState<FilterKey>("all");
  const [copied, setCopied] = useState(false);

  const resultsRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const deferredJob = useDeferredValue(jobText);
  const deferredResume = useDeferredValue(resumeText);

  const jobWordCount = useMemo(() => countWords(jobText), [jobText]);
  const resumeWordCount = useMemo(() => countWords(resumeText), [resumeText]);

  const canAnalyze = jobText.trim().length > 0 && resumeText.trim().length > 0;

  const analysis = useMemo(() => {
    if (!hasRun) return null;
    if (!deferredJob.trim() || !deferredResume.trim()) return null;
    return analyzeJobMatch(deferredJob, deferredResume, locale);
  }, [hasRun, deferredJob, deferredResume, locale]);

  const handleLoadSample = (sample: JobMatchSample) => {
    setJobText(sample.jobDescription);
    setResumeText(sample.resumeText);
    setActiveSampleId(sample.id);
    setHasRun(true);
    setShowEmptyHint(false);
    setFilter("all");
    setCopied(false);
  };

  const handleRun = () => {
    if (!canAnalyze) {
      setShowEmptyHint(true);
      return;
    }
    setShowEmptyHint(false);
    setHasRun(true);
    setFilter("all");
    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const handleClearBoth = () => {
    setJobText("");
    setResumeText("");
    setActiveSampleId(null);
    setHasRun(false);
    setShowEmptyHint(false);
    setFilter("all");
    setCopied(false);
  };

  const filteredMatches = useMemo(() => {
    if (!analysis) return [];
    if (filter === "all") return analysis.matches;
    if (filter === "missing") return analysis.matches.filter((m) => m.status === "notFound");
    if (filter === "found") return analysis.matches.filter((m) => m.status === "found");
    return analysis.matches.filter((m) => m.status === "synonym");
  }, [analysis, filter]);

  const missingMatches = useMemo(
    () => (analysis ? analysis.matches.filter((m) => m.status === "notFound") : []),
    [analysis],
  );

  const handleCopyMissing = async () => {
    if (missingMatches.length === 0) return;
    const payload = missingMatches.map((m) => `- ${m.term}`).join("\n");
    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      const fallback = document.createElement("textarea");
      fallback.value = payload;
      fallback.setAttribute("readonly", "");
      fallback.style.position = "fixed";
      fallback.style.opacity = "0";
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      document.body.removeChild(fallback);
    }
    setCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
  };

  const primaryHeadline = analysis
    ? analysis.required.total > 0
      ? copy.results.requiredShown(analysis.required.found, analysis.required.total)
      : copy.results.allShown(analysis.totals.found, analysis.totals.total)
    : null;

  const filteredRequired = filteredMatches.filter((m) => m.kind === "required");
  const filteredNice = filteredMatches.filter((m) => m.kind === "nice");
  const showGroupHeadings =
    analysis !== null && analysis.required.total > 0 && analysis.niceToHave.total > 0;

  return (
    <section className={styles.workspaceSection} aria-label={copy.meta.toolName}>
      <div className={`container ${styles.workspaceShell}`}>
        {/* Sample loader + local privacy seal */}
        <div className={styles.utilityBar}>
          <div className={styles.samplesGroup}>
            <span className={styles.samplesLabel}>{copy.workspace.sampleIntro}</span>
            {samples.map((sample) => {
              const active = activeSampleId === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  aria-pressed={active}
                  className={`${styles.sampleButton} ${
                    active ? styles.sampleButtonActive : ""
                  }`}
                  onClick={() => handleLoadSample(sample)}
                >
                  <span>{sample.label}</span>
                  <span className={styles.sampleTag}>{sample.roleTag}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.privacyPill}>
            <svg
              className={styles.privacyIcon}
              viewBox="0 0 20 20"
              aria-hidden
              focusable="false"
            >
              <path
                d="M10 2.5l6 2.25v4.5c0 4.02-2.55 7.42-6 8.25-3.45-.83-6-4.23-6-8.25v-4.5l6-2.25z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 10.25l1.75 1.75 3.5-3.75"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{copy.workspace.privacyBadge}</span>
          </div>
        </div>

        {/* Two-pane proofing desk */}
        <div className={styles.editorsGrid}>
          <div className={styles.sheet}>
            <div className={styles.sheetHeader}>
              <div className={styles.sheetTitleWrap}>
                <span
                  className={`${styles.sheetBadge} ${styles.sheetBadgeJob}`}
                  aria-hidden
                />
                <label htmlFor="job-match-job-input" className={styles.sheetLabel}>
                  {copy.workspace.jobLabel}
                </label>
              </div>
              <div className={styles.sheetMeta}>
                <span>{copy.workspace.wordCount(jobWordCount)}</span>
                {jobText.length > 0 ? (
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => {
                      setJobText("");
                      setActiveSampleId(null);
                    }}
                  >
                    {copy.workspace.clear}
                  </button>
                ) : null}
              </div>
            </div>
            <textarea
              id="job-match-job-input"
              className={styles.textarea}
              value={jobText}
              onChange={(event) => {
                setJobText(event.target.value);
                setActiveSampleId(null);
                if (showEmptyHint) setShowEmptyHint(false);
              }}
              placeholder={copy.workspace.jobPlaceholder}
              spellCheck={false}
            />
          </div>

          <div className={styles.sheet}>
            <div className={styles.sheetHeader}>
              <div className={styles.sheetTitleWrap}>
                <span
                  className={`${styles.sheetBadge} ${styles.sheetBadgeResume}`}
                  aria-hidden
                />
                <label htmlFor="job-match-resume-input" className={styles.sheetLabel}>
                  {copy.workspace.resumeLabel}
                </label>
              </div>
              <div className={styles.sheetMeta}>
                <span>{copy.workspace.wordCount(resumeWordCount)}</span>
                {resumeText.length > 0 ? (
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => {
                      setResumeText("");
                      setActiveSampleId(null);
                    }}
                  >
                    {copy.workspace.clear}
                  </button>
                ) : null}
              </div>
            </div>
            <textarea
              id="job-match-resume-input"
              className={styles.textarea}
              value={resumeText}
              onChange={(event) => {
                setResumeText(event.target.value);
                setActiveSampleId(null);
                if (showEmptyHint) setShowEmptyHint(false);
              }}
              placeholder={copy.workspace.resumePlaceholder}
              spellCheck={false}
            />
          </div>
        </div>

        {/* Action controls */}
        <div className={styles.controlsRow}>
          <div className={styles.controlsPrimary}>
            <button
              type="button"
              className="button button--primary"
              onClick={handleRun}
            >
              <svg className="icon" viewBox="0 0 20 20" aria-hidden focusable="false">
                <circle
                  cx="9"
                  cy="9"
                  r="5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                />
                <path
                  d="M13.2 13.2l3.6 3.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
              {hasRun && analysis
                ? copy.workspace.recheckButton
                : copy.workspace.runButton}
            </button>

            {hasRun && analysis ? (
              <span className={styles.liveStatus}>
                <span className={styles.liveDot} aria-hidden />
                {copy.workspace.liveUpdating}
              </span>
            ) : null}
          </div>

          {jobText.length > 0 || resumeText.length > 0 ? (
            <button
              type="button"
              className="button button--secondary button--sm"
              onClick={handleClearBoth}
            >
              {copy.workspace.clearBoth}
            </button>
          ) : null}
        </div>

        {showEmptyHint ? (
          <p className={styles.emptyAlert} role="status" aria-live="polite">
            {copy.workspace.emptyHint}
          </p>
        ) : null}

        {/* Results dashboard */}
        {analysis ? (
          <div
            ref={resultsRef}
            className={styles.resultsWrap}
            aria-live="polite"
            aria-atomic="false"
          >
            {analysis.totals.total === 0 ? (
              <div className={styles.summaryCard}>
                <span className={styles.summaryPin} aria-hidden />
                <p className={styles.emptyAlert} style={{ margin: 0 }}>
                  {copy.workspace.noRequirementsDetected}
                </p>
              </div>
            ) : (
              <>
                {/* 1. Honest count summary sheet (ZERO fake percentages) */}
                <div className={styles.summaryCard}>
                  <span className={styles.summaryPin} aria-hidden />

                  <div className={styles.summaryTop}>
                    <div className={styles.summaryHeadlineBlock}>
                      <p className={styles.summaryEyebrow}>{copy.results.summaryEyebrow}</p>
                      {primaryHeadline ? (
                        <p className={styles.summaryCount}>
                          <strong className={styles.summaryCountNum}>
                            {primaryHeadline.lead}
                          </strong>
                          <span>{primaryHeadline.rest}</span>
                        </p>
                      ) : null}
                      {analysis.required.total > 0 && analysis.niceToHave.total > 0 ? (
                        <p className={styles.summarySubcount}>
                          {copy.results.niceToHaveShown(
                            analysis.niceToHave.found,
                            analysis.niceToHave.total,
                          )}
                        </p>
                      ) : null}
                    </div>

                    {/* 1-to-1 segmented requirement coverage bar */}
                    <div className={styles.segmentPanel}>
                      <div
                        className={styles.segmentBar}
                        role="group"
                        aria-label={copy.results.segmentAriaLabel}
                      >
                        {analysis.matches.map((item) => {
                          const cellClass =
                            item.status === "found"
                              ? styles.segmentFound
                              : item.status === "synonym"
                                ? styles.segmentSynonym
                                : styles.segmentMissing;
                          const targetFilter: FilterKey =
                            item.status === "found"
                              ? "found"
                              : item.status === "synonym"
                                ? "synonym"
                                : "missing";
                          const statusText =
                            item.status === "found"
                              ? copy.results.statusFound
                              : item.status === "synonym" && item.foundAs
                                ? copy.results.statusSynonym(item.foundAs)
                                : copy.results.statusMissing;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              className={`${styles.segmentCell} ${cellClass}`}
                              title={`${item.term} — ${statusText}`}
                              aria-label={`${item.term}: ${statusText}`}
                              onClick={() =>
                                setFilter((current) =>
                                  current === targetFilter ? "all" : targetFilter,
                                )
                              }
                            />
                          );
                        })}
                      </div>

                      <div className={styles.legendRow}>
                        <span className={styles.legendItem}>
                          <span
                            className={`${styles.legendSwatch} ${styles.segmentFound}`}
                            aria-hidden
                          />
                          {copy.results.exactCount(analysis.totals.exact)}
                        </span>
                        <span className={styles.legendItem}>
                          <span
                            className={`${styles.legendSwatch} ${styles.segmentSynonym}`}
                            aria-hidden
                          />
                          {copy.results.synonymCount(analysis.totals.synonym)}
                        </span>
                        <span className={styles.legendItem}>
                          <span
                            className={`${styles.legendSwatch} ${styles.segmentMissing}`}
                            aria-hidden
                          />
                          {copy.results.missingCount(analysis.totals.missing)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {analysis.titleComparison || analysis.yearsMentioned ? (
                    <div className={styles.summaryFoot}>
                      {analysis.titleComparison ? (
                        <span className={styles.summaryMetaItem}>
                          <span className={styles.summaryMetaLabel}>
                            {copy.results.titleCheckLabel}:
                          </span>
                          <span>
                            {analysis.titleComparison.matched
                              ? copy.results.titleMatched(analysis.titleComparison.jobTitle)
                              : copy.results.titleMissing(
                                  analysis.titleComparison.jobTitle,
                                  analysis.titleComparison.missingWords,
                                )}
                          </span>
                        </span>
                      ) : null}
                      {analysis.yearsMentioned ? (
                        <span className={styles.summaryMetaItem}>
                          {copy.results.yearsNote(analysis.yearsMentioned)}
                        </span>
                      ) : null}
                    </div>
                  ) : null}
                </div>

                {/* 2. Detail Grid: Requirements left, Missing + Resume Checks right */}
                <div className={styles.detailGrid}>
                  <div className={styles.mainColumn}>
                    <div className={styles.panel}>
                      <div className={styles.panelHeader}>
                        <h2 className={styles.panelTitle}>{copy.results.summaryEyebrow}</h2>

                        <div
                          className={styles.filterBar}
                          role="group"
                          aria-label={copy.results.filters.groupLabel}
                        >
                          {(
                            [
                              { key: "all", label: copy.results.filters.all, count: analysis.totals.total },
                              { key: "missing", label: copy.results.filters.missing, count: analysis.totals.missing },
                              { key: "found", label: copy.results.filters.found, count: analysis.totals.exact },
                              { key: "synonym", label: copy.results.filters.synonym, count: analysis.totals.synonym },
                            ] as const
                          ).map((pill) => (
                            <button
                              key={pill.key}
                              type="button"
                              aria-pressed={filter === pill.key}
                              className={`${styles.filterPill} ${
                                filter === pill.key ? styles.filterPillActive : ""
                              }`}
                              onClick={() => setFilter(pill.key)}
                            >
                              <span>{pill.label}</span>
                              <span className={styles.filterCount}>({pill.count})</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {filteredMatches.length === 0 ? (
                        <p className={styles.emptyFilterMsg}>{copy.results.emptyFilter}</p>
                      ) : showGroupHeadings ? (
                        <>
                          {filteredRequired.length > 0 ? (
                            <div>
                              <h3 className={styles.groupHeading}>
                                {copy.results.groupRequired}
                              </h3>
                              <ul className={styles.matchList}>
                                {filteredRequired.map((item) => (
                                  <RequirementRow key={item.id} item={item} locale={locale} />
                                ))}
                              </ul>
                            </div>
                          ) : null}

                          {filteredNice.length > 0 ? (
                            <div>
                              <h3 className={styles.groupHeading}>{copy.results.groupNice}</h3>
                              <ul className={styles.matchList}>
                                {filteredNice.map((item) => (
                                  <RequirementRow key={item.id} item={item} locale={locale} />
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </>
                      ) : (
                        <ul className={styles.matchList}>
                          {filteredMatches.map((item) => (
                            <RequirementRow key={item.id} item={item} locale={locale} />
                          ))}
                        </ul>
                      )}
                    </div>

                    {analysis.extraKeywords.length > 0 ? (
                      <div className={styles.panelSoft}>
                        <div>
                          <h3 className={styles.panelTitle}>
                            {copy.results.extraKeywordsTitle}
                          </h3>
                          <p className={styles.panelLead}>
                            {copy.results.extraKeywordsLead}
                          </p>
                        </div>
                        <div className={styles.extraChips}>
                          {analysis.extraKeywords.map((kw) => (
                            <span
                              key={kw.term}
                              className={`${styles.extraChip} ${
                                kw.found ? styles.extraChipFound : ""
                              }`}
                            >
                              <span className={styles.statusDot} aria-hidden />
                              {kw.term}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}
                  </div>

                  {/* Sticky side panel: Missing terms copy box + Deterministic Resume Checks */}
                  <aside className={styles.sideColumn}>
                    <div className={styles.panelSoft}>
                      <div>
                        <h3 className={styles.panelTitle}>{copy.results.missingBoxTitle}</h3>
                        <p className={styles.panelLead}>{copy.results.missingBoxSubtitle}</p>
                      </div>

                      {missingMatches.length > 0 ? (
                        <>
                          <div className={styles.missingChips}>
                            {missingMatches.map((item) => (
                              <span
                                key={item.id}
                                className={`${styles.missingChip} ${
                                  item.kind === "nice" ? styles.missingChipNice : ""
                                }`}
                              >
                                {item.term}
                              </span>
                            ))}
                          </div>
                          <button
                            type="button"
                            className={`button button--secondary button--sm ${styles.copyBtn}`}
                            onClick={handleCopyMissing}
                          >
                            {copied ? (
                              <>
                                <svg className="icon" viewBox="0 0 20 20" aria-hidden focusable="false">
                                  <path
                                    d="M4.5 10.5l3.5 3.5 7.5-8"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                {copy.results.copiedMissing}
                              </>
                            ) : (
                              <>
                                <svg className="icon" viewBox="0 0 20 20" aria-hidden focusable="false">
                                  <rect
                                    x="7"
                                    y="7"
                                    width="9"
                                    height="10"
                                    rx="1.75"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                  />
                                  <path
                                    d="M5 13H4.75A1.75 1.75 0 013 11.25v-6.5A1.75 1.75 0 014.75 3h6.5A1.75 1.75 0 0113 4.75V5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                  />
                                </svg>
                                {copy.results.copyMissing}
                              </>
                            )}
                          </button>
                        </>
                      ) : (
                        <div className={styles.allCoveredBox}>
                          <p className={styles.allCoveredTitle}>{copy.results.allCoveredTitle}</p>
                          <p className={styles.allCoveredBody}>{copy.results.allCoveredBody}</p>
                        </div>
                      )}
                    </div>

                    <div className={styles.panelSoft}>
                      <div>
                        <h3 className={styles.panelTitle}>{copy.results.checksTitle}</h3>
                        <p className={styles.panelLead}>{copy.results.checksLead}</p>
                      </div>
                      <ul className={styles.checksList}>
                        {analysis.checks.map((check) => {
                          const formatted = formatResumeCheck(check, locale);
                          const statusLabel =
                            check.status === "pass"
                              ? copy.results.checkPass
                              : check.status === "issue"
                                ? copy.results.checkIssue
                                : copy.results.checkAttention;
                          return (
                            <li key={check.id} className={styles.checkItem}>
                              <CheckStatusIcon status={check.status} />
                              <div className={styles.checkBody}>
                                <div className={styles.checkTop}>
                                  <h4 className={styles.checkTitle}>{formatted.title}</h4>
                                  <span className="sr-only">({statusLabel})</span>
                                </div>
                                <p className={styles.checkDetail}>{formatted.detail}</p>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </aside>
                </div>
              </>
            )}

            {/* 3. Natural conversion CTA card */}
            <div className={styles.ctaCard}>
              <div className={styles.ctaGrid}>
                <div className={styles.ctaContent}>
                  <p className={styles.ctaEyebrow}>{copy.cta.eyebrow}</p>
                  <h2 className={styles.ctaTitle}>{copy.cta.title}</h2>
                  <p className={styles.ctaBody}>{copy.cta.body}</p>
                  <div className={styles.ctaActions}>
                    <a href={BUILDER_URL} className="button button--primary">
                      {copy.cta.primaryButton}
                    </a>
                    <p className={styles.ctaNote}>{copy.cta.secondaryNote}</p>
                  </div>
                </div>
                <Image
                  src="/illustration-icons-lp-svg/sapien-edit.svg"
                  alt=""
                  width={210}
                  height={210}
                  className={styles.ctaArt}
                />
              </div>

              <nav className={styles.crossLinks} aria-label={copy.cta.crossLinksTitle}>
                <span className={styles.crossLinksLabel}>{copy.cta.crossLinksTitle}:</span>
                <Link href={templatesPath(locale)} className="text-link">
                  {copy.cta.templatesLink}
                </Link>
                <Link href={examplesPath(locale)} className="text-link">
                  {copy.cta.examplesLink}
                </Link>
                <Link href={blogPath(locale)} className="text-link">
                  {copy.cta.blogLink}
                </Link>
              </nav>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
