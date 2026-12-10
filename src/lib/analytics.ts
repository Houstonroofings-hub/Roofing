export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "quote_form_start"
  | "quote_form_submit"
  | "email_click"
  | "service_page_view"
  | "project_view"
  | "cta_click"
  | "faq_toggle";

export interface AnalyticsEventParams {
  page_path: string;
  service_category?: string;
  placement?: string;
  project_slug?: string;
  target_path?: string;
  label?: string;
  configured?: boolean;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const CONSENT_STORAGE_KEY = "leeds_roofing_cookie_consent_v1";

export type ConsentStatus = "granted" | "denied" | "unset";

export function getStoredConsent(): ConsentStatus {
  if (typeof window === "undefined") return "unset";
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") {
      return value;
    }
  } catch {
    // Ignore storage read errors in restricted browsers
  }
  return "unset";
}

export function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("cookie-consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("cookie-consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

export function setStoredConsent(status: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, status);
    window.dispatchEvent(
      new CustomEvent("cookie-consent-updated", { detail: { status } })
    );
  } catch {
    // Ignore storage write errors
  }
}

/**
 * Fires GA4 conversion/engagement events ONLY when analytics consent has been granted
 * and gtag is initialised. Note: WhatsApp clicks measure engagement intent, not
 * confirmed lead submission (SRS Section 7 & 14).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsEventParams
): void {
  if (typeof window === "undefined") return;
  if (getStoredConsent() !== "granted") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, {
      ...params,
      timestamp: new Date().toISOString(),
    });
  }
}
