import type { Metadata } from "next";
import {
  JobMatchPageView,
  buildJobMatchMetadata,
} from "../../components/job-match/job-match-page-view";

export const metadata: Metadata = buildJobMatchMetadata("es");

export default function VerificadorAtsEsPage() {
  return <JobMatchPageView locale="es" />;
}
