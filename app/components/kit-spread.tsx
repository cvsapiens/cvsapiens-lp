"use client";

import Link from "next/link";
import { useState } from "react";
import { getContent, type Content } from "../content";
import type { KitItemId } from "../content/types";
import { jobMatchPath, type Locale } from "../lib/i18n/config";
import { Thread, type ThreadStop } from "./thread";
import { Clip, StatusDot, cn } from "./ui";

// Enters from Showcase on the left, arcs across the open top space to clip the preview, then exits right into Pricing.
const THREAD: ThreadStop[] = [
  { x: -0.035, y: 0 },
  { x: -0.035, y: 40 },
  { x: 0.55, y: 56 },
  { pin: "desk" },
  { x: 1.035, level: "desk", dy: 120 },
  { x: 1.035, fromBottom: 0 },
];

function KitPanel({
  active,
  kit,
  locale,
}: {
  active: KitItemId;
  kit: Content["kit"];
  locale: Locale;
}) {
  if (active === "match") {
    return (
      <div className="kit-panel kit-panel--match">
        <p className="doc__kind">{kit.match.title}</p>
        <p className="match__count">
          <strong>{kit.match.found}</strong> {kit.match.of}
        </p>
        <ul className="match__rows">
          {kit.match.rows.map((row) => (
            <li key={row.requirement}>
              <span>{row.requirement}</span>
              <span className={`match-status match-status--${row.status}`}>
                <StatusDot status={row.status} />
                {row.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="match__footnote">{kit.match.footnote}</p>
        <div className="kit-panel__cta">
          <Link className="text-link" href={jobMatchPath(locale)}>
            {kit.matchCta}
          </Link>
        </div>
      </div>
    );
  }

  if (active === "letter") {
    return (
      <div className="kit-panel kit-panel--letter">
        <p className="doc__kind">{kit.letter.title}</p>
        <p className="letter__greeting">{kit.letter.greeting}</p>
        <p className="kit-panel__prose">{kit.letter.body}</p>
        <span className="doc-lines" aria-hidden />
        <p className="kit-panel__signoff">{kit.letter.signoff}</p>
      </div>
    );
  }

  if (active === "board") {
    return (
      <div className="kit-panel kit-panel--board">
        <p className="doc__kind">{kit.board.title}</p>
        <ol className="kit-stages" aria-label={kit.board.stagesLabel}>
          {kit.board.stages.map((stage) => (
            <li key={stage} className={cn("kit-stage", stage === kit.board.activeStage && "kit-stage--active")}>
              {stage}
            </li>
          ))}
        </ol>
        <div className="app-card kit-board__card">
          <span className="app-card__mark" aria-hidden>
            {kit.board.company.slice(0, 2).toUpperCase()}
          </span>
          <span className="app-card__text">
            <span className="app-card__role">{kit.board.role}</span>
            <span className="app-card__company">{kit.board.company}</span>
          </span>
          <span className="pill pill--applied">{kit.board.activeStage}</span>
          <span className="app-card__meta">{kit.board.meta}</span>
        </div>
        <p className="spread__exports">
          {kit.board.exports.map((format) => (
            <span key={format}>{format}</span>
          ))}
        </p>
      </div>
    );
  }

  return (
    <div className="kit-panel kit-panel--prep">
      <p className="doc__kind">{kit.prep.title}</p>
      <p className="prep__question">{kit.prep.question}</p>
      <p className="prep__tip">{kit.prep.tip}</p>
    </div>
  );
}

/** Interactive 4-tab overview of the application kit: one crisp preview at a time instead of a text wall. */
export function KitSpread({ locale = "en" }: { locale?: Locale }) {
  const { kit } = getContent(locale);
  const [active, setActive] = useState<KitItemId>("match");
  const activeItem = kit.items.find((entry) => entry.id === active) ?? kit.items[0];

  return (
    <section className="band band--deep" aria-labelledby="kit-title">
      <div className="container lane">
        <Thread stops={THREAD} />
        <div className="section-head">
          <h2 id="kit-title" className="h2">
            {kit.title}
          </h2>
          <p className="body-lg">{kit.lead}</p>
        </div>

        <div className="kit-tabs">
          <div className="kit-tabs__list" role="tablist" aria-label={kit.tabsLabel}>
            {kit.items.map((entry) => {
              const selected = entry.id === active;
              return (
                <button
                  key={entry.id}
                  id={`kit-tab-${entry.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`kit-panel-${entry.id}`}
                  className={cn("kit-tab", selected && "kit-tab--active")}
                  onClick={() => setActive(entry.id)}
                >
                  <span className="kit-tab__title">{entry.title}</span>
                  <span className="kit-tab__body">{entry.body}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`kit-panel-${activeItem.id}`}
            role="tabpanel"
            aria-labelledby={`kit-tab-${activeItem.id}`}
            className="kit-stage-wrap"
          >
            <p className="kit-stage__mobile-desc">{activeItem.body}</p>
            <div className="kit-stage__card doc">
              <Clip pin="desk" />
              <KitPanel active={activeItem.id} kit={kit} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
