import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView } from "../../../components/blog/article-view";
import { SubpageShell } from "../../../components/subpage-shell";
import {
  getBlogArticleAlternatePaths,
  getBlogArticleBySlug,
  getBlogArticleSlugs,
} from "../../../lib/blog";
import { buildBlogArticleMetadata } from "../../../lib/blog/page-helpers";
import type { Locale } from "../../../lib/i18n/config";

const LOCALE: Locale = "pt-BR";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogArticleSlugs(LOCALE).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildBlogArticleMetadata(LOCALE, slug);
}

export default async function PortugueseBlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(LOCALE, slug);

  if (!article) {
    notFound();
  }

  const alternatePaths = getBlogArticleAlternatePaths(article.id);

  return (
    <SubpageShell locale={LOCALE} alternatePaths={alternatePaths}>
      <ArticleView article={article} />
    </SubpageShell>
  );
}
