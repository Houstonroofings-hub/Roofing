import Link from "next/link";
import { business, getDisplayName } from "@/config/business";
import { SERVICES } from "@/data/services";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { ArrowRightIcon } from "@/components/Icons";

export const metadata = buildPageMetadata({
  title: `Areas We Cover: Liversedge, Mirfield, Heckmondwike & West Yorkshire | ${getDisplayName()}`,
  description:
    "Based around Liversedge, Mirfield, and Heckmondwike, covering Cleckheaton, Gomersal, Brighouse, Dewsbury, Huddersfield, Halifax, Leeds, and surrounding West Yorkshire villages.",
  path: "/areas-we-cover/",
});

export default function AreasWeCoverPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Areas We Cover", path: "/areas-we-cover/" },
        ]}
      />

      <section className="bg-[#FFFFFF] py-14 lg:py-20 border-b border-[#E2E6EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                West Yorkshire Coverage
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl sm:text-5xl text-[#172A3A] leading-[1.1]">
              Based in Liversedge, Mirfield &amp; Heckmondwike — Serving West Yorkshire
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#525D66] leading-relaxed max-w-[65ch]">
              Houston Roofing operates from the heart of the Spen Valley corridor, allowing fast response times for roof inspections, repairs, and full installations across Kirklees, Calderdale, Wakefield, and Leeds without long city-centre delays.
            </p>
            <p className="mt-4 text-base text-[#252B30] leading-relaxed max-w-[65ch]">
              Whether your property is a Yorkshire stone terrace, Victorian slate house, semi-detached family home, or flat extension roof, you receive the same honest advice, written pricing, and direct contact with Jordan Houston.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {business.areaClusters.map((cluster) => (
              <div
                key={cluster.region}
                className="bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <h2 className="font-heading font-bold text-xl text-[#172A3A]">
                    {cluster.region}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#525D66]">
                    {cluster.baseSummary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cluster.areas.map((area) => (
                      <li
                        key={`${cluster.region}-${area}`}
                        className="px-3 py-1.5 bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-xs sm:text-sm font-medium text-[#172A3A]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#252B30]">
              Based in a surrounding village not listed above? Send your postcode via WhatsApp or our enquiry form and we will confirm availability straight away.
            </p>
            <Link
              href="/contact/#quote-form"
              className="inline-flex items-center justify-center gap-2 shrink-0 bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-xs sm:text-sm px-5 py-3 rounded-sm transition-colors"
            >
              <span>Check Availability &amp; Quote</span>
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F5F6] py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#172A3A] mb-8">
            Roofing Services Available Across Our Coverage Area
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={service.href}
                className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6 hover:border-[#172A3A] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-heading font-semibold text-lg text-[#172A3A]">
                    {service.shortTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#525D66] leading-relaxed">
                    {service.cardSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#172A3A]">
                  <span>View {service.shortTitle}</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection whatsappContext="areas-we-cover" />
    </>
  );
}
