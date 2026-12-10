import Image from "next/image";
import Link from "next/link";
import { SERVICES, type RoofingService } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ProjectCard } from "@/components/ProjectCard";
import { CTASection } from "@/components/CTASection";
import { PhoneLink } from "@/components/PhoneLink";
import { TrackedLink } from "@/components/TrackedLink";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";
import { ArrowRightIcon } from "@/components/Icons";
import {
  buildFAQSchema,
  buildServiceSchema,
  StructuredData,
} from "@/components/StructuredData";
import { ServicePageTracker } from "@/components/ServicePageTracker";

interface ServicePageTemplateProps {
  service: RoofingService;
}

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const relatedServices = SERVICES.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const matchingProjects = PROJECTS.filter((p) =>
    service.relatedProjectCategories.includes(p.category)
  ).slice(0, 3);
  const displayProjects =
    matchingProjects.length > 0 ? matchingProjects : PROJECTS.slice(0, 2);

  return (
    <>
      <ServicePageTracker
        serviceSlug={service.slug}
        serviceTitle={service.shortTitle}
      />
      <StructuredData
        data={buildServiceSchema({
          name: service.title,
          description: service.seoDescription,
          path: service.href,
        })}
      />
      <StructuredData data={buildFAQSchema(service.faqs)} />

      {/* 1. Breadcrumb Navigation */}
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Roofing Services", path: "/#services" },
          { name: service.shortTitle, path: service.href },
        ]}
      />

      {/* 2 & 3. Service Hero with Image & Clear Headline */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E6EA] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                {service.heroEyebrow}
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#172A3A] leading-[1.1]">
              {service.heroHeadline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#525D66] leading-relaxed max-w-xl">
              {service.heroSubcopy}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <TrackedLink
                href={`/contact/?service=${encodeURIComponent(service.shortTitle)}#quote-form`}
                placement="service_hero"
                label="Request a Quote"
                serviceCategory={service.slug}
                className="inline-flex items-center justify-center gap-2 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowRightIcon className="w-4 h-4" />
              </TrackedLink>
              <WhatsAppActionLink
                context={service.whatsappContext}
                placement="service_hero"
                label="WhatsApp Us"
                className="inline-flex items-center justify-center gap-2 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] bg-[#243B50] border border-[#E2E6EA] rounded-sm overflow-hidden">
              <Image
                src={service.heroImage}
                alt={service.heroImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {service.imagePlaceholderLabel && (
                <span className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#172A3A]/85 text-[#E2E8F0] text-[11px] rounded-sm">
                  {service.imagePlaceholderLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Introduction & Quick Contact Sidebar */}
      <section className="bg-[#FFFFFF] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-8">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              {service.introHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base text-[#252B30] leading-relaxed max-w-[68ch]">
              {service.introParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm p-6 sticky top-24">
              <h3 className="font-heading font-bold text-lg text-[#172A3A]">
                Need advice on {service.shortTitle.toLowerCase()}?
              </h3>
              <p className="mt-2 text-sm text-[#525D66] leading-relaxed">
                Send your postcode and safe ground-level photos on WhatsApp, or book an assessment through our quote form.
              </p>
              <div className="mt-5 space-y-2.5">
                <TrackedLink
                  href={`/contact/?service=${encodeURIComponent(service.shortTitle)}#quote-form`}
                  placement="service_sidebar"
                  label="Request a Written Quote"
                  serviceCategory={service.slug}
                  className="w-full inline-flex items-center justify-center bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm py-3 rounded-sm transition-colors"
                >
                  Request a Written Quote
                </TrackedLink>
                <WhatsAppActionLink
                  context={service.whatsappContext}
                  placement="service_sidebar"
                  label="Send Photos on WhatsApp"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-sm py-3 rounded-sm transition-colors cursor-pointer"
                />
                <PhoneLink
                  placement="service_sidebar"
                  unconfirmedFallbackText="Speak to Our Team"
                  className="w-full inline-flex items-center justify-center gap-2 border border-[#172A3A] text-[#172A3A] hover:bg-[#172A3A] hover:text-[#FFFFFF] font-semibold text-sm py-3 rounded-sm transition-colors"
                />
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 5. Common Customer Problems */}
      <section className="bg-[#F4F5F6] border-y border-[#E2E6EA] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Common Issues
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              Problems We Commonly Resolve
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.commonProblems.map((problem, idx) => (
              <div
                key={problem.title}
                className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6"
              >
                <span className="text-xs font-semibold text-[#C38F2E]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading font-semibold text-lg text-[#172A3A] mt-1.5">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm text-[#525D66] leading-relaxed">
                  {problem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. Work Involved & Materials/Options */}
      <section className="bg-[#FFFFFF] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              {service.workHeading}
            </h2>
            <div className="mt-5 space-y-4 text-base text-[#252B30] leading-relaxed">
              {service.workParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A]">
              {service.materialsHeading}
            </h2>
            <div className="mt-5 divide-y divide-[#E2E6EA] border-y border-[#E2E6EA]">
              {service.materials.map((mat) => (
                <div key={mat.name} className="py-4">
                  <h3 className="font-heading font-semibold text-base text-[#172A3A]">
                    {mat.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#525D66] leading-relaxed">
                    {mat.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Company Process */}
      <section className="bg-[#172A3A] text-[#FFFFFF] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2.5 mb-2">
            <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              How It Works
            </span>
          </div>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#FFFFFF] mb-10">
            Our {service.shortTitle} Process
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.processSteps.map((step) => (
              <div key={step.step} className="border-t border-[#FFFFFF]/20 pt-5">
                <span className="font-heading font-bold text-2xl text-[#D9A441]">
                  {step.step}
                </span>
                <h3 className="font-heading font-semibold text-lg mt-2 text-[#FFFFFF]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Relevant Project Photographs */}
      <section className="bg-[#FFFFFF] py-14 lg:py-18 border-b border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Portfolio Examples
              </span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A] mt-1">
                Relevant Roofing Work
              </h2>
            </div>
            <Link
              href="/our-work/"
              className="text-sm font-semibold text-[#172A3A] border-b border-[#D9A441] pb-0.5"
            >
              View all projects &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Service-Specific FAQs */}
      <section className="bg-[#F4F5F6] border-b border-[#E2E6EA] py-14 lg:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A] mb-6">
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {/* 11. Internal Links to Related Services */}
      <section className="bg-[#FFFFFF] py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#172A3A] mb-6">
            Related Roofing Services in Leeds
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={rel.href}
                className="p-5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm hover:border-[#172A3A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-heading font-semibold text-base text-[#172A3A]">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#525D66]">
                    {rel.navSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#172A3A]">
                  <span>Explore {rel.shortTitle}</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12 & 13. Quote CTA + WhatsApp CTA */}
      <CTASection
        heading={`Request a Quotation for ${service.shortTitle}`}
        description="Speak with our Leeds roofing team by telephone, WhatsApp, or online enquiry form."
        whatsappContext={service.whatsappContext}
      />
    </>
  );
}
