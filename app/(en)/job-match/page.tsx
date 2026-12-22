import type { Metadata } from "next";
import {
  JobMatchPageView,
  buildJobMatchMetadata,
} from "../../components/job-match/job-match-page-view";

export const metadata: Metadata = buildJobMatchMetadata("en");

export default function JobMatchPage() {
  return <JobMatchPageView locale="en" />;
}
