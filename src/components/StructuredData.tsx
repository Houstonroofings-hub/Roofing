import { business, getDisplayName, getTelHref } from "@/config/business";

interface StructuredDataProps {
  data: Record<string, unknown>;
}

export function StructuredData({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/**
 * Builds RoofingContractor JSON-LD strictly from verified fields in business.ts.
 * Never fabricates addresses, opening hours, ratings, or telephone numbers (SRS 9.4).
 */
export function buildRoofingContractorSchema(): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: getDisplayName(),
    url: business.website,
    description: business.tagline,
    ...(business.contactName
      ? {
          founder: {
            "@type": "Person",
            name: business.contactName,
          },
        }
      : {}),
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, West Yorkshire, UK`,
    })),
  };

  if (business.logo) {
    schema.logo = business.logo.startsWith("http")
      ? business.logo
      : `${business.website}${business.logo}`;
  }

  const tel = getTelHref();
  if (tel) {
    schema.telephone = tel.replace(/^tel:/, "");
  }
  if (business.email) {
    schema.email = business.email;
  }
  if (business.address) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: "Leeds",
      addressRegion: "West Yorkshire",
      addressCountry: "GB",
    };
  }
  if (business.openingHours.length > 0) {
    schema.openingHours = business.openingHours.map(
      (item) => `${item.day} ${item.hours}`
    );
  }
  const sameAsUrls = Array.from(
    new Set([
      ...(business.googleBusinessProfile ? [business.googleBusinessProfile] : []),
      ...business.socialLinks.map((s) => s.url).filter(Boolean),
    ])
  );
  if (sameAsUrls.length > 0) {
    schema.sameAs = sameAsUrls;
  }
  if (business.reviews.length > 0) {
    const total = business.reviews.reduce((sum, r) => sum + r.rating, 0);
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: (total / business.reviews.length).toFixed(1),
      reviewCount: business.reviews.length,
    };
  }

  return schema;
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${business.website}${item.path === "/" ? "/" : `/${item.path.replace(/^\/+|\/+$/g, "")}/`}`,
    })),
  };
}

export function buildServiceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: `${business.website}${path}`,
    provider: {
      "@type": "RoofingContractor",
      name: getDisplayName(),
      url: business.website,
    },
    areaServed: {
      "@type": "City",
      name: "Leeds",
    },
  };
}

export function buildFAQSchema(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
