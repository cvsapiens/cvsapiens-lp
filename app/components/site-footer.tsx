import Image from "next/image";
import Link from "next/link";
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
import { cn } from "./ui";

export type SiteFooterProps = {
  locale?: Locale;
  alternatePaths?: Partial<Record<Locale, string>>;
};

const TOP_EXAMPLE_SLUGS: Record<Locale, { projectManager: string; dataAnalyst: string }> = {
  en: {
    projectManager: "project-manager",
    dataAnalyst: "data-analyst",
  },
  "pt-BR": {
    projectManager: "gerente-de-projetos",
    dataAnalyst: "analista-de-dados",
  },
  es: {
    projectManager: "gestor-de-proyectos",
    dataAnalyst: "analista-de-datos",
  },
};

export function SiteFooter({ locale = "en", alternatePaths }: SiteFooterProps) {
  const { footer } = getContent(locale);
  const home = homePath(locale);
  const topExamples = TOP_EXAMPLE_SLUGS[locale];

  return (
    <footer className="site-footer">
      <div className="container">
        <Image
          src="/illustration-icons-lp-svg/SapiensLP-Banner.png"
          alt={footer.cast}
          width={1244}
          height={174}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="site-footer__cast"
        />
      </div>
      <div className="site-footer__band">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link href={home} aria-label="CV Sapiens">
                <Image
                  src="/illustration-icons-lp-svg/logo-horizontal-white.svg"
                  alt="CV Sapiens"
                  width={656}
                  height={92}
                  className="site-footer__logo"
                />
              </Link>
              <p className="site-footer__tagline">{footer.tagline}</p>
            </div>

            <nav aria-label={footer.navLabel} className="site-footer__columns">
              <div className="site-footer__col">
                <h2 className="site-footer__heading">{footer.columns.product.title}</h2>
                <ul className="site-footer__list">
                  <li>
                    <Link href={`${home}#how-it-works`}>{footer.columns.product.howItWorks}</Link>
                  </li>
                  <li>
                    <Link href={`${home}#pricing`}>{footer.columns.product.pricing}</Link>
                  </li>
                  <li>
                    <Link href={`${home}#faq`}>{footer.columns.product.faq}</Link>
                  </li>
                  <li>
                    <a href={APP_URLS.builder}>{footer.columns.product.builder}</a>
                  </li>
                  <li>
                    <a href={APP_URLS.logIn}>{footer.columns.product.logIn}</a>
                  </li>
                </ul>
              </div>

              <div className="site-footer__col">
                <h2 className="site-footer__heading">
                  {footer.columns.templatesAndExamples.title}
                </h2>
                <ul className="site-footer__list">
                  <li>
                    <Link href={templatesPath(locale)}>
                      {footer.columns.templatesAndExamples.allTemplates}
                    </Link>
                  </li>
                  <li>
                    <Link href={templatesPath(locale, "classic")}>
                      {footer.columns.templatesAndExamples.templateClassic}
                    </Link>
                  </li>
                  <li>
                    <Link href={templatesPath(locale, "modern")}>
                      {footer.columns.templatesAndExamples.templateModern}
                    </Link>
                  </li>
                  <li>
                    <Link href={templatesPath(locale, "slant")}>
                      {footer.columns.templatesAndExamples.templateSlant}
                    </Link>
                  </li>
                  <li>
                    <Link href={examplesPath(locale)}>
                      {footer.columns.templatesAndExamples.allExamples}
                    </Link>
                  </li>
                  <li>
                    <Link href={examplesPath(locale, topExamples.projectManager)}>
                      {footer.columns.templatesAndExamples.exampleProjectManager}
                    </Link>
                  </li>
                  <li>
                    <Link href={examplesPath(locale, topExamples.dataAnalyst)}>
                      {footer.columns.templatesAndExamples.exampleDataAnalyst}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="site-footer__col">
                <h2 className="site-footer__heading">{footer.columns.toolsAndBlog.title}</h2>
                <ul className="site-footer__list">
                  <li>
                    <Link href={jobMatchPath(locale)}>
                      {footer.columns.toolsAndBlog.jobMatch}
                    </Link>
                  </li>
                  <li>
                    <Link href={blogPath(locale)}>{footer.columns.toolsAndBlog.blog}</Link>
                  </li>
                </ul>
              </div>

              <div className="site-footer__col">
                <h2 className="site-footer__heading">{footer.columns.languages.title}</h2>
                <ul className="site-footer__list">
                  {LOCALES.map((targetLocale) => {
                    const href = alternatePaths?.[targetLocale] ?? homePath(targetLocale);
                    const active = targetLocale === locale;
                    return (
                      <li key={targetLocale}>
                        <a
                          href={href}
                          hrefLang={LOCALE_HTML_LANG[targetLocale]}
                          lang={LOCALE_HTML_LANG[targetLocale]}
                          aria-current={active ? "page" : undefined}
                          className={cn(active && "site-footer__lang--active")}
                        >
                          {LOCALE_LABELS[targetLocale].native}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>
          </div>

          <div className="site-footer__bottom">
            <div className="site-footer__legal">
              {footer.legal.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <span className="site-footer__copyright">{footer.copyright}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
