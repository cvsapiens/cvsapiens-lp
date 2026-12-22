import type { Metadata } from "next";
import {
  JobMatchPageView,
  buildJobMatchMetadata,
} from "../../components/job-match/job-match-page-view";

export const metadata: Metadata = buildJobMatchMetadata("pt-BR");

export default function VerificadorAtsPtBrPage() {
  return <JobMatchPageView locale="pt-BR" />;
}
