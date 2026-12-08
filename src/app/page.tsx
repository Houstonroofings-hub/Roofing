import Image from "next/image";
import Link from "next/link";
import { business, getDisplayName } from "@/config/business";
import { SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { HOMEPAGE_FAQS } from "@/data/faqs";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ServiceCard } from "@/components/ServiceCard";
import { ProjectCard } from "@/components/ProjectCard";
import { ReviewSection } from "@/components/ReviewSection";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTASection } from "@/components/CTASection";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";
import { ArrowRightIcon } from "@/components/Icons";
import { buildFAQSchema, StructuredData } from "@/components/StructuredData";

export const metadata = buildPageMetadata({
  title: `${getDisplayName()} | Roofers in Mirfield, Cleckheaton, Brighouse & Leeds`,
  description:
    "From roof repairs and chimney leadwork to new roof installations, reliable roofing support across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.",
  path: "/",
});

const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Local Kirklees, Calderdale & Leeds Knowledge",
    description:
      "Familiarity with Yorkshire stone terraces, Victorian Welsh slate roofs, post-war concrete tiles, and extensions across Mirfield, Cleckheaton, Heckmondwike, Brighouse, and Leeds.",
  },
  {
    number: "02",
    title: "Honest, Assessment-First Advice",
    description:
      "If a targeted slate, tile, or lead flashing repair will solve a leak reliably, we recommend the repair rather than pushing a full replacement.",
  },
  {
    number: "03",
    title: "Clear Written Quotations",
    description:
      "Every quotation explains the agreed scope of work, materials, access arrangements, and waste clearance plainly in writing before work begins.",
  },
  {
    number: "04",
    title: "Direct Telephone & WhatsApp Communication",
    description:
      "Speak directly with our team or share safe ground-level roof photos via WhatsApp for faster initial guidance.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Get in Touch",
    description:
      "Call us, complete our online quote form, or send a quick message and roof photos on WhatsApp.",
  },
  {
    step: "02",
    title: "Discuss Your Requirements",
    description:
      "Tell us what you have noticed—such as a leak, slipped tiles, or a planned replacement—so we can advise clearly.",
  },
  {
    step: "03",
    title: "Assessment & Quotation",
    description:
      "We arrange a roof inspection where required and prepare a clear, itemised written quotation.",
  },
  {
    step: "04",
    title: "Agree Work & Schedule",
    description:
      "Once you are happy to proceed, we confirm start dates, carry out the work tidily, and walk you through completion.",
  },
];

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <>
      <StructuredData data={buildFAQSchema(HOMEPAGE_FAQS)} />

      {/* Section 2: Hero */}
      <Hero
        eyebrow="Mirfield · Liversedge · Heckmondwike · Cleckheaton · Brighouse · Leeds"
        headline="Reliable Roofing Services Across Mirfield, Brighouse & Leeds"
        supportingText="Focused local support for roof repairs, chimney leadwork, flat roofing, and full re-roofs across Spen Valley, Calderdale, and Leeds."
        imageSrc="/images/placeholders/hero-leeds-roof.jpg"
        imageAlt="Yorkshire brick and stone residential property with charcoal slate roof"
      />

      {/* Section 3: Trust Indicators (Verified Only) */}
      <TrustStrip />

      {/* Section 4: Introduction */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Local Roofing Expertise
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A] leading-tight">
              Experienced, Qualified Roofing Led by Jordan Houston
            </h2>
            <p className="mt-5 text-base text-[#252B30] leading-relaxed max-w-[65ch]">
              Houston Roofing is an independent, locally owned roofing company founded by Jordan Houston, a qualified roofer with over 10 years of hands-on industry experience, a Level 2 NVQ qualification in Roofing, and £2 million Public Liability Insurance. Based around Liversedge, Mirfield, and Heckmondwike, we handle everything from leak detection and ridge repointing to complete slate, tile, and Yorkshire stone roof replacements.
            </p>
            <p className="mt-4 text-base text-[#252B30] leading-relaxed max-w-[65ch]">
              We work with homeowners, landlords, and commercial property owners across West Yorkshire—offering honest advice, competitive written pricing, and tidy workmanship without pushy sales tactics.
            </p>
            <div className="mt-7">
              <Link
                href="/about-us/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A] border-b border-[#D9A441] pb-1 hover:text-[#243B50]"
              >
                <span>About our team &amp; standards</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#E2E6EA] rounded-sm overflow-hidden bg-[#F4F5F6]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/placeholders/craft-leadwork-slate.jpg"
                  alt="Stepped lead flashing against Yorkshire stone chimney and natural slate roof tiles"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="px-4 py-2.5 border-t border-[#E2E6EA] text-[11px] text-[#525D66]">
                <span>Natural slate &amp; stepped leadwork detail</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Roofing Services */}
      <section
        id="services"
        className="bg-[#F4F5F6] border-y border-[#E2E6EA] py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                  Our Roofing Services
                </span>
              </div>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A]">
                Complete Residential Roofing Services
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#525D66] max-w-md">
              Explore each dedicated service page for common faults, materials, and what our work involves.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Why Choose Us
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A] leading-tight">
              A Practical, Transparent Approach From First Call to Finish
            </h2>
            <p className="mt-4 text-base text-[#525D66] leading-relaxed">
              We build trust through clear communication, tidy site standards, and written quotations rather than inflated marketing claims.
            </p>
            <div className="mt-7">
              <Link
                href="/contact/#quote-form"
                className="inline-flex items-center gap-2 bg-[#172A3A] hover:bg-[#243B50] text-[#FFFFFF] font-semibold text-sm px-6 py-3 rounded-sm transition-colors"
              >
                <span>Request a Written Quote</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#E2E6EA] border-y border-[#E2E6EA]">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div key={item.number} className="py-6 flex items-start gap-5">
                <span className="font-heading font-bold text-lg text-[#C38F2E] shrink-0">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading font-semibold text-lg text-[#172A3A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-[#525D66] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Featured Projects */}
      <section className="bg-[#F4F5F6] border-y border-[#E2E6EA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2.5 mb-2">
                <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                  Portfolio Showcase
                </span>
              </div>
              <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A]">
                Featured Roofing Projects
              </h2>
            </div>

            <Link
              href="/our-work/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A] border-b border-[#D9A441] pb-0.5"
            >
              <span>View all projects</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: How It Works */}
      <section className="bg-[#172A3A] text-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
                How It Works
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#FFFFFF]">
              Four Clear Steps to Getting Your Roof Sorted
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="border-t border-[#FFFFFF]/20 pt-5">
                <span className="font-heading font-bold text-2xl text-[#D9A441]">
                  {item.step}
                </span>
                <h3 className="font-heading font-semibold text-lg text-[#FFFFFF] mt-2">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Customer Reviews (Verified Only / Neutral Placeholder) */}
      <ReviewSection />

      {/* Section 10: Areas We Cover */}
      <section className="bg-[#F4F5F6] border-b border-[#E2E6EA] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Service Coverage
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              Focused Coverage Across Mirfield, Cleckheaton, Brighouse &amp; Leeds
            </h2>
            <p className="mt-3 text-base text-[#525D66] leading-relaxed">
              Based around Liversedge, Mirfield, and Heckmondwike, we serve Cleckheaton, Gomersal, Brighouse, Dewsbury, Huddersfield, Halifax, Leeds, and surrounding West Yorkshire villages.
            </p>
            <div className="mt-6">
              <Link
                href="/areas-we-cover/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A] border-b border-[#D9A441] pb-0.5"
              >
                <span>View full Areas We Cover page</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#525D66] mb-3">
                Priority Towns &amp; West Yorkshire Coverage
              </p>
              <ul className="flex flex-wrap gap-2">
                {business.serviceAreas.map((area) => (
                  <li
                    key={area}
                    className="px-3 py-1.5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm text-xs sm:text-sm font-medium text-[#172A3A]"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: FAQs */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Common Questions
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#525D66] leading-relaxed">
              Practical answers about roof repairs, new roofs, WhatsApp photo enquiries, and flat roofing across Mirfield, Cleckheaton, Brighouse, and Leeds.
            </p>
            <div className="mt-6">
              <WhatsAppActionLink
                context="home"
                placement="faq_sidebar"
                label="Ask a question on WhatsApp"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B8755] hover:underline underline-offset-4 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <FAQAccordion items={HOMEPAGE_FAQS} />
          </div>
        </div>
      </section>

      {/* Section 12: Final CTA */}
      <CTASection whatsappContext="home" />
    </>
  );
}
