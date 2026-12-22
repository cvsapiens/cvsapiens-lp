import type { Metadata } from "next";
import {
  ExampleDetailPage,
  buildExampleDetailMetadata,
  getExampleStaticParams,
} from "../../../lib/examples/page-helpers";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getExampleStaticParams("es");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildExampleDetailMetadata("es", slug);
}

export default async function EsResumeExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ExampleDetailPage locale="es" slug={slug} />;
}
