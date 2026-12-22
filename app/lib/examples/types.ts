import type { Locale } from "../i18n/config";

export type ProfessionCategoryId =
  | "techDesign"
  | "businessFinance"
  | "salesMarketing"
  | "healthEducation"
  | "operationsService";

export const PROFESSION_CATEGORIES: readonly ProfessionCategoryId[] = [
  "techDesign",
  "businessFinance",
  "salesMarketing",
  "healthEducation",
  "operationsService",
] as const;

export const PROFESSION_TEMPLATE_IDS = [
  "softwareEngineer",
  "productManager",
  "dataAnalyst",
  "uxDesigner",
  "graphicDesigner",
  "projectManager",
  "accountant",
  "financialAnalyst",
  "humanResources",
  "digitalMarketing",
  "salesRepresentative",
  "customerSuccess",
  "customerService",
  "nurse",
  "medicalAssistant",
  "teacher",
  "administrativeAssistant",
  "operationsManager",
  "logisticsCoordinator",
  "hospitalityManager",
] as const;

export type ProfessionTemplateId = (typeof PROFESSION_TEMPLATE_IDS)[number];

export type ProfessionSkillLevel =
  | "None"
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Expert";

export type ProfessionProficiency =
  | "Basic"
  | "Conversational"
  | "Fluent"
  | "Native";

export interface ProfessionTemplateMeta {
  id: ProfessionTemplateId;
  category: ProfessionCategoryId;
  templateId: string;
  colorSchemeId: string;
  slugs: Record<Locale, string>;
  labels: Record<Locale, string>;
  highlights: Record<Locale, readonly [string, string, string]>;
  keywords: Record<Locale, readonly string[]>;
}

export interface ProfessionPersonalDetails {
  firstName: string;
  lastName: string;
  jobTitle: string;
}

export interface ProfessionContactInformation {
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface ProfessionEmploymentSeed {
  position: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  bullets: readonly string[];
}

export interface ProfessionEducationSeed {
  degree: string;
  field: string;
  institution: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
}

export interface ProfessionResumeSeed {
  personalDetails: ProfessionPersonalDetails;
  contactInformation: ProfessionContactInformation;
  summary: string;
  employmentHistory: readonly ProfessionEmploymentSeed[];
  education: readonly ProfessionEducationSeed[];
  skills: ReadonlyArray<{ name: string; level: ProfessionSkillLevel }>;
  languages?: ReadonlyArray<{
    language: string;
    proficiency: ProfessionProficiency;
  }>;
}

export type ProfessionResumeDataset = Record<
  ProfessionTemplateId,
  ProfessionResumeSeed
>;

export interface ProfessionGuidance {
  recruiterScan: Record<Locale, string>;
  tailoringTips: Record<Locale, readonly [string, string, string]>;
  whatToVerify: Record<Locale, string>;
}
