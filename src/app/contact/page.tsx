import { Suspense } from "react";
import Link from "next/link";
import { business, getDisplayName } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { PhoneLink } from "@/components/PhoneLink";
import {
  getConfiguredOnlineProfiles,
  SocialPresenceLinks,
} from "@/components/SocialPresenceLinks";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

export const metadata = buildPageMetadata({
  title: `Contact & Request a Roofing Quote | ${getDisplayName()}`,
  description:
    "Contact our roofing team by telephone, WhatsApp, or online quote enquiry form across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.",
  path: "/contact/",
});

export default function ContactPage() {
  const onlineProfiles = getConfiguredOnlineProfiles(true);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" },
        ]}
      />

      <section className="bg-[#172A3A] text-[#FFFFFF] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              Get in Touch
            </span>
          </div>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#FFFFFF]">
            Discuss Your Roofing Requirements
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            Call us, send photos directly via WhatsApp, or complete the quote enquiry form below and our team will advise on next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F5F6] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-heading font-bold text-xl text-[#172A3A]">
                  Direct Contact Channels
                </h2>
                <p className="mt-1.5 text-sm text-[#525D66]">
                  Speak directly with{" "}
                  <strong className="text-[#172A3A]">
                    {business.contactName || "our team"}
                  </strong>{" "}
                  and include your postcode (WF14, WF15, WF16, BD19, HD6, or LS) and roofing issue.
                </p>
              </div>

              <div className="border-t border-[#E2E6EA] pt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                  Telephone
                </span>
                <div className="mt-1.5">
                  <PhoneLink
                    placement="contact_page"
                    unconfirmedFallbackText="Telephone number pending confirmation in business.ts"
                    className="inline-flex items-center gap-2 text-base font-semibold text-[#172A3A] hover:underline"
                  />
                </div>
              </div>

              <div className="border-t border-[#E2E6EA] pt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                  WhatsApp (Send Photos Directly)
                </span>
                <p className="mt-1 text-xs text-[#525D66] leading-relaxed">
                  Taking a clear ground-level photo of slipped tiles, guttering, or flashing often helps us advise faster.
                </p>
                <div className="mt-3">
                  <WhatsAppActionLink
                    context="contact"
                    placement="contact_page"
                    label="Chat & Send Photos on WhatsApp"
                    className="inline-flex items-center gap-2 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-sm px-5 py-3 rounded-sm transition-colors cursor-pointer"
                  />
                </div>
              </div>

              <div className="border-t border-[#E2E6EA] pt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                  Business Email
                </span>
                {business.email ? (
                  <a
                    href={`mailto:${business.email}`}
                    className="mt-1.5 inline-block text-sm font-semibold text-[#172A3A] underline underline-offset-4"
                  >
                    {business.email}
                  </a>
                ) : (
                  <p className="mt-1.5 text-sm text-[#525D66]">
                    Pending confirmation in <code>src/config/business.ts</code>
                  </p>
                )}
              </div>

              {business.openingHours.length > 0 && (
                <div className="border-t border-[#E2E6EA] pt-5">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                    Business Hours
                  </span>
                  <dl className="mt-2 space-y-1 text-sm text-[#252B30]">
                    {business.openingHours.map((row) => (
                      <div key={row.day} className="flex justify-between gap-4">
                        <dt className="font-medium">{row.day}</dt>
                        <dd className="text-[#525D66]">{row.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {business.address && (
                <div className="border-t border-[#E2E6EA] pt-5">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                    Confirmed Business Address
                  </span>
                  <p className="mt-1.5 text-sm text-[#252B30]">
                    {business.address}
                  </p>
                </div>
              )}

              <div className="border-t border-[#E2E6EA] pt-5">
                <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66]">
                  Service Coverage
                </span>
                <p className="mt-1.5 text-sm text-[#525D66] leading-relaxed">
                  Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.{" "}
                  <Link
                    href="/areas-we-cover/"
                    className="text-[#172A3A] font-semibold underline"
                  >
                    View full coverage list &rarr;
                  </Link>
                </p>
              </div>

              {onlineProfiles.length > 0 && (
                <div className="border-t border-[#E2E6EA] pt-5">
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66] mb-2.5">
                    Google Business &amp; Social Profiles
                  </span>
                  <SocialPresenceLinks variant="light" includeGoogle={true} />
                </div>
              )}
            </div>
          </div>

          {/* Quote Form Column */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-8 text-sm text-[#525D66]">
                  Loading quotation form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
