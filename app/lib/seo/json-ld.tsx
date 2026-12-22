import { SITE_URL, absoluteUrl, type Locale } from "../i18n/config";

type JsonLdData = Record<string, unknown> | Array<Record<string, unknown>>;

export function JsonLd({ data }: { data: JsonLdData }) {
  const serialized = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialized }}
    />
  );
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CV Sapiens",
    url: SITE_URL,
    logo: absoluteUrl("/brand/icon-512.png"),
  };
}

export function softwareApplicationSchema(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "CV Sapiens",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: locale,
    url: SITE_URL,
    description,
    offers: [
      {
        "@type": "Offer",
        name: "Free",
        price: "0",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "5-Day Pass",
        price: "9.90",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "Monthly",
        price: "24.90",
        priceCurrency: "USD",
      },
      {
        "@type": "Offer",
        name: "3 Months",
        price: "59.90",
        priceCurrency: "USD",
      },
    ],
  };
}

export function faqSchema(
  items: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(params: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  datePublished: string;
  dateModified: string;
  keywords?: readonly string[];
  section?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    inLanguage: params.locale,
    mainEntityOfPage: absoluteUrl(params.path),
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: {
      "@type": "Organization",
      name: "CV Sapiens",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "CV Sapiens",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/icon-512.png"),
      },
    },
    image: absoluteUrl(params.image ?? "/opengraph-image"),
    ...(params.keywords?.length ? { keywords: params.keywords.join(", ") } : {}),
    ...(params.section ? { articleSection: params.section } : {}),
  };
}

export function webApplicationToolSchema(params: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    description: params.description,
    url: absoluteUrl(params.path),
    inLanguage: params.locale,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}
