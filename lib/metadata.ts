import type { Metadata } from "next";
import { SITE } from "./data/site";

export function buildMetadata({
  title,
  description,
  path = "",
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE.url}${path}`;
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  return {
    title: fullTitle,
    description,
    keywords: [
      ...keywords,
      "balcony safety nets",
      "hyderabad safety nets",
      "hyderabad invisible grills",
      "pigeon control netting",
    ],
    authors: [{ name: SITE.name }],
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${SITE.url}/images/mns-og-image.png`,
          width: 1200,
          height: 630,
          alt: `${SITE.name} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [`${SITE.url}/images/mns-og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}
