import { legalName, office, officeCountry, officeSchedule, primaryPhone } from "@/lib/config/contact";
import { instagramProfileUrl, siteUrl } from "@/lib/config/site";

export const organizationId = `${siteUrl}/#organization`;
export const websiteId = `${siteUrl}/#website`;

export const organizationLogoUrl = `${siteUrl}/brand/alleanza/png/logo-primary-horizontal.png`;

/** Default 1200 × 630 Open Graph card served by app/opengraph-image.tsx. */
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Alleanza Insurance Corp.",
} as const;

/**
 * Points at the one agency node. Pages other than /, /contacto and /nosotros use this rather than
 * repeating the agency's details.
 *
 * Typed Organization, not InsuranceAgency: Google reads any InsuranceAgency (a LocalBusiness
 * subtype) as a separate local business, and a reference without address, telephone and image
 * showed in Search Console as a LocalBusiness with missing fields on every page that used it.
 * Organization is the supertype of InsuranceAgency, so the shared @id still describes one entity.
 */
export const organizationRef = { "@type": "Organization", "@id": organizationId, name: legalName, url: siteUrl } as const;

/** Article publisher: the reference plus the logo Google uses for publishers. */
export const publisherRef = {
  ...organizationRef,
  logo: { "@type": "ImageObject", url: organizationLogoUrl, width: 2163, height: 351 },
} as const;

/**
 * The agency's full node. Facts only: the Google listing, reviews and ratings, NPNs, counts and
 * licensed states stay out (see lib/config/company.ts and lib/google-reviews.ts).
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "InsuranceAgency",
    "@id": organizationId,
    name: legalName,
    legalName,
    url: siteUrl,
    logo: organizationLogoUrl,
    image: `${siteUrl}/brand/alleanza/png/logo-primary-vertical.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.street,
      addressLocality: office.city,
      addressRegion: office.state,
      postalCode: office.postalCode,
      addressCountry: officeCountry,
    },
    telephone: primaryPhone.href,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: primaryPhone.href,
        contactType: "customer service",
        availableLanguage: ["Spanish", "English"],
      },
    ],
    openingHoursSpecification: officeSchedule.map(({ dayOfWeek, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek,
      opens,
      closes,
    })),
    knowsLanguage: ["es", "en"],
    knowsAbout: [
      "ACA Marketplace Health Insurance",
      "Health Insurance",
      "Life Insurance",
      "Supplemental Employee Benefits",
    ],
    sameAs: [instagramProfileUrl],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: legalName,
    inLanguage: ["es-US", "en-US"],
    publisher: { "@id": organizationId },
  };
}

export function webPageSchema({
  path,
  name,
  description,
  locale,
}: {
  path: string;
  name: string;
  description: string;
  locale: "es" | "en";
}) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale === "en" ? "en-US" : "es-US",
    isPartOf: { "@id": websiteId },
    about: organizationRef,
  };
}

export function breadcrumbSchema(items: readonly { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteUrl : `${siteUrl}${item.path}`,
    })),
  };
}

export function agentsCollectionSchema(locale: "es" | "en", list: readonly { slug: string; fullName: string }[]) {
  const path = locale === "en" ? "/en/agents" : "/agentes";
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name: locale === "en" ? "Insurance Agent Directory" : "Directorio de agentes de seguros",
    inLanguage: locale === "en" ? "en-US" : "es-US",
    isPartOf: { "@id": websiteId },
    about: organizationRef,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: list.map((agent, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}${path}/${agent.slug}`,
        name: agent.fullName,
      })),
    },
  };
}
