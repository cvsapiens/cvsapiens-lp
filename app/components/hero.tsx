import { APP_URLS, content } from "../content/en";
import { HeroVideo } from "./hero-video";
import { Thread, type ThreadStop } from "./thread";
import { ButtonLink, CheckIcon } from "./ui";

const { hero } = content;

// The thread leaves the pin on the demo video, sweeps to the right margin, and enters How It Works.
const THREAD: ThreadStop[] = [
  { pin: "hero-pin" },
  { x: 1.035, level: "hero-pin", dy: 36 },
  { x: 1.035, fromBottom: 0 },
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container lane hero__grid">
        <Thread className="thread--hero" stops={THREAD} />
        <div className="hero__copy">
          <h1 id="hero-title" className="display">
            {hero.title}
          </h1>
          <p className="lead">{hero.lead}</p>
          <div className="hero__actions" id="hero-cta">
            <ButtonLink href={APP_URLS.builder}>{hero.primary}</ButtonLink>
            <a href="#how-it-works" className="text-link">
              {hero.secondary}
            </a>
          </div>
          <ul className="hero__trust" aria-label="Included free">
            {hero.trust.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__scene">
          <span className="pin hero__pin" data-thread-pin="hero-pin" aria-hidden />
          <HeroVideo />
          {/* eslint-disable-next-line @next/next/no-img-element -- decorative SVG sticker from the earlier landing page */}
          <img
            className="sticker sticker--asterisk"
            src="/illustration-icons-lp-svg/iilustration-shape-three.svg"
            alt=""
            width={184}
            height={184}
          />
        </div>
      </div>
    </section>
  );
}
