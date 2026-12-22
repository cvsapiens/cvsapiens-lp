import type { ReactNode } from "react";
import type { Locale } from "../lib/i18n/config";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

const SKIP_LABELS: Record<Locale, string> = {
  en: "Skip to content",
  "pt-BR": "Ir para o conteúdo",
  es: "Ir al contenido",
};

export type SubpageShellProps = {
  locale: Locale;
  alternatePaths?: Partial<Record<Locale, string>>;
  children: ReactNode;
};

export function SubpageShell({
  locale,
  alternatePaths,
  children,
}: SubpageShellProps) {
  return (
    <>
      <a className="skip-link" href="#main">
        {SKIP_LABELS[locale]}
      </a>
      <div id="top" />
      <SiteNav locale={locale} isHome={false} alternatePaths={alternatePaths} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} alternatePaths={alternatePaths} />
    </>
  );
}
