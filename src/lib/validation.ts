export const ALLOWED_SERVICES = [
  "Roof Repairs",
  "New Roof Installations",
  "Flat Roofing",
  "Emergency Roof Repairs",
  "Fascias, Soffits & Guttering",
  "Chimney Repairs",
  "General Roofing Enquiry",
] as const;

export const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export interface QuoteFormFields {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  serviceRequired: string;
  description: string;
  privacyAccepted: boolean;
  companyWebsite?: string; // honeypot
}

export type QuoteFieldErrors = Partial<Record<keyof QuoteFormFields | "photo", string>>;

const UK_POSTCODE_REGEX =
  /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const UK_PHONE_REGEX = /^[\d\s()+.-]{9,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateQuoteFields(fields: QuoteFormFields): QuoteFieldErrors {
  const errors: QuoteFieldErrors = {};

  if (!fields.fullName.trim() || fields.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  } else if (fields.fullName.trim().length > 100) {
    errors.fullName = "Full name must be 100 characters or fewer.";
  }

  const phoneDigits = fields.phone.replace(/\D/g, "");
  if (!fields.phone.trim() || !UK_PHONE_REGEX.test(fields.phone.trim()) || phoneDigits.length < 9) {
    errors.phone = "Please enter a valid UK telephone or mobile number.";
  }

  if (fields.email.trim() && !EMAIL_REGEX.test(fields.email.trim())) {
    errors.email = "Please enter a valid email address or leave this field blank.";
  }

  if (!fields.postcode.trim() || !UK_POSTCODE_REGEX.test(fields.postcode.trim())) {
    errors.postcode = "Please enter a valid UK postcode (for example, LS6 2AA).";
  }

  if (
    !fields.serviceRequired.trim() ||
    !ALLOWED_SERVICES.includes(
      fields.serviceRequired as (typeof ALLOWED_SERVICES)[number]
    )
  ) {
    errors.serviceRequired = "Please select the roofing service you require.";
  }

  if (!fields.description.trim() || fields.description.trim().length < 15) {
    errors.description =
      "Please provide a brief description of your roofing issue or project (at least 15 characters).";
  } else if (fields.description.trim().length > 3000) {
    errors.description = "Description must be 3,000 characters or fewer.";
  }

  if (!fields.privacyAccepted) {
    errors.privacyAccepted =
      "Please confirm you have read and accept the Privacy Policy.";
  }

  return errors;
}

export function validatePhotoAttachment(
  file: { type: string; size: number; name?: string } | null
): string | null {
  if (!file || file.size === 0) return null;

  if (
    !ALLOWED_PHOTO_TYPES.includes(
      file.type as (typeof ALLOWED_PHOTO_TYPES)[number]
    )
  ) {
    return "Photo must be a JPG, PNG, or WebP image.";
  }
  if (file.size > MAX_PHOTO_BYTES) {
    return "Photo attachment must be 5 MB or smaller.";
  }
  return null;
}
