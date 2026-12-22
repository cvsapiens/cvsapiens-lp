import type { Metadata } from "next";
import {
  ExamplesHubPage,
  buildExamplesHubMetadata,
} from "../../lib/examples/page-helpers";

export const metadata: Metadata = buildExamplesHubMetadata("en");

export default function EnResumeExamplesPage() {
  return <ExamplesHubPage locale="en" />;
}
