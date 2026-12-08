"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { business, getFormattedPhone, getTelHref } from "@/config/business";
import { trackEvent } from "@/lib/analytics";
import { PhoneIcon } from "@/components/Icons";

interface PhoneLinkProps {
  className?: string;
  iconClassName?: string;
  placement?: string;
  labelPrefix?: string;
  confirmedLabel?: string;
  unconfirmedFallbackText?: string;
  showIcon?: boolean;
}

export function PhoneLink({
  className = "",
  iconClassName = "w-4 h-4 shrink-0",
  placement = "inline",
  labelPrefix = "",
  confirmedLabel,
  unconfirmedFallbackText = "Speak to Our Team",
  showIcon = true,
}: PhoneLinkProps) {
  const pathname = usePathname() || "/";
  const telHref = getTelHref(business.phone);
  const formattedPhone = getFormattedPhone(business.phone);

  if (telHref && formattedPhone) {
    return (
      <a
        href={telHref}
        onClick={() =>
          trackEvent("phone_click", {
            page_path: pathname,
            placement,
            configured: true,
          })
        }
        className={className}
      >
        {showIcon && <PhoneIcon className={iconClassName} />}
        <span>
          {confirmedLabel ? confirmedLabel : `${labelPrefix}${formattedPhone}`}
        </span>
      </a>
    );
  }

  return (
    <Link
      href="/contact/"
      onClick={() =>
        trackEvent("phone_click", {
          page_path: pathname,
          placement,
          configured: false,
        })
      }
      className={className}
      title="Telephone number will appear here once confirmed in src/config/business.ts"
    >
      {showIcon && <PhoneIcon className={iconClassName} />}
      <span>{unconfirmedFallbackText}</span>
    </Link>
  );
}
