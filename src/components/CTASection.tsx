import type { WhatsAppContextKey } from "@/lib/whatsapp";
import { ArrowRightIcon } from "@/components/Icons";
import { PhoneLink } from "@/components/PhoneLink";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

interface CTASectionProps {
  heading?: string;
  description?: string;
  whatsappContext?: WhatsAppContextKey;
}

export function CTASection({
  heading = "Need Help With Your Roof?",
  description = "Get in touch to discuss your roofing requirements and request a quotation.",
  whatsappContext,
}: CTASectionProps) {
  return (
    <section className="bg-[#243B50] text-[#FFFFFF] py-16 lg:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2.5 mb-3">
          <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
            Local Roofing Enquiries
          </span>
          <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
        </div>
        <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
          {heading}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] max-w-2xl mx-auto">
          {description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <TrackedLink
            href="/contact/#quote-form"
            placement="final_cta"
            label="Request a Quote"
            serviceCategory={whatsappContext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
          >
            <span>Request a Quote</span>
            <ArrowRightIcon className="w-4 h-4" />
          </TrackedLink>

          <PhoneLink
            placement="final_cta"
            labelPrefix="Call Us: "
            unconfirmedFallbackText="Call Us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#FFFFFF]/60 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10 text-[#FFFFFF] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
          />

          <WhatsAppActionLink
            context={whatsappContext}
            placement="final_cta"
            label="WhatsApp Us"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors cursor-pointer"
          />
        </div>
      </div>
    </section>
  );
}
