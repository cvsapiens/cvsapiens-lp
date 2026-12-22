import type { Metadata } from "next";
import { HomePage, buildHomeMetadata } from "../components/home-page";

export const metadata: Metadata = buildHomeMetadata("en");

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
