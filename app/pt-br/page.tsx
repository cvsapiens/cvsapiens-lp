import type { Metadata } from "next";
import { HomePage, buildHomeMetadata } from "../components/home-page";

export const metadata: Metadata = buildHomeMetadata("pt-BR");

export default function PortugueseHomePage() {
  return <HomePage locale="pt-BR" />;
}
