import Image from "next/image";
import { ArrowRightIcon } from "@/components/Icons";
import { PhoneLink } from "@/components/PhoneLink";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

interface HeroProps {
  eyebrow?: string;
  headline: string;
  supportingText: string;
  imageSrc: string;
  imageAlt: string;
  imageNote?: string;
}

export function Hero({
  eyebrow = "Leeds & West Yorkshire Roofing",
  headline,
  supportingText,
  imageSrc,
  imageAlt,
  imageNote,
}: HeroProps) {
  return (
    <section className="relative bg-[#172A3A] text-[#FFFFFF] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#172A3A]/95 via-[#172A3A]/80 to-[#172A3A]/35"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] text-[#FFFFFF]">
            {headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-xl">
            {supportingText}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <TrackedLink
              href="/contact/#quote-form"
              placement="hero_primary"
              label="Request a Free Quote"
              className="inline-flex items-center justify-center gap-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            >
              <span>Request a Free Quote</span>
              <ArrowRightIcon className="w-4 h-4" />
            </TrackedLink>

            <PhoneLink
              placement="hero_secondary"
              labelPrefix="Speak to Our Team: "
              unconfirmedFallbackText="Speak to Our Team"
              className="inline-flex items-center justify-center gap-2 border border-[#FFFFFF]/60 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10 text-[#FFFFFF] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <WhatsAppActionLink
              context="home"
              placement="hero_subtle"
              label="Message us or send roof photos on WhatsApp"
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#E2E8F0] hover:text-[#D9A441] underline underline-offset-4 transition-colors cursor-pointer"
              iconClassName="w-4 h-4 text-[#25D366] shrink-0"
            />
          </div>
        </div>

        {imageNote && (
          <p className="mt-8 lg:mt-0 lg:absolute lg:bottom-4 lg:right-8 inline-block px-2.5 py-1 bg-[#172A3A]/85 border border-[#FFFFFF]/15 rounded-sm text-[11px] text-[#CBD5E1]">
            {imageNote}
          </p>
        )}
      </div>
    </section>
  );
}
