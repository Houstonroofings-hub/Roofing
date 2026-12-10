"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/config/business";
import {
  getStoredConsent,
  setStoredConsent,
  subscribeConsent,
} from "@/lib/analytics";

const GA_ID = business.gaMeasurementId;

export function CookieConsentBanner() {
  const pathname = usePathname() || "/";
  const status = useSyncExternalStore(
    subscribeConsent,
    getStoredConsent,
    () => "granted" as const
  );
  const [manuallyOpened, setManuallyOpened] = useState(false);

  useEffect(() => {
    const handleOpen = () => setManuallyOpened(true);
    window.addEventListener("open-cookie-preferences", handleOpen);
    return () =>
      window.removeEventListener("open-cookie-preferences", handleOpen);
  }, []);

  // When GA4 is not configured (e.g. Stage 1 static launch), no analytics cookies
  // are loaded—keep the mobile bottom bar unobstructed unless opened from the footer.
  const visible =
    !pathname.startsWith("/admin") &&
    (manuallyOpened || (Boolean(GA_ID) && status === "unset"));
  if (!visible) return null;

  const choose = (next: "granted" | "denied") => {
    setStoredConsent(next);
    setManuallyOpened(false);
  };

  return (
    <aside
      aria-label="Cookie consent preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-[#172A3A] text-[#FFFFFF] border border-[#FFFFFF]/15 rounded-sm shadow-2xl p-5 text-xs"
    >
      <p className="font-heading font-semibold text-sm text-[#FFFFFF]">
        Cookie Preferences
      </p>
      <p className="mt-2 text-[#CBD5E1] leading-relaxed">
        We use essential storage to remember your preferences. With your permission, we also use Google Analytics 4 to understand enquiries and page performance. See our{" "}
        <Link
          href="/cookie-policy/"
          className="text-[#D9A441] underline underline-offset-2"
        >
          Cookie Policy
        </Link>
        .
      </p>
      {status !== "unset" && (
        <p className="mt-2 text-[11px] text-[#94A3B8]">
          Current analytics setting:{" "}
          <strong className="text-[#FFFFFF]">
            {status === "granted" ? "Accepted" : "Declined"}
          </strong>
        </p>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="px-4 py-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold rounded-sm cursor-pointer transition-colors"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="px-4 py-2 border border-[#FFFFFF]/35 hover:border-[#FFFFFF] text-[#FFFFFF] font-medium rounded-sm cursor-pointer transition-colors"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
