"use client";

import { usePathname } from "next/navigation";
import { business } from "@/config/business";
import { trackEvent } from "@/lib/analytics";

interface EmailLinkProps {
  placement: string;
  className?: string;
  unconfirmedFallbackText?: string;
}

/**
 * Click-to-email link that records `email_click` with the originating page
 * and placement when analytics consent is active.
 */
export function EmailLink({
  placement,
  className = "",
  unconfirmedFallbackText = "Business email: pending confirmation",
}: EmailLinkProps) {
  const pathname = usePathname() || "/";

  if (!business.email) {
    return (
      <span className="text-xs text-[#94A3B8]">{unconfirmedFallbackText}</span>
    );
  }

  return (
    <a
      href={`mailto:${business.email}`}
      onClick={() =>
        trackEvent("email_click", {
          page_path: pathname,
          placement,
        })
      }
      className={className}
    >
      {business.email}
    </a>
  );
}
