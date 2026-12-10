"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import type { FAQItem } from "@/data/faqs";
import { trackEvent } from "@/lib/analytics";
import { ChevronDownIcon } from "@/components/Icons";

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenFirst?: boolean;
}

export function FAQAccordion({
  items,
  defaultOpenFirst = true,
}: FAQAccordionProps) {
  const pathname = usePathname() || "/";
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenFirst ? 0 : null
  );

  return (
    <div className="divide-y divide-[#E2E6EA] border-y border-[#E2E6EA]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question} className="py-1">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => {
                  const nextOpen = !isOpen;
                  setOpenIndex(nextOpen ? idx : null);
                  if (nextOpen) {
                    trackEvent("faq_toggle", {
                      page_path: pathname,
                      placement: "faq_accordion",
                      label: item.question,
                    });
                  }
                }}
                className="w-full py-4 text-left flex items-center justify-between gap-4 cursor-pointer group"
              >
                <span className="font-heading font-semibold text-base text-[#172A3A] group-hover:text-[#243B50]">
                  {item.question}
                </span>
                <ChevronDownIcon
                  className={`w-5 h-5 text-[#C38F2E] shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-4 pr-6 text-sm sm:text-base text-[#525D66] leading-relaxed"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
