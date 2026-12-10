import Link from "next/link";
import { getDisplayName } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Cookie Policy | ${getDisplayName()}`,
  description:
    "Details of essential browser storage and consent-controlled Google Analytics 4 cookies used on this website.",
  path: "/cookie-policy/",
});

export default function CookiePolicyPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookie-policy/" },
        ]}
      />

      <article className="bg-[#FFFFFF] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#252B30] leading-relaxed">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#172A3A]">
            Cookie Policy
          </h1>
          <p>
            This Cookie Policy explains the minimal storage and cookies used on the {getDisplayName()} website in accordance with the UK Privacy and Electronic Communications Regulations (PECR).
          </p>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              1. Essential Preference Storage
            </h2>
            <p>
              We store your cookie consent choice locally in your browser (key:{" "}
              <code className="break-all">leeds_roofing_cookie_consent_v1</code>) so the site remembers whether you accepted or declined optional analytics. This storage does not track you across other websites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              2. Cookie-Free Website Traffic Measurement (Cloudflare Web Analytics)
            </h2>
            <p>
              We use Cloudflare Web Analytics to understand aggregate page visits, load performance, and referring sources without setting cookies, storing persistent identifiers, or tracking individual visitors across websites.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              3. Optional Analytics Cookies (Google Analytics 4)
            </h2>
            <p>
              When configured via <code className="break-all">NEXT_PUBLIC_GA_MEASUREMENT_ID</code> and only if you choose &ldquo;Accept Analytics&rdquo;, Google Analytics 4 may set cookies (such as <code>_ga</code>) to measure page visits and engagement events including WhatsApp clicks, phone clicks, and quote form submissions.
            </p>
            <p>
              If you choose &ldquo;Essential Only&rdquo; or close without accepting, Google Analytics scripts are not loaded and no analytics cookies are set.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              4. Managing Your Preferences
            </h2>
            <p>
              You can update your choice at any time using the &ldquo;Cookie Preferences&rdquo; link in the website footer, or clear site data in your browser settings. For more detail on how enquiry data is handled, see our{" "}
              <Link href="/privacy-policy/" className="text-[#172A3A] underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
