import type { Metadata } from "next";
import {
  TemplateDetailPage,
  buildTemplateDetailMetadata,
  getTemplateStaticParams,
} from "../../../lib/templates/page-helpers";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getTemplateStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildTemplateDetailMetadata("pt-BR", slug);
}

export default async function PtBrTemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TemplateDetailPage locale="pt-BR" slug={slug} />;
}
