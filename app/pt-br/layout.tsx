import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  ROOT_VIEWPORT,
  RootDocument,
  buildRootMetadata,
} from "../components/root-document";

export const metadata: Metadata = buildRootMetadata("pt-BR");
export const viewport: Viewport = ROOT_VIEWPORT;

export default function PortugueseRootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <RootDocument locale="pt-BR">{children}</RootDocument>;
}
