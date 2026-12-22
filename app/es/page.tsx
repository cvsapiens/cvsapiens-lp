import type { Metadata } from "next";
import { HomePage, buildHomeMetadata } from "../components/home-page";

export const metadata: Metadata = buildHomeMetadata("es");

export default function SpanishHomePage() {
  return <HomePage locale="es" />;
}
