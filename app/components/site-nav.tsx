"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { APP_URLS, getContent } from "../content";
import {
  LOCALES,
  LOCALE_HTML_LANG,
  LOCALE_LABELS,
  blogPath,
  examplesPath,
  homePath,
  jobMatchPath,
  templatesPath,
  type Locale,
} from "../lib/i18n/config";
import { ButtonLink, cn } from "./ui";

export type SiteNavProps = {
  locale?: Locale;
  isHome?: boolean;
  alternatePaths?: Partial<Record<Locale, string>>;
};

export function SiteNav({
  locale = "en",
  isHome = true,
  alternatePaths,
}: SiteNavProps) {
  const { nav } = getContent(locale);
  const [isOpen, setIsOpen] = useState(false);

  const pricingHref = isHome ? "#pricing" : `${homePath(locale)}#pricing`;
  const navItems = [
    { label: nav.items.templates, href: templatesPath(locale), anchor: false },
    { label: nav.items.examples, href: examplesPath(locale), anchor: false },
    { label: nav.items.jobMatch, href: jobMatchPath(locale), anchor: false },
    { label: nav.items.blog, href: blogPath(locale), anchor: false },
    { label: nav.items.pricing, href: pricingHref, anchor: isHome },
  ];

  useEffect(() => {
    if (!isOpen) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [isOpen]);

  return (
    <header className="site-nav">
      <div className="container site-nav__bar">
        <Link href={homePath(locale)} className="site-nav__logo" aria-label={nav.home}>
          <Image
            src="/illustration-icons-lp-svg/logo-horizontal-black.svg"
            alt=""
            width={656}
            height={92}
            priority
          />
        </Link>

        <nav className="site-nav__links" aria-label={nav.mainLabel}>
          {navItems.map((item) =>
            item.anchor ? (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ),
          )}
          <a href={APP_URLS.logIn}>{nav.logIn}</a>
        </nav>

        <div className="lang-switch site-nav__lang" role="group" aria-label={nav.languageLabel}>
          {LOCALES.map((targetLocale) => {
            const href = alternatePaths?.[targetLocale] ?? homePath(targetLocale);
            const active = targetLocale === locale;
            return (
              <a
                key={targetLocale}
                href={href}
                hrefLang={LOCALE_HTML_LANG[targetLocale]}
                lang={LOCALE_HTML_LANG[targetLocale]}
                aria-current={active ? "page" : undefined}
                aria-label={LOCALE_LABELS[targetLocale].native}
                className={cn("lang-switch__item", active && "lang-switch__item--active")}
              >
                {LOCALE_LABELS[targetLocale].short}
              </a>
            );
          })}
        </div>

        <ButtonLink href={APP_URLS.builder} size="sm" className="site-nav__cta">
          {nav.createResume}
        </ButtonLink>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">{isOpen ? nav.closeMenu : nav.openMenu}</span>
          <svg viewBox="0 0 20 20" aria-hidden focusable="false">
            {isOpen ? (
              <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      <div id="mobile-menu" className="site-nav__menu" hidden={!isOpen}>
        <nav className="container" aria-label={nav.mainLabel}>
          {navItems.map((item) =>
            item.anchor ? (
              <a key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            ),
          )}
          <a href={APP_URLS.logIn}>{nav.logIn}</a>
          <div className="site-nav__mobile-langs" role="group" aria-label={nav.languageLabel}>
            {LOCALES.map((targetLocale) => {
              const href = alternatePaths?.[targetLocale] ?? homePath(targetLocale);
              const active = targetLocale === locale;
              return (
                <a
                  key={targetLocale}
                  href={href}
                  hrefLang={LOCALE_HTML_LANG[targetLocale]}
                  lang={LOCALE_HTML_LANG[targetLocale]}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "site-nav__mobile-lang",
                    active && "site-nav__mobile-lang--active",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {LOCALE_LABELS[targetLocale].native}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
