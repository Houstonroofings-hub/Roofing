"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

interface ServicePageTrackerProps {
  serviceSlug: string;
  serviceTitle: string;
}

export function ServicePageTracker({
  serviceSlug,
  serviceTitle,
}: ServicePageTrackerProps) {
  const pathname = usePathname() || `/${serviceSlug}/`;

  useEffect(() => {
    trackEvent("service_page_view", {
      page_path: pathname,
      service_category: serviceTitle,
    });
  }, [pathname, serviceTitle]);

  return null;
}
