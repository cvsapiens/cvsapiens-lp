import type { Metadata } from "next";
import { getContent } from "../content";
import {
  buildAllLocalePaths,
  buildAlternates,
  homePath,
  type Locale,
} from "../lib/i18n/config";
import {
  JsonLd,
  faqSchema,
  organizationSchema,
  softwareApplicationSchema,
} from "../lib/seo/json-ld";
import { Faq } from "./faq";
import { FinalCta } from "./final-cta";
import { Hero } from "./hero";
import { HowItWorks } from "./how-it-works";
import { KitSpread } from "./kit-spread";
import { Pricing } from "./pricing";
import { Showcase } from "./showcase";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import { StickyCta } from "./sticky-cta";

const HOME_PATHS = buildAllLocalePaths(homePath);

export function buildHomeMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  return {
    title: content.meta.title,
    description: content.meta.description,
    alternates: buildAlternates(HOME_PATHS, locale),
  };
}

export function HomePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          softwareApplicationSchema(locale, content.meta.description),
          faqSchema(content.faq.items),
        ]}
      />
      <a className="skip-link" href="#main">
        {content.nav.skip}
      </a>
      <div id="top" />
      <SiteNav locale={locale} isHome alternatePaths={HOME_PATHS} />
      <main id="main">
        <Hero locale={locale} />
        <HowItWorks locale={locale} />
        <Showcase locale={locale} />
        <KitSpread locale={locale} />
        <Pricing locale={locale} />
        <Faq locale={locale} />
        <FinalCta locale={locale} />
      </main>
      <SiteFooter locale={locale} alternatePaths={HOME_PATHS} />
      <StickyCta locale={locale} />
    </>
  );
}
