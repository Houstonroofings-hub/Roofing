import { getDisplayName } from "@/config/business";
import { PROJECTS } from "@/data/projects";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { CTASection } from "@/components/CTASection";

export const metadata = buildPageMetadata({
  title: `Our Work & Roofing Projects | ${getDisplayName()}`,
  description:
    "Browse residential roofing projects across Mirfield, Cleckheaton, Brighouse, Heckmondwike, Liversedge, and Leeds including slate re-roofs, chimney leadwork, and flat roofing.",
  path: "/our-work/",
});

export default function OurWorkPage() {
  const hasPlaceholders = PROJECTS.some((p) => p.isPlaceholder);

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work/" },
        ]}
      />

      <section className="bg-[#FFFFFF] py-14 lg:py-18 border-b border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Project Portfolio
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#172A3A]">
              Our Roofing Work Across West Yorkshire
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#525D66] leading-relaxed">
              Every project page is structured to document the initial roof issue, scope of work, materials installed, and photographic proof.
            </p>
          </div>

          {hasPlaceholders && (
            <div
              role="note"
              className="mt-8 p-4 bg-[#F4F5F6] border-l-4 border-[#D9A441] text-xs sm:text-sm text-[#252B30] max-w-3xl"
            >
              <strong className="font-semibold text-[#172A3A]">
                Development Placeholder Notice:
              </strong>{" "}
              Sample project entries below demonstrate the portfolio layout and detail views during development. Replace them with verified completed project records and genuine company photographs in{" "}
              <code>src/data/projects.ts</code> prior to launch.
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#F4F5F6] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PortfolioGallery projects={PROJECTS} />
        </div>
      </section>

      <CTASection whatsappContext="our-work" />
    </>
  );
}
