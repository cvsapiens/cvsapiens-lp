import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SubpageShell } from "../../components/subpage-shell";
import { TEMPLATES_COPY } from "../../components/templates/copy";
import { TemplateDetailView } from "../../components/templates/template-detail-view";
import { TemplatesHub } from "../../components/templates/templates-hub";
import { getExampleById, type ProfessionTemplateMeta } from "../examples";
import {
  LOCALE_OG,
  absoluteUrl,
  buildAlternates,
  homePath,
  templatesPath,
  type Locale,
} from "../i18n/config";
import { JsonLd, breadcrumbSchema, faqSchema } from "../seo/json-ld";
import {
  RESUME_TEMPLATES,
  getRelatedTemplates,
  getTemplateAlternatePaths,
  getTemplateById,
} from "./data";

const HUB_META: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "22 ATS-Tested Resume Templates (Free PDF) | CV Sapiens",
    description:
      "Browse 22 distinct resume templates tested in CI for ATS parseability—classic, editorial, bold, and sidebar layouts. Free to start, customise, and download as PDF.",
  },
  "pt-BR": {
    title: "22 Modelos de Currículo Testados para ATS (PDF Grátis) | CV Sapiens",
    description:
      "Escolha entre 22 modelos de currículo testados em CI para leitura por ATS — coluna única, editorial, marcante e coluna lateral. Comece e baixe em PDF grátis.",
  },
  es: {
    title: "22 Plantillas de Currículum Probadas para ATS (PDF Gratis) | CV Sapiens",
    description:
      "Explora 22 plantillas de currículum probadas en CI para lectura por ATS — una columna, editorial, con carácter y columna lateral. Empieza y descarga tu PDF gratis.",
  },
};

export function buildTemplatesHubMetadata(locale: Locale): Metadata {
  const { title, description } = HUB_META[locale];
  const alternatePaths = getTemplateAlternatePaths();
  return {
    title,
    description,
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      title,
      description,
      url: absoluteUrl(templatesPath(locale)),
      locale: LOCALE_OG[locale],
      type: "website",
      siteName: "CV Sapiens",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function buildTemplateDetailMetadata(
  locale: Locale,
  slug: string,
): Metadata {
  const template = getTemplateById(slug);
  if (!template) {
    return {};
  }

  const titles: Record<Locale, string> = {
    en: `${template.name} Resume Template (ATS-Tested, Free PDF) | CV Sapiens`,
    "pt-BR": `Modelo de Currículo ${template.name} (Testado para ATS, PDF Grátis) | CV Sapiens`,
    es: `Plantilla de Currículum ${template.name} (Probada para ATS, PDF Gratis) | CV Sapiens`,
  };
  const descriptions: Record<Locale, string> = {
    en: `${template.shortDescription.en} Tested in CI across 6 ATS parseability checks. Pair with ${template.fonts[0]} and download free as PDF in CV Sapiens.`,
    "pt-BR": `${template.shortDescription["pt-BR"]} Testado em CI em 6 verificações de leitura por ATS. Combine com ${template.fonts[0]} e baixe grátis em PDF no CV Sapiens.`,
    es: `${template.shortDescription.es} Probada en CI en 6 comprobaciones de lectura por ATS. Combínala con ${template.fonts[0]} y descarga tu PDF gratis en CV Sapiens.`,
  };

  const title = titles[locale];
  const description = descriptions[locale];
  const alternatePaths = getTemplateAlternatePaths(template.id);
  const ogImages = template.showcase
    ? [
        {
          url: absoluteUrl(template.showcase.pngSrc),
          width: template.showcase.width,
          height: template.showcase.height,
          alt: template.showcase.pngAlt[locale],
        },
      ]
    : undefined;

  return {
    title,
    description,
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      title,
      description,
      url: absoluteUrl(templatesPath(locale, template.id)),
      locale: LOCALE_OG[locale],
      type: "website",
      siteName: "CV Sapiens",
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(template.showcase
        ? { images: [absoluteUrl(template.showcase.pngSrc)] }
        : {}),
    },
  };
}

export function getTemplateStaticParams(): Array<{ slug: string }> {
  return RESUME_TEMPLATES.map((template) => ({ slug: template.id }));
}

export function TemplatesHubPage({ locale }: { locale: Locale }) {
  const copy = TEMPLATES_COPY[locale];
  const alternatePaths = getTemplateAlternatePaths();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.hubTitle,
    numberOfItems: RESUME_TEMPLATES.length,
    itemListElement: RESUME_TEMPLATES.map((tpl, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: copy.detailTitle(tpl.name),
      url: absoluteUrl(templatesPath(locale, tpl.id)),
    })),
  };

  return (
    <SubpageShell locale={locale} alternatePaths={alternatePaths}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: copy.homeLabel, path: homePath(locale) },
            { name: copy.hubLabel, path: templatesPath(locale) },
          ]),
          faqSchema(copy.hubFaqs),
          itemListSchema,
        ]}
      />
      <TemplatesHub locale={locale} />
    </SubpageShell>
  );
}

export function TemplateDetailPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const template = getTemplateById(slug);
  if (!template) {
    notFound();
  }

  const copy = TEMPLATES_COPY[locale];
  const alternatePaths = getTemplateAlternatePaths(template.id);
  const relatedTemplates = getRelatedTemplates(template, 4);
  const recommendedProfessions = template.recommendedProfessions
    .map((id) => getExampleById(id))
    .filter((item): item is ProfessionTemplateMeta => Boolean(item));
  const faqs = copy.detailFaqs(template);

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: copy.detailTitle(template.name),
    description: template.longDescription[locale],
    inLanguage: locale,
    url: absoluteUrl(templatesPath(locale, template.id)),
  };

  return (
    <SubpageShell locale={locale} alternatePaths={alternatePaths}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: copy.homeLabel, path: homePath(locale) },
            { name: copy.hubLabel, path: templatesPath(locale) },
            { name: template.name, path: templatesPath(locale, template.id) },
          ]),
          faqSchema(faqs),
          webPageSchema,
        ]}
      />
      <TemplateDetailView
        locale={locale}
        template={template}
        recommendedProfessions={recommendedProfessions}
        relatedTemplates={relatedTemplates}
      />
    </SubpageShell>
  );
}
