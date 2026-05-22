import type { Metadata } from "next";

import { site } from "@/content/site";

const productionUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.oleandermasaka.com";

export const siteUrl = productionUrl.replace(/\/$/, "");

export const defaultKeywords = [
  "Oleander Nursery and Primary School",
  "Oleander School",
  "ONPS",
  "nursery school Kigali",
  "primary school Kigali",
  "school in Masaka Kigali",
  "nursery and primary school Masaka",
  "school in Kicukiro",
  "primary education Kigali",
  "nursery education Kigali",
  "Nturi Wenyine",
  "student support program Kigali",
];

type PageSeoInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
};

export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export function pageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
}: PageSeoInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_RW",
      type: "website",
      images: [
        {
          url: absoluteUrl(site.logo.src),
          width: 358,
          height: 225,
          alt: site.logo.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(site.logo.src)],
    },
  };
}

export function schoolStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: siteUrl,
    logo: absoluteUrl(site.logo.src),
    foundingDate: String(site.foundedYear),
    slogan: site.tagline,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gitaraga - Masaka, Kicukiro",
      addressLocality: site.location.city,
      addressCountry: site.location.country,
    },
    email: site.contacts.emails[0],
    telephone: site.contacts.phones,
    openingHoursSpecification: site.openingHours.map((item) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: item.day,
      opens: item.hours === "Closed" ? undefined : item.hours.split(" - ")[0],
      closes: item.hours === "Closed" ? undefined : item.hours.split(" - ")[1],
    })),
    sameAs: [],
  };
}
