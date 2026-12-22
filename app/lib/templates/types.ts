import type { Locale } from "../i18n/config";

export const MAX_TRACKING_EM = 0.06;

export type LayoutType = "single-column" | "left-sidebar" | "right-sidebar";
export type SkillLevelStyle = "bars" | "dots" | "circles" | "progress" | "stars";
export type TemplateStyleGroup = "classic" | "clean" | "sidebar" | "editorial" | "bold";

export type HeaderPlacement =
  | "page"
  | "band"
  | "split"
  | "sidebar"
  | "block"
  | "ribbon";

export interface ResumeHeaderStyle {
  placement: HeaderPlacement;
  align: "left" | "center";
  nameScale: number;
  nameWeight: number;
  nameUppercase?: boolean;
  nameTracking?: number;
  nameColor: "accent" | "text";
  stacked?: boolean;
  titleColor: "accent" | "muted" | "text";
  titleUppercase?: boolean;
  titleScale?: number;
  titleItalic?: boolean;
  titleBeside?: boolean;
  rule: "none" | "hairline" | "double" | "heavy";
  monogram?: "square" | "circle";
  bandEdge?: "straight" | "diagonal" | "wave";
  boxed?: boolean;
}

export type SectionHeadingVariant =
  | "underline"
  | "line"
  | "bar"
  | "centered"
  | "column"
  | "plain"
  | "numbered"
  | "card"
  | "dash"
  | "slash"
  | "pill"
  | "ribbon";

export interface ResumeHeadingStyle {
  variant: SectionHeadingVariant;
  uppercase: boolean;
  scale: number;
  weight: number;
  tracking: number;
  color: "accent" | "text";
  ruleWidth?: number;
}

export interface ResumeEntryStyle {
  dates: "right" | "column";
  organization: "below" | "inline";
  organizationItalic?: boolean;
  marker?: "rail" | "stem" | "flag";
}

export interface ResumeSidebarStyle {
  width: number;
  fill: "tint" | "solid" | "none";
  holdsContact: boolean;
  holdsSummary?: boolean;
  divider?: "hairline" | "spine";
  headBlock?: boolean;
  matchHeadings?: boolean;
}

export interface ResumeDisplayType {
  family: string;
  name?: boolean;
  title?: boolean;
  headings?: boolean;
  summary?: boolean;
}

export interface ResumeTemplateStyle {
  margin: number;
  sectionGap: number;
  header: ResumeHeaderStyle;
  heading: ResumeHeadingStyle;
  entry: ResumeEntryStyle;
  skills: "chips" | "grid" | "inline" | "underline";
  skillLevel: SkillLevelStyle;
  summary?: "section" | "quote" | "band";
  display?: ResumeDisplayType;
  decor?: "wedge" | "waves" | "edge";
  sidebar?: ResumeSidebarStyle;
}

export type ParseabilityCheckId =
  | "roundTrip"
  | "glyphs"
  | "datesOnOneLine"
  | "visibleUrls"
  | "fileSize"
  | "repeatedText";

export interface TemplateParseabilityProfile {
  checks: Record<ParseabilityCheckId, boolean>;
  cautionNote?: Record<Locale, string>;
}

export interface TemplateShowcaseAsset {
  pngSrc: string;
  pngAlt: Record<Locale, string>;
  width: number;
  height: number;
  pdfSrc?: string;
}

export interface ColorSchemeSpec {
  id: string;
  name: string;
  primary: string;
  secondary: string;
  background: string;
  textColor: string;
  detailColor?: string;
  mutedTextColor?: string;
  isDark?: boolean;
}

export interface ResumeTemplateSpec {
  id: string;
  name: string;
  layout: LayoutType;
  styleGroup: TemplateStyleGroup;
  defaultColorSchemeId: string;
  fonts: readonly string[];
  style: ResumeTemplateStyle;
  shortDescription: Record<Locale, string>;
  longDescription: Record<Locale, string>;
  bestForSummary: Record<Locale, string>;
  recommendedProfessions: readonly string[];
  parseability: TemplateParseabilityProfile;
  showcase?: TemplateShowcaseAsset;
}
