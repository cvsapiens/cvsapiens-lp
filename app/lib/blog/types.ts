import type { Locale } from "../i18n/config";

export type BlogCategoryId =
  | "ats-parsing"
  | "tailoring"
  | "international"
  | "profession-guides";

export type BlogArticleId =
  | "ats-pdf-parseability-canva"
  | "tailor-resume-to-job-description"
  | "latam-brazil-resume-english-international"
  | "software-engineer-resume-guide"
  | "customer-service-customer-success-resume-guide"
  | "registered-nurse-resume-guide";

export type RelatedTemplateId =
  | "classic"
  | "modern"
  | "compact"
  | "slant"
  | "banner"
  | "sidebar"
  | "timeline"
  | "executive"
  | "solo"
  | "editorial"
  | "index"
  | "split"
  | "duo";

export type RelatedExampleId =
  | "softwareEngineer"
  | "customerService"
  | "customerSuccess"
  | "nurse"
  | "salesRepresentative"
  | "administrativeAssistant"
  | "dataAnalyst"
  | "productManager"
  | "medicalAssistant";

export type ParagraphBlock = {
  type: "paragraph";
  text: string;
};

export type IllustrationBlock = {
  type: "illustration";
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type ListBlock = {
  type: "list";
  ordered?: boolean;
  items: ReadonlyArray<{
    label?: string;
    text: string;
  }>;
};

export type CalloutBlock = {
  type: "callout";
  tone: "info" | "warning" | "proof";
  title: string;
  text: string;
  bullets?: readonly string[];
};

export type BeforeAfterBlock = {
  type: "beforeAfter";
  context: string;
  before: string;
  after: string;
  why: string;
};

export type ComparisonTableBlock = {
  type: "table";
  caption?: string;
  headers: readonly string[];
  rows: ReadonlyArray<readonly string[]>;
};

export type ChecklistBlock = {
  type: "checklist";
  title?: string;
  items: ReadonlyArray<{
    label: string;
    detail: string;
  }>;
};

export type ResumeWalkthroughBlock = {
  type: "walkthrough";
  title: string;
  candidateName: string;
  roleLine: string;
  locationLine: string;
  templateId: RelatedTemplateId;
  summary: string;
  experienceHeading: string;
  experienceRole: string;
  experienceOrg: string;
  experienceDates: string;
  bullets: readonly string[];
  skillsHeading: string;
  skills: readonly string[];
  note: string;
  exampleId: RelatedExampleId;
};

export type ArticleBlock =
  | ParagraphBlock
  | IllustrationBlock
  | ListBlock
  | CalloutBlock
  | BeforeAfterBlock
  | ComparisonTableBlock
  | ChecklistBlock
  | ResumeWalkthroughBlock;

export type ArticleSection = {
  id: string;
  heading: string;
  blocks: readonly ArticleBlock[];
};

export type ArticleFaqItem = {
  question: string;
  answer: string;
};

export type LocalizedArticleContent = {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  readingTimeMinutes: number;
  keywords: readonly string[];
  keyTakeaways: readonly string[];
  sections: readonly ArticleSection[];
  faq: readonly ArticleFaqItem[];
};

export type BlogArticleRecord = {
  id: BlogArticleId;
  category: BlogCategoryId;
  publishedAt: string;
  updatedAt: string;
  relatedTemplateIds: readonly RelatedTemplateId[];
  relatedExampleIds: readonly RelatedExampleId[];
  relatedArticleIds: readonly [BlogArticleId, BlogArticleId];
  primaryExampleId?: RelatedExampleId;
  locales: Record<Locale, LocalizedArticleContent>;
};

export type BlogArticle = LocalizedArticleContent & {
  id: BlogArticleId;
  illustration?: IllustrationBlock;
  locale: Locale;
  category: BlogCategoryId;
  publishedAt: string;
  updatedAt: string;
  relatedTemplateIds: readonly RelatedTemplateId[];
  relatedExampleIds: readonly RelatedExampleId[];
  relatedArticleIds: readonly [BlogArticleId, BlogArticleId];
  primaryExampleId?: RelatedExampleId;
};

export type BlogArticlePreview = Pick<
  BlogArticle,
  | "id"
  | "category"
  | "slug"
  | "title"
  | "excerpt"
  | "updatedAt"
  | "readingTimeMinutes"
  | "keyTakeaways"
  | "relatedExampleIds"
  | "relatedTemplateIds"
  | "illustration"
>;
