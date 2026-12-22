import type { Metadata } from "next";
import {
  ExampleDetailPage,
  buildExampleDetailMetadata,
  getExampleStaticParams,
} from "../../../lib/examples/page-helpers";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getExampleStaticParams("en");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildExampleDetailMetadata("en", slug);
}

export default async function EnResumeExampleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ExampleDetailPage locale="en" slug={slug} />;
}
