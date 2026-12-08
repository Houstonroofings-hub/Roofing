import type { Metadata } from "next";
import { business, getDisplayName } from "@/config/business";

interface MetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/images/placeholders/hero-leeds-roof.jpg",
}: MetadataOptions): Metadata {
  const normalizedPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  const canonicalUrl = `${business.website}${normalizedPath}`;
  const siteName = getDisplayName();

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName,
      locale: "en_GB",
      type: "website",
      images: [
        {
          url: image.startsWith("http") ? image : `${business.website}${image}`,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
