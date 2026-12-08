import Image from "next/image";
import Link from "next/link";
import { business, getDisplayName } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrustStrip } from "@/components/TrustStrip";
import {
  getConfiguredOnlineProfiles,
  SocialPresenceLinks,
} from "@/components/SocialPresenceLinks";
import { CTASection } from "@/components/CTASection";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: `About Us | ${getDisplayName()}`,
  description:
    "Houston Roofing is an independent roofing company founded by Jordan Houston (Level 2 NVQ Roofing, 10+ years experience, £2M Public Liability Insurance) based around Liversedge, Mirfield, and Heckmondwike.",
  path: "/about-us/",
});

const SERVICE_CAPABILITIES = [
  { name: "Full roof replacements & new roof installations", href: "/new-roofs-leeds/" },
  { name: "Roof repairs & maintenance", href: "/roof-repairs-leeds/" },
  { name: "Slate & tile roofing", href: "/new-roofs-leeds/" },
  { name: "Yorkshire stone roofing", href: "/new-roofs-leeds/" },
  { name: "Flat roofing systems", href: "/flat-roofing-leeds/" },
  { name: "Chimney repairs & repointing", href: "/chimney-repairs-leeds/" },
  { name: "Ridge & verge repointing", href: "/roof-repairs-leeds/" },
  { name: "Leadwork & flashing", href: "/chimney-repairs-leeds/" },
  { name: "Dry ridge & dry verge systems", href: "/new-roofs-leeds/" },
  { name: "Fascias, soffits & guttering", href: "/fascias-soffits-guttering-leeds/" },
  { name: "Velux window installations", href: "/new-roofs-leeds/" },
  { name: "Emergency roof repairs", href: "/emergency-roof-repairs-leeds/" },
  { name: "Roof inspections & leak detection", href: "/roof-repairs-leeds/" },
];

const WORKING_STANDARDS = [
  {
    title: "Honest diagnosis before quoting",
    detail:
      "We explain clearly what is worn or damaged and never recommend a complete new roof where targeted repairs will solve the issue safely.",
  },
  {
    title: "Materials suited to West Yorkshire housing",
    detail:
      "From Yorkshire stone terraces and Victorian slate roofs in Mirfield, Cleckheaton, and Brighouse to modern flat extensions across Leeds, we specify materials suited to local exposure.",
  },
  {
    title: "Clear written scope",
    detail:
      "Every quotation sets out what work is included, access arrangements, waste disposal, and expected timescales before work is booked.",
  },
  {
    title: "Tidy, respectful site standards",
    detail:
      "We protect gardens, paths, and neighbouring boundaries as much as practical and clear old roofing waste cleanly on completion.",
  },
];

export default function AboutUsPage() {
  const onlineProfiles = getConfiguredOnlineProfiles(true);
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about-us/" },
        ]}
      />

      {/* Intro Band */}
      <section className="bg-[#FFFFFF] py-14 lg:py-20 border-b border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                About Our Company
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#172A3A] leading-[1.1]">
              Independent Roofing Craftsmanship Led by Jordan Houston
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#525D66] leading-relaxed max-w-[65ch]">
              Houston Roofing is an independent, locally owned roofing company founded by Jordan Houston, a qualified roofer with over 10 years of hands-on industry experience, a Level 2 NVQ qualification in Roofing, and £2 million Public Liability Insurance.
            </p>
            <p className="mt-4 text-base text-[#252B30] leading-relaxed max-w-[65ch]">
              Based around Liversedge, Mirfield, and Heckmondwike in West Yorkshire, we are committed to providing reliable, professional, and long-lasting roofing work at competitive prices—from minor roof repairs and leak detection to complete slate, tile, and Yorkshire stone roof replacements.
            </p>
            <p className="mt-4 text-base text-[#252B30] leading-relaxed max-w-[65ch]">
              Our goal is simple: build a trusted local reputation across West Yorkshire through exceptional workmanship, honest advice, transparent written pricing, and pride in every finish.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact/#quote-form"
                className="inline-flex items-center gap-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/our-work/"
                className="inline-flex items-center gap-2 border border-[#172A3A] text-[#172A3A] hover:bg-[#172A3A] hover:text-[#FFFFFF] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <span>View Our Work</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#E2E6EA] rounded-sm overflow-hidden bg-[#F4F5F6]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/placeholders/hero-leeds-roof.jpg"
                  alt="Residential pitched slate roof on a Yorkshire brick and stone home"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="px-4 py-2.5 border-t border-[#E2E6EA] text-[11px] text-[#525D66]">
                Natural slate &amp; ridge roofline architecture
              </div>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Working Standards */}
      <section className="bg-[#F4F5F6] py-16 lg:py-20 border-b border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
              Values &amp; Working Standards
            </span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A] mt-2">
              How We Approach Every Roofing Project
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORKING_STANDARDS.map((item) => (
              <div
                key={item.title}
                className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6"
              >
                <h3 className="font-heading font-semibold text-lg text-[#172A3A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#525D66] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Services List & Verified Credentials */}
      <section className="bg-[#FFFFFF] py-14 lg:py-18">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              Our Roofing Services
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525D66]">
              Practical residential and commercial roofing solutions delivered without compromising on quality.
            </p>
            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SERVICE_CAPABILITIES.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="flex items-center justify-between gap-2 px-4 py-3 bg-[#F4F5F6] hover:bg-[#172A3A] text-[#172A3A] hover:text-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-sm font-medium transition-colors"
                  >
                    <span>{service.name}</span>
                    <ArrowRightIcon className="w-4 h-4 shrink-0 text-[#D9A441]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-8 border-t border-[#E2E6EA]">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              Experience, Qualifications &amp; Credentials
            </h2>
          {business.credentials.length > 0 || business.accreditations.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {business.credentials.map((c) => (
                <div
                  key={c.label}
                  className="p-5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm"
                >
                  <strong className="block font-heading text-base text-[#172A3A]">
                    {c.label}
                  </strong>
                  <p className="mt-1 text-sm text-[#525D66]">{c.detail}</p>
                </div>
              ))}
              {business.accreditations.map((a) => (
                <div
                  key={a.name}
                  className="p-5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm"
                >
                  <strong className="block font-heading text-base text-[#172A3A]">
                    {a.name}
                  </strong>
                  {a.referenceNumber && (
                    <p className="mt-1 text-sm text-[#525D66]">
                      Membership ref: {a.referenceNumber}
                    </p>
                  )}
                  {a.verificationUrl && (
                    <a
                      href={a.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs font-semibold text-[#172A3A] underline"
                    >
                      Verify on official register &rarr;
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 p-6 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm text-sm text-[#525D66] leading-relaxed">
              Verified public liability insurance limits, trade qualifications, and membership numbers will appear here once confirmed in{" "}
              <code>src/config/business.ts</code>. No unverified claims are published on this site.
            </div>
          )}

          {onlineProfiles.length > 0 && (
            <div className="mt-8 p-6 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-heading font-semibold text-base text-[#172A3A]">
                  Verified Google Business &amp; Social Presence
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#525D66]">
                  View customer feedback and recent updates on our official profiles.
                </p>
              </div>
              <SocialPresenceLinks variant="light" includeGoogle={true} />
            </div>
          )}
          </div>
        </div>
      </section>

      <CTASection whatsappContext="about" />
    </>
  );
}
