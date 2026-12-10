"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDisplayName } from "@/config/business";
import { SERVICES } from "@/data/services";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/Icons";
import { PhoneLink } from "@/components/PhoneLink";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

export function Header() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpenPath, setServicesOpenPath] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const servicesOpen = servicesOpenPath === pathname;
  const mobileOpen = mobileOpenPath === pathname;

  const setServicesOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setServicesOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  const setMobileOpen = (open: boolean | ((prev: boolean) => boolean)) => {
    setMobileOpenPath((prev) => {
      const currentlyOpen = prev === pathname;
      const next = typeof open === "function" ? open(currentlyOpen) : open;
      return next ? pathname : null;
    });
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpenPath(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpenPath(null);
        setMobileOpenPath(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const isServiceActive = SERVICES.some((s) => pathname.startsWith(s.href));
  const isAdminRoute = pathname.startsWith("/admin");

  return (
    <header
      className={`${
        isAdminRoute ? "relative" : "sticky top-0"
      } z-40 bg-[#172A3A] text-[#FFFFFF] border-b border-[#FFFFFF]/12 transition-shadow ${
        scrolled && !isAdminRoute ? "shadow-md" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[74px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center min-w-0 shrink-0 group py-1"
          aria-label={`${getDisplayName()} Home`}
        >
          <Image
            src="/images/logos/houston-final-logo.png"
            alt={`${getDisplayName()} — Slate, Tiles, Flat Roofs`}
            width={1516}
            height={402}
            priority
            className="h-10 sm:h-12 w-auto object-contain transition-opacity group-hover:opacity-90"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-sm font-medium text-[#CBD5E1]"
        >
          <Link
            href="/"
            className={`py-1 transition-colors hover:text-[#FFFFFF] ${
              isActive("/") ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]" : ""
            }`}
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className={`py-1 transition-colors hover:text-[#FFFFFF] ${
              isActive("/about-us/")
                ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]"
                : ""
            }`}
          >
            About
          </Link>

          {/* Roofing Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 py-1 transition-colors hover:text-[#FFFFFF] cursor-pointer ${
                isServiceActive
                  ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]"
                  : ""
              }`}
            >
              <span>Roofing Services</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-4 w-[560px] bg-[#FFFFFF] border border-[#E2E6EA] shadow-xl rounded-sm p-4 grid grid-cols-2 gap-2 z-50">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className={`p-3 rounded-sm transition-colors hover:bg-[#F4F5F6] ${
                      pathname.startsWith(service.href) ? "bg-[#F4F5F6]" : ""
                    }`}
                  >
                    <span className="block font-heading font-semibold text-sm text-[#172A3A]">
                      {service.navLabel}
                    </span>
                    <span className="block text-xs text-[#525D66] mt-0.5">
                      {service.navSummary}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/our-work/"
            className={`py-1 transition-colors hover:text-[#FFFFFF] ${
              isActive("/our-work/")
                ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]"
                : ""
            }`}
          >
            Our Work
          </Link>
          <Link
            href="/areas-we-cover/"
            className={`py-1 transition-colors hover:text-[#FFFFFF] ${
              isActive("/areas-we-cover/")
                ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]"
                : ""
            }`}
          >
            Areas We Cover
          </Link>
          <Link
            href="/contact/"
            className={`py-1 transition-colors hover:text-[#FFFFFF] ${
              isActive("/contact/")
                ? "text-[#FFFFFF] font-semibold border-b-2 border-[#D9A441]"
                : ""
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <PhoneLink
            placement="header_desktop"
            unconfirmedFallbackText="Enquire by Phone"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#E2E8F0] hover:text-[#D9A441] transition-colors"
          />
          <TrackedLink
            href="/contact/#quote-form"
            placement="header_desktop"
            label="Request a Quote"
            className="inline-flex items-center justify-center bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-4 py-2.5 rounded-sm transition-colors"
          >
            Request a Quote
          </TrackedLink>
        </div>

        {/* Mobile Actions + Menu Button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <PhoneLink
            placement="header_mobile"
            confirmedLabel="Call"
            unconfirmedFallbackText="Call"
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 text-xs font-semibold text-[#FFFFFF] border border-[#FFFFFF]/25 rounded-sm hover:bg-[#243B50]"
          />
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] text-xs font-semibold rounded-sm cursor-pointer"
          >
            {mobileOpen ? (
              <>
                <CloseIcon className="w-4 h-4" />
                <span>Close</span>
              </>
            ) : (
              <>
                <MenuIcon className="w-4 h-4" />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E2E6EA] bg-[#FFFFFF] px-4 py-5 space-y-1 max-h-[calc(100vh-74px)] overflow-y-auto"
        >
          <Link
            href="/"
            className="min-h-[44px] flex items-center py-2.5 px-2 text-sm font-semibold text-[#172A3A] border-b border-[#F4F5F6]"
          >
            Home
          </Link>
          <Link
            href="/about-us/"
            className="min-h-[44px] flex items-center py-2.5 px-2 text-sm font-medium text-[#252B30] border-b border-[#F4F5F6]"
          >
            About Us
          </Link>

          <div className="border-b border-[#F4F5F6]">
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              onClick={() => setMobileServicesOpen((prev) => !prev)}
              className="w-full min-h-[44px] flex items-center justify-between py-2.5 px-2 text-sm font-medium text-[#252B30] cursor-pointer"
            >
              <span>Roofing Services</span>
              <ChevronDownIcon
                className={`w-4 h-4 transition-transform ${
                  mobileServicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pb-2 pl-4 space-y-1">
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    className="min-h-[40px] flex items-center py-2 px-2 text-sm text-[#525D66] hover:text-[#172A3A]"
                  >
                    {service.navLabel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/our-work/"
            className="min-h-[44px] flex items-center py-2.5 px-2 text-sm font-medium text-[#252B30] border-b border-[#F4F5F6]"
          >
            Our Work
          </Link>
          <Link
            href="/areas-we-cover/"
            className="min-h-[44px] flex items-center py-2.5 px-2 text-sm font-medium text-[#252B30] border-b border-[#F4F5F6]"
          >
            Areas We Cover
          </Link>
          <Link
            href="/contact/"
            className="min-h-[44px] flex items-center py-2.5 px-2 text-sm font-medium text-[#252B30]"
          >
            Contact
          </Link>

          <div className="pt-4 space-y-2.5">
            <TrackedLink
              href="/contact/#quote-form"
              placement="mobile_drawer"
              label="Request a Free Quote"
              className="w-full inline-flex items-center justify-center bg-[#D9A441] text-[#172A3A] font-semibold text-sm py-3 rounded-sm"
            >
              Request a Free Quote
            </TrackedLink>
            <div className="grid grid-cols-2 gap-2.5">
              <PhoneLink
                placement="mobile_drawer"
                unconfirmedFallbackText="Call Team"
                className="inline-flex items-center justify-center gap-1.5 bg-[#172A3A] text-[#FFFFFF] font-semibold text-xs py-3 rounded-sm"
              />
              <WhatsAppActionLink
                placement="mobile_drawer"
                label="WhatsApp"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#1B8755] text-[#FFFFFF] font-semibold text-xs py-3 rounded-sm cursor-pointer"
              />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
