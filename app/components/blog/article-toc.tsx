"use client";

import { useEffect, useState } from "react";
import styles from "./blog.module.css";

export type TocSectionItem = {
  id: string;
  heading: string;
};

type ArticleTocProps = {
  heading: string;
  sections: readonly TocSectionItem[];
};

export function ArticleToc({ heading, sections }: ArticleTocProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-12% 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className={styles.tocCard} aria-label={heading}>
      <p className={styles.tocHeading}>{heading}</p>
      <ol className={styles.tocList}>
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={
                  isActive
                    ? `${styles.tocLink} ${styles.tocLinkActive}`
                    : styles.tocLink
                }
                aria-current={isActive ? "location" : undefined}
              >
                {section.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
