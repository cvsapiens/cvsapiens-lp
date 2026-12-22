import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  ROOT_VIEWPORT,
  RootDocument,
  buildRootMetadata,
} from "../components/root-document";

export const metadata: Metadata = buildRootMetadata("es");
export const viewport: Viewport = ROOT_VIEWPORT;

export default function SpanishRootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <RootDocument locale="es">{children}</RootDocument>;
}
