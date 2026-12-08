"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  buildWhatsAppUrl,
  getWhatsAppMessage,
  resolveWhatsAppContext,
  type WhatsAppContextKey,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/Icons";

interface WhatsAppActionLinkProps {
  context?: WhatsAppContextKey;
  customMessage?: string;
  label?: string;
  placement?: string;
  className?: string;
  iconClassName?: string;
}

export function WhatsAppActionLink({
  context,
  customMessage,
  label = "WhatsApp Us",
  placement = "inline_cta",
  className = "",
  iconClassName = "w-4 h-4 shrink-0",
}: WhatsAppActionLinkProps) {
  const pathname = usePathname() || "/";
  const resolvedContext = context ?? resolveWhatsAppContext(pathname);
  const url = buildWhatsAppUrl(resolvedContext, customMessage);
  const message = getWhatsAppMessage(resolvedContext, customMessage);
  const [showUnconfiguredNote, setShowUnconfiguredNote] = useState(false);

  const handleTrack = (configured: boolean) => {
    trackEvent("whatsapp_click", {
      page_path: pathname,
      service_category: resolvedContext,
      placement,
      configured,
    });
  };

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => handleTrack(true)}
        className={className}
      >
        <WhatsAppIcon className={iconClassName} />
        <span>{label}</span>
      </a>
    );
  }

  const wrapperWidthClasses = className
    .split(/\s+/)
    .filter((token) => /^(?:(?:sm|md|lg|xl|2xl):)?w-/.test(token))
    .join(" ");

  return (
    <span
      className={`relative inline-flex flex-col items-start ${wrapperWidthClasses}`.trim()}
    >
      <button
        type="button"
        onClick={() => {
          handleTrack(false);
          setShowUnconfiguredNote((prev) => !prev);
        }}
        className={className}
      >
        <WhatsAppIcon className={iconClassName} />
        <span>{label}</span>
      </button>
      {showUnconfiguredNote && (
        <span
          role="status"
          className="mt-2 p-3 text-left text-xs bg-[#172A3A] text-[#FFFFFF] border border-[#D9A441]/50 rounded-sm shadow-lg max-w-xs z-30"
        >
          <strong className="block text-[#D9A441] mb-1">
            WhatsApp integration ready (number pending)
          </strong>
          <span className="block text-[#E2E8F0]">
            Prefilled message for this page: &ldquo;{message}&rdquo;
          </span>
          <Link
            href="/contact/"
            className="inline-block mt-2 underline text-[#D9A441]"
          >
            Use the quote form instead &rarr;
          </Link>
        </span>
      )}
    </span>
  );
}
