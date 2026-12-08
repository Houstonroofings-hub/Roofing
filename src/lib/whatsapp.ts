import { business } from "@/config/business";

export type WhatsAppContextKey =
  | "home"
  | "about"
  | "roof-repairs"
  | "new-roofs"
  | "flat-roofing"
  | "emergency-roof-repairs"
  | "fascias-soffits-guttering"
  | "chimney-repairs"
  | "our-work"
  | "areas-we-cover"
  | "contact";

const STANDARD_ENQUIRY_MESSAGE =
  "Hi, I'd like to enquire about a roofing quote please.";

export const WHATSAPP_MESSAGES: Record<WhatsAppContextKey, string> = {
  home: STANDARD_ENQUIRY_MESSAGE,
  about: STANDARD_ENQUIRY_MESSAGE,
  "roof-repairs": "Hi, I'd like to get a quote for a roof repair please.",
  "new-roofs": "Hi, I'd like to get a quote for a new roof please.",
  "flat-roofing": "Hi, I'd like to get a quote for a flat roof please.",
  "emergency-roof-repairs":
    "Hi, I have an urgent roof leak or storm damage and need help if you're available.",
  "fascias-soffits-guttering":
    "Hi, I'd like to get a quote for fascias, soffits or guttering please.",
  "chimney-repairs":
    "Hi, I'd like to get a quote for chimney or lead flashing repairs please.",
  "our-work": STANDARD_ENQUIRY_MESSAGE,
  "areas-we-cover": STANDARD_ENQUIRY_MESSAGE,
  contact: STANDARD_ENQUIRY_MESSAGE,
};

/**
 * Normalises a UK WhatsApp number into international digits without '+' or leading '0'.
 * Example: '07700 900123' -> '447700900123', '+44 7700 900123' -> '447700900123'.
 */
export function normaliseWhatsAppNumber(raw: string = business.whatsapp): string | null {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;

  if (digits.startsWith("0044")) {
    return digits.slice(2);
  }
  if (digits.startsWith("44")) {
    return digits;
  }
  if (digits.startsWith("0")) {
    return `44${digits.slice(1)}`;
  }
  return digits;
}

export function getWhatsAppMessage(
  context: WhatsAppContextKey = "home",
  customMessage?: string
): string {
  return customMessage?.trim() || WHATSAPP_MESSAGES[context] || WHATSAPP_MESSAGES.home;
}

/**
 * Generates the official click-to-chat WhatsApp URL:
 * https://wa.me/44XXXXXXXXXX?text=ENCODED_MESSAGE
 * Returns null if no WhatsApp number has been confirmed in business.ts.
 */
export function buildWhatsAppUrl(
  context: WhatsAppContextKey = "home",
  customMessage?: string
): string | null {
  const number = normaliseWhatsAppNumber(business.whatsapp);
  if (!number) return null;

  const message = getWhatsAppMessage(context, customMessage);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export interface StructuredQuoteWhatsAppInput {
  fullName: string;
  phone: string;
  email?: string;
  postcode: string;
  serviceRequired: string;
  description: string;
}

export function buildStructuredQuoteWhatsAppMessage(
  input: StructuredQuoteWhatsAppInput
): string {
  const lines = [
    "Hi, I'd like a roofing quote with the details below:",
    `Name: ${input.fullName.trim()}`,
    `Phone: ${input.phone.trim()}`,
    ...(input.email?.trim() ? [`Email: ${input.email.trim()}`] : []),
    `Postcode: ${input.postcode.trim().toUpperCase()}`,
    `Service: ${input.serviceRequired.trim()}`,
    `Details: ${input.description.trim()}`,
  ];
  return lines.join("\n");
}

export function buildStructuredQuoteWhatsAppUrl(
  input: StructuredQuoteWhatsAppInput
): string | null {
  const message = buildStructuredQuoteWhatsAppMessage(input);
  return buildWhatsAppUrl("contact", message);
}

/**
 * Maps any Next.js pathname to its corresponding WhatsApp context key.
 */
export function resolveWhatsAppContext(pathname: string): WhatsAppContextKey {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/") return "home";
  if (clean.startsWith("/about-us")) return "about";
  if (clean.startsWith("/roof-repairs-leeds")) return "roof-repairs";
  if (clean.startsWith("/new-roofs-leeds")) return "new-roofs";
  if (clean.startsWith("/flat-roofing-leeds")) return "flat-roofing";
  if (clean.startsWith("/emergency-roof-repairs-leeds")) return "emergency-roof-repairs";
  if (clean.startsWith("/fascias-soffits-guttering-leeds")) return "fascias-soffits-guttering";
  if (clean.startsWith("/chimney-repairs-leeds")) return "chimney-repairs";
  if (clean.startsWith("/our-work")) return "our-work";
  if (clean.startsWith("/areas-we-cover")) return "areas-we-cover";
  if (clean.startsWith("/contact")) return "contact";
  return "home";
}
