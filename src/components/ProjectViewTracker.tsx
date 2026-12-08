"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

interface ProjectViewTrackerProps {
  projectSlug: string;
  category: string;
}

export function ProjectViewTracker({
  projectSlug,
  category,
}: ProjectViewTrackerProps) {
  const pathname = usePathname() || `/our-work/${projectSlug}/`;

  useEffect(() => {
    trackEvent("project_view", {
      page_path: pathname,
      project_slug: projectSlug,
      service_category: category,
    });
  }, [pathname, projectSlug, category]);

  return null;
}
