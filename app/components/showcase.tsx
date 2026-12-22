"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { APP_URLS, getContent } from "../content";
import { templatesPath, type Locale } from "../lib/i18n/config";
import { Thread, type ThreadStop } from "./thread";
import { ButtonLink, CheckIcon, Clip, cn } from "./ui";

// Down the left margin, across to the clip holding the page, then behind it and back out.
const THREAD: ThreadStop[] = [
  { x: -0.035, y: 0 },
  { x: -0.035, level: "sample", dy: -28 },
  { pin: "sample" },
  { x: -0.035, at: 0.82 },
  { x: -0.035, fromBottom: 0 },
];

/** Interactive preview of real rendered pages from the app's templates. */
export function Showcase({ locale = "en" }: { locale?: Locale }) {
  const { showcase } = getContent(locale);
  const [activeIndex, setActiveIndex] = useState(0);
  const front = showcase.templates[activeIndex];
  const behindIndex = activeIndex === 0 ? 1 : 0;
  const behind = showcase.templates[behindIndex];

  return (
    <section id="templates" className="band showcase-band" aria-labelledby="showcase-title">
      <div className="container lane showcase">
        <Thread stops={THREAD} />
        <figure className="showcase__page">
          <div className="showcase__stack">
            <button
              type="button"
              className="showcase__sheet showcase__sheet--behind doc"
              onClick={() => setActiveIndex(behindIndex)}
              aria-label={`${showcase.showTemplatePrefix} ${behind.name}`}
            >
              <Image
                src={behind.src}
                alt=""
                width={behind.width}
                height={behind.height}
                sizes="(min-width: 1024px) 480px, 80vw"
              />
            </button>
            <div className="showcase__sheet doc">
              <Clip pin="sample" />
              <Image
                src={front.src}
                alt={front.alt}
                width={front.width}
                height={front.height}
                sizes="(min-width: 1024px) 480px, 80vw"
              />
            </div>
          </div>
          <div className="showcase__switcher" role="group" aria-label={showcase.switcherLabel}>
            {showcase.templates.map((tpl, index) => (
              <button
                key={tpl.id}
                type="button"
                className={cn("showcase__pill", index === activeIndex && "showcase__pill--active")}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span>{tpl.name}</span>
                <span className="showcase__pill-tag">{tpl.tag}</span>
              </button>
            ))}
          </div>
        </figure>
        <div className="showcase__text">
          <h2 id="showcase-title" className="h2">
            {showcase.title}
          </h2>
          <p className="body-lg">{showcase.lead}</p>
          <ul className="showcase__points">
            {showcase.points.map((point) => (
              <li key={point}>
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
          <div className="showcase__actions">
            <ButtonLink href={APP_URLS.builder}>{showcase.primary}</ButtonLink>
            <Link className="button button--secondary" href={templatesPath(locale)}>
              {showcase.browseAll}
            </Link>
            <a className="text-link" href={showcase.pdf} download>
              {showcase.sample}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
