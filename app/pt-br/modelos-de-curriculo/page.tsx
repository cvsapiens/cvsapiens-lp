import type { Metadata } from "next";
import {
  TemplatesHubPage,
  buildTemplatesHubMetadata,
} from "../../lib/templates/page-helpers";

export const metadata: Metadata = buildTemplatesHubMetadata("pt-BR");

export default function PtBrTemplatesPage() {
  return <TemplatesHubPage locale="pt-BR" />;
}
