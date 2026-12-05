import { SITE } from "./data/site";
import { LOCATIONS } from "./constants";

const SCHEMA_CONTEXT = "https://schema.org";

export function generateLocalBusinessSchema() {
  const serviceCities = [
    { "@type": "City", name: SITE.city },
    { "@type": "City", name: "Secunderabad" },
  ];

  const zoneNodes = LOCATIONS.map((hub) => ({
    "@type": "AdministrativeArea",
    name: `${hub.area}, ${SITE.city}`,
  }));

  const address: Record<string, string> = {
    "@type": "PostalAddress",
    streetAddress: SITE.streetAddress,
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: "IN",
  };

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#localbusiness`,
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    logo: `${SITE.url}/images/logo/msn-logo-PLACEHOLDER.svg`,
    image: `${SITE.url}/images/msn-og-image.png`,
    currenciesAccepted: "INR",
    paymentAccepted: "UPI, Bank Transfer, Cash",
    address,
    ...(SITE.hours ? { openingHours: SITE.hours } : {}),
    ...(SITE.gbpUrl ? { sameAs: [SITE.gbpUrl], hasMap: SITE.gbpUrl } : {}),
    areaServed: [...serviceCities, ...zoneNodes],
  };
}

export function generateServiceSchema(
  serviceTitle: string,
  canonicalPath: string,
  summaryText: string
) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Service",
    serviceType: serviceTitle,
    name: serviceTitle,
    url: canonicalPath,
    description: summaryText,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${SITE.url}/#localbusiness`,
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phoneDisplay,
    },
    areaServed: [
      { "@type": "City", name: SITE.city },
      { "@type": "City", name: "Secunderabad" },
    ],
  };
}

export function generateFAQSchema(entries: Array<{ question: string; answer: string }>) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(trail: Array<{ name: string; url: string }>) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((node, stepIndex) => ({
      "@type": "ListItem",
      position: stepIndex + 1,
      name: node.name,
      item: node.url,
    })),
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "WebSite",
    url: SITE.url,
    name: SITE.name,
  };
}

interface BlogArticleInput {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
}

export function generateBlogSchema(article: BlogArticleInput) {
  const orgRef = {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
  };

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: orgRef,
    publisher: orgRef,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": article.url,
    },
  };
}
