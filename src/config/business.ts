/**
 * Central business configuration (SRS Section 16).
 *
 * IMPORTANT:
 * Populate empty fields ONLY with verified details confirmed by the business.
 * Do not publish fabricated telephone numbers, WhatsApp numbers, street addresses,
 * opening hours, reviews, or unconfirmed accreditations.
 */

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface Accreditation {
  name: string;
  referenceNumber?: string;
  verificationUrl?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  location?: string;
  rating: number;
  datePublished?: string;
  source: string;
  sourceUrl?: string;
  quote: string;
  serviceCategory?: string;
}

export interface VerifiedCredential {
  label: string;
  detail: string;
}

export interface AreaCluster {
  region: string;
  baseSummary: string;
  areas: string[];
}

export interface BusinessConfig {
  name: string;
  legalName: string;
  contactName: string;
  tagline: string;
  logo: string;
  website: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  baseLocation: string;
  openingHours: OpeningHour[];
  serviceAreas: string[];
  areaClusters: AreaCluster[];
  services: string[];
  accreditations: Accreditation[];
  credentials: VerifiedCredential[];
  reviews: VerifiedReview[];
  socialLinks: SocialLink[];
  googleBusinessProfile: string;
  gaMeasurementId: string;
  cloudflareAnalyticsToken: string;
  emergency24x7Confirmed: boolean;
  /**
   * "whatsapp" = Stage 1 static-friendly flow (formats form fields directly into WhatsApp).
   * "api"      = Stage 2 server-side email & photo attachment flow via /api/quote/.
   */
  quoteMode: "whatsapp" | "api";
}

const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() || "";
const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() || "";

const envSocialLinks: SocialLink[] = [
  ...(instagramUrl ? [{ platform: "Instagram", url: instagramUrl }] : []),
  ...(facebookUrl ? [{ platform: "Facebook", url: facebookUrl }] : []),
];

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.houstonroofings.co.uk";

export const business: BusinessConfig = {
  // Confirm and populate via .env.local or directly in this central file
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "Houston Roofing",
  legalName:
    process.env.NEXT_PUBLIC_BUSINESS_NAME?.trim() || "Houston Roofing",
  contactName: "Jordan Houston",
  tagline:
    process.env.NEXT_PUBLIC_BUSINESS_TAGLINE?.trim() ||
    "Roofing Specialists Across Mirfield, Cleckheaton, Brighouse & Leeds",
  logo: "/images/logos/houston-final-logo.png",
  website: siteUrl,

  // Confirmed contact details
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "+44 7881 108847",
  whatsapp:
    process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP?.trim() || "+44 7881 108847",
  email:
    process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() ||
    "jordan@houstonroofings.co.uk",
  address: process.env.NEXT_PUBLIC_BUSINESS_ADDRESS?.trim() || "",
  baseLocation: "Liversedge, Mirfield & Heckmondwike, West Yorkshire",

  // Populate only once confirmed by the business
  openingHours: [],

  // Priority Spen Valley / Kirklees & Calderdale corridor plus wider West Yorkshire & Leeds
  serviceAreas: [
    "Liversedge",
    "Mirfield",
    "Heckmondwike",
    "Cleckheaton",
    "Gomersal",
    "Brighouse",
    "Dewsbury",
    "Huddersfield",
    "Halifax",
    "Birstall",
    "Batley",
    "Leeds",
    "Morley",
    "Elland",
    "Ossett",
    "Horbury",
  ],

  areaClusters: [
    {
      region: "Liversedge & Surrounding Areas",
      baseSummary: "Primary local base covering all Liversedge districts:",
      areas: [
        "Liversedge",
        "Roberttown",
        "Hartshead",
        "Hartshead Moor",
        "Norristhorpe",
        "Littletown",
        "Hightown",
        "Millbridge",
        "Gomersal",
      ],
    },
    {
      region: "Mirfield & Surrounding Areas",
      baseSummary: "Rapid response across Mirfield and nearby villages:",
      areas: [
        "Mirfield",
        "Upper Hopton",
        "Lower Hopton",
        "Battyeford",
        "Northorpe",
        "Ravensthorpe",
        "Kirkheaton",
      ],
    },
    {
      region: "Heckmondwike & Surrounding Areas",
      baseSummary: "Full roofing coverage across Spen Valley & North Kirklees:",
      areas: [
        "Heckmondwike",
        "Cleckheaton",
        "Birstall",
        "Batley",
        "Gomersal",
        "Staincliffe",
        "Carlinghow",
        "White Lee",
      ],
    },
    {
      region: "Wider West Yorkshire Coverage",
      baseSummary:
        "Serving Kirklees, Calderdale, Wakefield district, and Leeds communities:",
      areas: [
        "Brighouse",
        "Dewsbury",
        "Clifton",
        "Hipperholme",
        "Scholes",
        "Wyke",
        "Birkenshaw",
        "Drighlington",
        "Gildersome",
        "Morley",
        "Leeds",
        "Ossett",
        "Horbury",
        "Thornhill",
        "Huddersfield",
        "Bradley",
        "Deighton",
        "Dalton",
        "Almondbury",
        "Elland",
        "Halifax",
      ],
    },
  ],

  services: [
    "Full roof replacements & new roof installations",
    "Roof repairs & maintenance",
    "Slate & tile roofing",
    "Yorkshire stone roofing",
    "Flat roofing systems",
    "Chimney repairs & repointing",
    "Ridge & verge repointing",
    "Leadwork & flashing",
    "Dry ridge & dry verge systems",
    "Fascias, soffits & guttering",
    "Velux window installations",
    "Emergency roof repairs",
    "Roof inspections & leak detection",
  ],

  // Verified credentials supplied by Houston Roofing
  accreditations: [],
  credentials: [
    {
      label: "£2M Public Liability Insurance",
      detail: "Full residential & commercial cover",
    },
    {
      label: "10+ Years Experience",
      detail: "Hands-on pitched, slate, stone & flat roofing",
    },
    {
      label: "Level 2 NVQ in Roofing",
      detail: "Qualified roofer led by Jordan Houston",
    },
    {
      label: "Independent & Local",
      detail: "Liversedge, Mirfield & Heckmondwike base",
    },
  ],
  reviews: [],
  socialLinks: [...envSocialLinks],
  googleBusinessProfile:
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS_PROFILE?.trim() || "",
  gaMeasurementId:
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "G-YPNJ6W0BL8",
  cloudflareAnalyticsToken:
    process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN?.trim() ||
    "aa72a2abc08547659ddbaa7242312659",
  emergency24x7Confirmed: false,
  quoteMode: "whatsapp",
};

/**
 * Returns the confirmed trading name, or a clear non-fabricated label during development.
 */
export function getDisplayName(): string {
  return business.name || "Leeds Roofing Contractor";
}

export function hasConfirmedIdentity(): boolean {
  return Boolean(business.name);
}

/**
 * Normalises a UK telephone number into E.164 `tel:+44...` format.
 * Returns null if no confirmed phone number is configured.
 */
export function getTelHref(rawPhone: string = business.phone): string | null {
  const digits = rawPhone.replace(/[^\d+]/g, "");
  if (!digits) return null;

  if (digits.startsWith("+44")) {
    return `tel:${digits}`;
  }
  if (digits.startsWith("44")) {
    return `tel:+${digits}`;
  }
  if (digits.startsWith("0")) {
    return `tel:+44${digits.slice(1)}`;
  }
  return `tel:${digits}`;
}

/**
 * Formats a confirmed phone number for clean visual display, or null if unconfirmed.
 */
export function getFormattedPhone(rawPhone: string = business.phone): string | null {
  const trimmed = rawPhone.trim();
  return trimmed ? trimmed : null;
}
