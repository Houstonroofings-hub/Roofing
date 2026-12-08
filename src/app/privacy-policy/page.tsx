import Link from "next/link";
import { business, getDisplayName } from "@/config/business";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildPageMetadata({
  title: `Privacy Policy | ${getDisplayName()}`,
  description:
    "How we handle personal data submitted through our roofing quotation form, telephone, WhatsApp, and website analytics.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  const companyName = getDisplayName();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy/" },
        ]}
      />

      <article className="bg-[#FFFFFF] py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm sm:text-base text-[#252B30] leading-relaxed">
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-[#172A3A]">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#525D66]">
            Applies to {companyName} ({business.website}) — aligned with UK GDPR and the Data Protection Act 2018.
          </p>

          <section className="space-y-2 pt-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a roofing quotation enquiry via our online form, we collect only the details needed to assess and respond to your request: your full name, telephone number, optional email address, property postcode, selected service, issue description, and any optional roof photograph you choose to attach.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              2. How Your Enquiry Data Is Processed
            </h2>
            <p>
              In our current WhatsApp-first enquiry workflow, the online quote form validates and formats your details directly in your browser so you can send them via WhatsApp to our business number without storing enquiry submissions in a website database. Where server-side email enquiry delivery is enabled, submissions are validated and forwarded solely to our business email inbox to respond to your enquiry or prepare a quotation. We never sell, rent, or pass your contact details to third-party lead brokers or marketing directories.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              3. WhatsApp Enquiries
            </h2>
            <p>
              If you choose to contact us via WhatsApp using the site&apos;s click-to-chat links, your message and any photographs you send are handled within WhatsApp in accordance with WhatsApp&apos;s privacy terms. Clicking a WhatsApp link does not automatically transmit any form data to us until you send your message inside WhatsApp.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              4. Website Analytics
            </h2>
            <p>
              Non-essential analytics (Google Analytics 4, where configured) are loaded only after you actively select &ldquo;Accept Analytics&rdquo; in our cookie consent banner. You can change or withdraw your consent at any time via the Cookie Preferences link in the footer or on our{" "}
              <Link href="/cookie-policy/" className="text-[#172A3A] underline">
                Cookie Policy
              </Link>{" "}
              page.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-heading font-bold text-xl text-[#172A3A]">
              5. Data Retention &amp; Your Rights
            </h2>
            <p>
              Enquiry records are retained only as long as reasonably necessary to provide quotations, complete agreed roofing work, or meet statutory warranty and accounting obligations. Under UK GDPR you have the right to request access to, correction of, or deletion of personal data we hold about you.
            </p>
            <p>
              {business.email
                ? `To exercise your data rights, please email ${business.email}.`
                : "Once confirmed business contact details are configured in src/config/business.ts, data-rights enquiries can be directed via the Contact page."}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
