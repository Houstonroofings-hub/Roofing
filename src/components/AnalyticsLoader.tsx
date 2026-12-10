"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { business } from "@/config/business";
import { getStoredConsent, subscribeConsent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";
const CF_TOKEN = business.cloudflareAnalyticsToken;

export function AnalyticsLoader() {
  const pathname = usePathname() || "/";
  const consent = useSyncExternalStore(
    subscribeConsent,
    getStoredConsent,
    () => "denied" as const
  );

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const gaEnabled = Boolean(GA_ID) && consent === "granted";

  if (!CF_TOKEN && !gaEnabled) {
    return null;
  }

  return (
    <>
      {CF_TOKEN && (
        <Script
          id="cf-web-analytics"
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={JSON.stringify({ token: CF_TOKEN })}
          strategy="afterInteractive"
        />
      )}

      {gaEnabled && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${GA_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}
    </>
  );
}
