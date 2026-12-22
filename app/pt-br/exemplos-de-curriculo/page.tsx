import type { Metadata } from "next";
import {
  ExamplesHubPage,
  buildExamplesHubMetadata,
} from "../../lib/examples/page-helpers";

export const metadata: Metadata = buildExamplesHubMetadata("pt-BR");

export default function PtBrResumeExamplesPage() {
  return <ExamplesHubPage locale="pt-BR" />;
}
