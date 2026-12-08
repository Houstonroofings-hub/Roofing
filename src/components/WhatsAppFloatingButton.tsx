"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  buildWhatsAppUrl,
  getWhatsAppMessage,
  resolveWhatsAppContext,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { CloseIcon, WhatsAppIcon } from "@/components/Icons";

export function WhatsAppFloatingButton() {
  const pathname = usePathname() || "/";
  const context = resolveWhatsAppContext(pathname);
  const whatsappUrl = buildWhatsAppUrl(context);
  const prefilledMessage = getWhatsAppMessage(context);
  const [previewOpen, setPreviewOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const handleClickTrack = (configured: boolean) => {
    trackEvent("whatsapp_click", {
      page_path: pathname,
      service_category: context,
      placement: "floating_button",
      configured,
    });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 pointer-events-none">
      {!whatsappUrl && previewOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp integration status"
          className="pointer-events-auto w-72 sm:w-80 bg-[#172A3A] text-[#FFFFFF] border border-[#D9A441]/50 rounded-sm shadow-2xl p-4 text-xs"
        >
          <div className="flex items-start justify-between gap-2">
            <strong className="text-[#D9A441] text-xs font-semibold">
              WhatsApp Photo &amp; Quote Channel
            </strong>
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close WhatsApp preview"
              className="text-[#CBD5E1] hover:text-[#FFFFFF] p-0.5 cursor-pointer"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
          <p className="mt-2 text-[#E2E8F0] leading-relaxed">
            Set <code className="text-[#D9A441]">NEXT_PUBLIC_BUSINESS_WHATSAPP</code> in{" "}
            <code className="text-[#D9A441]">src/config/business.ts</code> to activate live{" "}
            <code>wa.me</code> links.
          </p>
          <p className="mt-2 p-2 bg-[#243B50] border border-[#FFFFFF]/10 rounded-sm text-[#CBD5E1] leading-relaxed">
            Page message preview: &ldquo;{prefilledMessage}&rdquo;
          </p>
          <Link
            href="/contact/"
            onClick={() => setPreviewOpen(false)}
            className="inline-block mt-3 font-semibold text-[#D9A441] underline underline-offset-4"
          >
            Go to Quote Enquiry Form &rarr;
          </Link>
        </div>
      )}

      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          onClick={() => handleClickTrack(true)}
          className="pointer-events-auto inline-flex items-center gap-2.5 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg border border-[#FFFFFF]/20 transition-transform hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      ) : (
        <button
          type="button"
          aria-label="Chat with us on WhatsApp"
          onClick={() => {
            handleClickTrack(false);
            setPreviewOpen((prev) => !prev);
          }}
          className="pointer-events-auto inline-flex items-center gap-2.5 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-xs sm:text-sm px-4 py-3 rounded-full shadow-lg border border-[#FFFFFF]/20 transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span className="hidden sm:inline">Chat on WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </button>
      )}
    </div>
  );
}
