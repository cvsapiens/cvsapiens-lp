import Image from "next/image";
import { getContent, type Content } from "../content";
import type { Locale } from "../lib/i18n/config";
import { SuggestionDemo } from "./suggestion-demo";
import { Thread, type ThreadStop } from "./thread";

// Enters from Hero on the right margin, threads the three numbered step pins, and exits left into Showcase.
const THREAD: ThreadStop[] = [
  { x: 1.035, y: 0 },
  { x: 1.035, level: "step-3", dy: -28 },
  { pin: "step-3" },
  { pin: "step-2" },
  { pin: "step-1" },
  { x: -0.035, level: "step-1", dy: 28 },
  { x: -0.035, fromBottom: 0 },
];

function PasteMock({ paste }: { paste: Content["howItWorks"]["paste"] }) {
  return (
    <div className="paste doc">
      <p className="doc__kind">{paste.label}</p>
      <div className="paste__box">
        <p className="paste__text">{paste.text}</p>
      </div>
      <p className="paste__meta">{paste.counts}</p>
    </div>
  );
}

/** The tailored copy as a file: a thumbnail of the real template page, its name and formats. */
function DownloadMock({
  download,
  showcase,
}: {
  download: Content["howItWorks"]["download"];
  showcase: Content["showcase"];
}) {
  const primaryTemplate = showcase.templates[0];

  return (
    <div className="download doc">
      <p className="doc__kind">{download.label}</p>
      <div className="download__file">
        <Image
          src={primaryTemplate.src}
          alt=""
          width={primaryTemplate.width}
          height={primaryTemplate.height}
          sizes="4.5rem"
          className="download__thumb"
        />
        <span className="download__text">
          <span className="download__name">{download.file}</span>
          <span className="download__meta">{showcase.thumbCaption}</span>
        </span>
      </div>
      <p className="download__formats">
        {download.formats.map((format) => (
          <span key={format}>{format}</span>
        ))}
      </p>
    </div>
  );
}

export function HowItWorks({ locale = "en" }: { locale?: Locale }) {
  const { howItWorks, showcase } = getContent(locale);
  const visuals = [
    <PasteMock key="paste" paste={howItWorks.paste} />,
    <SuggestionDemo key="suggest" locale={locale} />,
    <DownloadMock key="download" download={howItWorks.download} showcase={showcase} />,
  ];

  return (
    <section id="how-it-works" className="band band--deep" aria-labelledby="how-title">
      <div className="container lane">
        <Thread stops={THREAD} />
        <div className="section-head">
          <h2 id="how-title" className="h2">
            {howItWorks.title}
          </h2>
          <p className="body-lg">{howItWorks.lead}</p>
        </div>
        <ol className="steps">
          {howItWorks.steps.map((step, index) => (
            <li key={step.title} className={`step step--${index + 1}`}>
              <span className="step__pin" data-thread-pin={`step-${index + 1}`} aria-hidden>
                {index + 1}
              </span>
              <h3 className="h3">{step.title}</h3>
              <p>{step.body}</p>
              <div className="step__visual">{visuals[index]}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
