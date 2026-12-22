"use client";

import { useState } from "react";
import { getContent } from "../content";
import type { Locale } from "../lib/i18n/config";
import { cn } from "./ui";

type Decision = "pending" | "kept" | "skipped";

/** One suggested change the visitor can keep or skip; keeping it recounts the job match. */
export function SuggestionDemo({ locale = "en" }: { locale?: Locale }) {
  const { suggestion } = getContent(locale).howItWorks;
  const [decision, setDecision] = useState<Decision>("pending");
  const found = decision === "kept" ? 4 : 3;

  return (
    <div className="suggest doc" role="group" aria-label={suggestion.groupLabel} data-decision={decision}>
      <p className="doc__kind">{suggestion.where}</p>
      <p className="suggest__before">
        <del>{suggestion.before}</del>
      </p>
      <p className="suggest__after">
        <ins>{suggestion.after}</ins>
      </p>
      <p className="suggest__why">{suggestion.why}</p>
      <div className="suggest__actions">
        {decision === "pending" ? (
          <>
            <button type="button" className="button button--primary button--xs" onClick={() => setDecision("kept")}>
              {suggestion.keep}
            </button>
            <button type="button" className="button button--secondary button--xs" onClick={() => setDecision("skipped")}>
              {suggestion.skip}
            </button>
          </>
        ) : (
          <>
            <span className={cn("suggest__verdict", decision === "kept" && "suggest__verdict--kept")}>
              {decision === "kept" ? suggestion.kept : suggestion.skipped}
            </span>
            <button type="button" className="text-button" onClick={() => setDecision("pending")}>
              {suggestion.undo}
            </button>
          </>
        )}
      </div>
      <p className="suggest__match" aria-live="polite">
        <span>{suggestion.matchLabel}</span>
        <strong key={found} className="suggest__count">
          {found}
        </strong>
        <span>{suggestion.matchOf}</span>
      </p>
    </div>
  );
}
