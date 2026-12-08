import { business } from "@/config/business";

const STAGE1_DEFAULT_FACTS = [
  {
    label: "Mirfield, Brighouse & Leeds",
    detail: "Serving Spen Valley, Kirklees & Leeds",
  },
  {
    label: "Repair-First Advice",
    detail: "Targeted repairs where practical",
  },
  {
    label: "Written Quotations",
    detail: "Clear scope agreed before work starts",
  },
  {
    label: "WhatsApp Photo Quotes",
    detail: "Send roof photos for faster guidance",
  },
];

export function TrustStrip() {
  const hasConfirmedCredentials =
    business.credentials.length > 0 || business.accreditations.length > 0;

  if (!hasConfirmedCredentials) {
    return (
      <section
        aria-label="Service commitments"
        className="bg-[#243B50] text-[#FFFFFF] border-t border-[#FFFFFF]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
          {STAGE1_DEFAULT_FACTS.map((item) => (
            <div key={item.label} className="flex items-start gap-2.5">
              <span className="w-1.5 h-4 bg-[#D9A441] mt-0.5 shrink-0" />
              <div>
                <strong className="block font-semibold">{item.label}</strong>
                <span className="text-[#CBD5E1] text-xs">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Verified company credentials"
      className="bg-[#243B50] text-[#FFFFFF] border-t border-[#FFFFFF]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs sm:text-sm">
        {business.credentials.map((item) => (
          <div key={item.label} className="flex items-start gap-2.5">
            <span className="w-1.5 h-4 bg-[#D9A441] mt-0.5 shrink-0" />
            <div>
              <strong className="block font-semibold">{item.label}</strong>
              <span className="text-[#CBD5E1] text-xs">{item.detail}</span>
            </div>
          </div>
        ))}
        {business.accreditations.map((acc) => (
          <div key={acc.name} className="flex items-start gap-2.5">
            <span className="w-1.5 h-4 bg-[#D9A441] mt-0.5 shrink-0" />
            <div>
              <strong className="block font-semibold">{acc.name}</strong>
              {acc.verificationUrl ? (
                <a
                  href={acc.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D9A441] text-xs underline underline-offset-2"
                >
                  Verify membership{acc.referenceNumber ? ` (${acc.referenceNumber})` : ""}
                </a>
              ) : (
                acc.referenceNumber && (
                  <span className="text-[#CBD5E1] text-xs">
                    Ref: {acc.referenceNumber}
                  </span>
                )
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
