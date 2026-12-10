"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

interface TrackedLinkProps {
  href: string;
  placement: string;
  label: string;
  serviceCategory?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Navigation link that records `cta_click` with the originating `page_path`,
 * placement, and target path when analytics consent is active.
 */
export function TrackedLink({
  href,
  placement,
  label,
  serviceCategory,
  className = "",
  children,
}: TrackedLinkProps) {
  const pathname = usePathname() || "/";

  return (
    <Link
      href={href}
      onClick={() =>
        trackEvent("cta_click", {
          page_path: pathname,
          placement,
          label,
          target_path: href,
          service_category: serviceCategory,
        })
      }
      className={className}
    >
      {children}
    </Link>
  );
}
