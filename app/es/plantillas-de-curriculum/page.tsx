import type { Metadata } from "next";
import {
  TemplatesHubPage,
  buildTemplatesHubMetadata,
} from "../../lib/templates/page-helpers";

export const metadata: Metadata = buildTemplatesHubMetadata("es");

export default function EsTemplatesPage() {
  return <TemplatesHubPage locale="es" />;
}
