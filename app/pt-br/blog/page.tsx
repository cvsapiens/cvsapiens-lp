import type { Metadata } from "next";
import { BlogHub } from "../../components/blog/blog-hub";
import { SubpageShell } from "../../components/subpage-shell";
import {
  BLOG_UI_COPY,
  getBlogArticlePreviews,
  getBlogHubAlternatePaths,
} from "../../lib/blog";
import { buildBlogHubMetadata } from "../../lib/blog/page-helpers";
import { blogPath, homePath, type Locale } from "../../lib/i18n/config";
import { JsonLd, breadcrumbSchema } from "../../lib/seo/json-ld";

const LOCALE: Locale = "pt-BR";

export const metadata: Metadata = buildBlogHubMetadata(LOCALE);

export default function PortugueseBlogHubPage() {
  const articles = getBlogArticlePreviews(LOCALE);
  const copy = BLOG_UI_COPY[LOCALE];
  const alternatePaths = getBlogHubAlternatePaths();

  return (
    <SubpageShell locale={LOCALE} alternatePaths={alternatePaths}>
      <JsonLd
        data={breadcrumbSchema([
          { name: copy.homeBreadcrumb, path: homePath(LOCALE) },
          { name: copy.blogBreadcrumb, path: blogPath(LOCALE) },
        ])}
      />
      <BlogHub locale={LOCALE} articles={articles} />
    </SubpageShell>
  );
}
