import type { Metadata } from "next";
import {
  TemplatesHubPage,
  buildTemplatesHubMetadata,
} from "../../lib/templates/page-helpers";

export const metadata: Metadata = buildTemplatesHubMetadata("en");

export default function EnTemplatesPage() {
  return <TemplatesHubPage locale="en" />;
}
