import Image from "next/image";
import { APP_URLS, getContent } from "../content";
import type { Locale } from "../lib/i18n/config";
import { Thread, type ThreadStop } from "./thread";
import { ButtonLink } from "./ui";

// The thread ends here, tied off beside the button.
const THREAD: ThreadStop[] = [{ x: 0.345, y: 0 }, { pin: "knot" }];

export function FinalCta({ locale = "en" }: { locale?: Locale }) {
  const { finalCta } = getContent(locale);

  return (
    <section className="band final" aria-labelledby="final-title" id="final-cta">
      <div className="container lane final__grid">
        <Thread stops={THREAD} />
        <Image
          src="/illustrations/sign-in-required.svg"
          alt=""
          width={1196}
          height={1024}
          className="final__art"
        />
        <div className="final__text">
          <h2 id="final-title" className="h2">
            {finalCta.title}
          </h2>
          <p className="body-lg">{finalCta.body}</p>
          <div className="final__actions">
            <span className="knot" data-thread-pin="knot" aria-hidden>
              {/* The thread's end, tied in a bow beside the button. */}
              <svg viewBox="0 0 32 32" focusable="false">
                <path d="M16 15 C 10 5, 2 9, 5 15 C 7 19, 13 17, 16 15 C 19 17, 25 19, 27 15 C 30 9, 22 5, 16 15 Z" />
                <path d="M16 15 L 11 26 M16 15 L 21 27" />
              </svg>
            </span>
            <ButtonLink href={APP_URLS.builder}>{finalCta.primary}</ButtonLink>
            <p className="reassure">{finalCta.reassurance}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
