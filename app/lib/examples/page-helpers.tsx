import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EXAMPLES_COPY } from "../../components/examples/copy";
import { ExampleDetailView } from "../../components/examples/example-detail-view";
import { ExamplesHub } from "../../components/examples/examples-hub";
import { SubpageShell } from "../../components/subpage-shell";
import {
  LOCALE_OG,
  absoluteUrl,
  buildAlternates,
  examplesPath,
  homePath,
  type Locale,
} from "../i18n/config";
import { JsonLd, breadcrumbSchema, faqSchema } from "../seo/json-ld";
import { getTemplateById, RESUME_TEMPLATES } from "../templates";
import {
  PROFESSION_CATALOG,
  getExampleAlternatePaths,
  getExampleBySlug,
  getExampleGuidance,
  getExampleResumeSeed,
  getRelatedExamples,
} from "./index";

const HUB_META: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "20 Resume Examples by Profession (ATS-Ready & Free) | CV Sapiens",
    description:
      "Explore 20 complete, realistic resume examples across tech, finance, sales, healthcare, education, and operations—with ATS keywords, tailoring tips, and free templates.",
  },
  "pt-BR": {
    title: "20 Exemplos de Currículo por Profissão (Prontos para ATS) | CV Sapiens",
    description:
      "Veja 20 exemplos completos de currículo em tecnologia, finanças, vendas, saúde, educação e operações — com palavras-chave ATS, dicas de adaptação e modelos grátis.",
  },
  es: {
    title: "20 Ejemplos de Currículum por Profesión (Listos para ATS) | CV Sapiens",
    description:
      "Consulta 20 ejemplos completos de currículum en tecnología, finanzas, ventas, salud, educación y operaciones, con palabras clave ATS, consejos y plantillas gratis.",
  },
};

export function buildExamplesHubMetadata(locale: Locale): Metadata {
  const { title, description } = HUB_META[locale];
  const alternatePaths = getExampleAlternatePaths();
  return {
    title,
    description,
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      title,
      description,
      url: absoluteUrl(examplesPath(locale)),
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

export function buildExampleDetailMetadata(
  locale: Locale,
  slug: string,
): Metadata {
  const meta = getExampleBySlug(locale, slug);
  if (!meta) {
    return {};
  }
  const role = meta.labels[locale];
  const template = getTemplateById(meta.templateId) ?? RESUME_TEMPLATES[0];
  const highlights = meta.highlights[locale].join(", ");

  const titles: Record<Locale, string> = {
    en: `${role} Resume Example & Writing Guide | CV Sapiens`,
    "pt-BR": `Exemplo de Currículo para ${role} e Guia de Adaptação | CV Sapiens`,
    es: `Ejemplo de Currículum de ${role} y Guía de Redacción | CV Sapiens`,
  };
  const descriptions: Record<Locale, string> = {
    en: `Complete ${role.toLowerCase()} resume example highlighting ${highlights}. Review realistic achievements, ATS keywords, and the ${template.name} template free in CV Sapiens.`,
    "pt-BR": `Exemplo completo de currículo para ${role} com destaque em ${highlights}. Veja conquistas mensuráveis, palavras-chave ATS e o modelo ${template.name} grátis no CV Sapiens.`,
    es: `Ejemplo completo de currículum de ${role} destacando ${highlights}. Revisa logros medibles, palabras clave ATS y la plantilla ${template.name} gratis en CV Sapiens.`,
  };

  const title = titles[locale];
  const description = descriptions[locale];
  const alternatePaths = getExampleAlternatePaths(meta.id);

  return {
    title,
    description,
    alternates: buildAlternates(alternatePaths, locale),
    openGraph: {
      title,
      description,
      url: absoluteUrl(examplesPath(locale, meta.slugs[locale])),
      locale: LOCALE_OG[locale],
      type: "article",
      siteName: "CV Sapiens",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getExampleStaticParams(
  locale: Locale,
): Array<{ slug: string }> {
  return PROFESSION_CATALOG.map((item) => ({ slug: item.slugs[locale] }));
}

export function ExamplesHubPage({ locale }: { locale: Locale }) {
  const copy = EXAMPLES_COPY[locale];
  const alternatePaths = getExampleAlternatePaths();

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.hubTitle,
    numberOfItems: PROFESSION_CATALOG.length,
    itemListElement: PROFESSION_CATALOG.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: copy.detailTitle(item.labels[locale]),
      url: absoluteUrl(examplesPath(locale, item.slugs[locale])),
    })),
  };

  return (
    <SubpageShell locale={locale} alternatePaths={alternatePaths}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: copy.homeLabel, path: homePath(locale) },
            { name: copy.hubLabel, path: examplesPath(locale) },
          ]),
          faqSchema(copy.hubFaqs),
          itemListSchema,
        ]}
      />
      <ExamplesHub locale={locale} />
    </SubpageShell>
  );
}

export function ExampleDetailPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: string;
}) {
  const meta = getExampleBySlug(locale, slug);
  if (!meta) {
    notFound();
  }

  const seed = getExampleResumeSeed(meta.id, locale);
  const guidance = getExampleGuidance(meta.id);
  const recommendedTemplate =
    getTemplateById(meta.templateId) ?? RESUME_TEMPLATES[0];
  const relatedExamples = getRelatedExamples(meta, 4);
  const copy = EXAMPLES_COPY[locale];
  const alternatePaths = getExampleAlternatePaths(meta.id);
  const faqs = copy.detailFaqs(meta, recommendedTemplate.name);

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: copy.detailTitle(meta.labels[locale]),
    description: copy.detailLead(meta.labels[locale], recommendedTemplate.name),
    inLanguage: locale,
    url: absoluteUrl(examplesPath(locale, meta.slugs[locale])),
  };

  return (
    <SubpageShell locale={locale} alternatePaths={alternatePaths}>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: copy.homeLabel, path: homePath(locale) },
            { name: copy.hubLabel, path: examplesPath(locale) },
            {
              name: meta.labels[locale],
              path: examplesPath(locale, meta.slugs[locale]),
            },
          ]),
          faqSchema(faqs),
          webPageSchema,
        ]}
      />
      <ExampleDetailView
        locale={locale}
        meta={meta}
        seed={seed}
        guidance={guidance}
        recommendedTemplate={recommendedTemplate}
        relatedExamples={relatedExamples}
      />
    </SubpageShell>
  );
}
