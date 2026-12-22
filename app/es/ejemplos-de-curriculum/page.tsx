import type { Metadata } from "next";
import {
  ExamplesHubPage,
  buildExamplesHubMetadata,
} from "../../lib/examples/page-helpers";

export const metadata: Metadata = buildExamplesHubMetadata("es");

export default function EsResumeExamplesPage() {
  return <ExamplesHubPage locale="es" />;
}
