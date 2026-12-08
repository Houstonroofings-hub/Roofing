"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business, getDisplayName } from "@/config/business";
import { SERVICES } from "@/data/services";
import { trackEvent } from "@/lib/analytics";
import { PhoneLink } from "@/components/PhoneLink";
import { SocialPresenceLinks } from "@/components/SocialPresenceLinks";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

export function Footer() {
  const pathname = usePathname() || "/";

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent("open-cookie-preferences"));
  };

  return (
    <footer className="bg-[#172A3A] text-[#CBD5E1] pt-14 pb-24 lg:pb-12 border-t border-[#FFFFFF]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FFFFFF]/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
              aria-label={`${getDisplayName()} Home`}
            >
              <Image
                src="/images/logos/houston-final-logo.png"
                alt={`${getDisplayName()} — Slate, Tiles, Flat Roofs`}
                width={1516}
                height={402}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Residential and small commercial roofing repairs, full roof replacements, flat roofing, chimney work, and roofline maintenance focused across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.
            </p>
            {business.serviceAreas.length > 0 && (
              <p className="mt-4 text-xs text-[#94A3B8] leading-relaxed">
                <strong className="text-[#FFFFFF] font-medium">Coverage: </strong>
                {business.serviceAreas.slice(0, 8).join(" · ")}
              </p>
            )}
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              Roofing Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#FFFFFF] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us/"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/our-work/"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Our Work
                </Link>
              </li>
              <li>
                <Link
                  href="/areas-we-cover/"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Areas We Cover
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              Contact &amp; Enquiries
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <PhoneLink
                  placement="footer"
                  unconfirmedFallbackText="Telephone pending confirmation"
                  className="inline-flex items-center gap-2 text-[#FFFFFF] hover:text-[#D9A441] font-medium transition-colors"
                />
              </div>
              <div>
                <WhatsAppActionLink
                  placement="footer"
                  label="Message on WhatsApp"
                  className="inline-flex items-center gap-2 text-[#FFFFFF] hover:text-[#D9A441] font-medium transition-colors cursor-pointer"
                />
              </div>
              {business.email ? (
                <div>
                  <a
                    href={`mailto:${business.email}`}
                    onClick={() =>
                      trackEvent("email_click", {
                        page_path: pathname,
                        placement: "footer",
                      })
                    }
                    className="hover:text-[#FFFFFF] underline underline-offset-4 transition-colors"
                  >
                    {business.email}
                  </a>
                </div>
              ) : (
                <p className="text-xs text-[#94A3B8]">
                  Business email: pending confirmation
                </p>
              )}

              {business.address && (
                <p className="text-xs text-[#94A3B8]">{business.address}</p>
              )}

              {business.openingHours.length > 0 && (
                <div className="pt-1 text-xs text-[#94A3B8] space-y-0.5">
                  {business.openingHours.map((row) => (
                    <p key={row.day}>
                      {row.day}: {row.hours}
                    </p>
                  ))}
                </div>
              )}

              <div className="pt-2">
                <SocialPresenceLinks variant="dark" includeGoogle={true} />
              </div>
            </div>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            &copy; {new Date().getFullYear()} {getDisplayName()}. Serving Mirfield, Cleckheaton, Brighouse &amp; Leeds.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/privacy-policy/"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookie-policy/"
              className="hover:text-[#FFFFFF] transition-colors"
            >
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="hover:text-[#FFFFFF] transition-colors underline underline-offset-2 cursor-pointer"
            >
              Cookie Preferences
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
