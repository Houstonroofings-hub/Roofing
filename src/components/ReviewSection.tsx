import { business } from "@/config/business";
import { GoogleIcon, StarIcon } from "@/components/Icons";
import {
  getConfiguredOnlineProfiles,
  SocialPresenceLinks,
} from "@/components/SocialPresenceLinks";

export function ReviewSection() {
  const verifiedReviews = business.reviews;
  const onlineProfiles = getConfiguredOnlineProfiles(true);

  // Never render fabricated reviews or empty placeholder boxes when neither
  // verified reviews nor verified Google/social links are configured yet.
  if (verifiedReviews.length === 0 && onlineProfiles.length === 0) {
    return null;
  }

  const averageRating =
    verifiedReviews.length > 0
      ? (
          verifiedReviews.reduce((sum, r) => sum + r.rating, 0) /
          verifiedReviews.length
        ).toFixed(1)
      : null;

  return (
    <section className="bg-[#FFFFFF] py-16 lg:py-20 border-b border-[#E2E6EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="w-6 h-[2px] bg-[#D9A441]" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525D66]">
                Verified Reputation &amp; Profiles
              </span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-4xl text-[#172A3A]">
              {verifiedReviews.length > 0
                ? "Feedback From Local Homeowners"
                : "Verified Google & Social Profiles"}
            </h2>
            {averageRating && (
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#172A3A]">
                <span className="inline-flex items-center gap-0.5 text-[#D9A441]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <StarIcon key={idx} className="w-4 h-4" />
                  ))}
                </span>
                <span>
                  {averageRating} / 5 across {verifiedReviews.length} verified{" "}
                  {verifiedReviews.length === 1 ? "review" : "reviews"}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {business.googleBusinessProfile && (
              <a
                href={business.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 bg-[#172A3A] hover:bg-[#243B50] text-[#FFFFFF] text-xs font-semibold rounded-sm transition-colors"
              >
                <GoogleIcon className="w-4 h-4 text-[#D9A441]" />
                <span>Read Reviews on Google</span>
              </a>
            )}
            <SocialPresenceLinks variant="light" includeGoogle={false} />
          </div>
        </div>

        {verifiedReviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {verifiedReviews.slice(0, 6).map((review) => {
              const starCount = Math.max(1, Math.min(5, Math.round(review.rating)));
              return (
                <blockquote
                  key={review.id}
                  className="bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-0.5 text-[#D9A441]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: starCount }).map((_, idx) => (
                          <StarIcon key={idx} className="w-4 h-4" />
                        ))}
                      </span>
                      {review.sourceUrl ? (
                        <a
                          href={review.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-semibold text-[#525D66] hover:text-[#172A3A] underline underline-offset-2"
                        >
                          Verified {review.source}
                        </a>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#525D66]">
                          Verified {review.source}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-[#252B30] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-5 pt-4 border-t border-[#E2E6EA] text-xs text-[#525D66]">
                    <strong className="text-[#172A3A] font-semibold">
                      {review.author}
                    </strong>
                    {review.location ? ` · ${review.location}` : ""}
                  </footer>
                </blockquote>
              );
            })}
          </div>
        ) : (
          <div className="bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#252B30] leading-relaxed max-w-2xl">
              Check our official Google Business Profile and social channels for recent project updates, homeowner feedback, and direct contact details.
            </p>
            <SocialPresenceLinks variant="light" includeGoogle={true} />
          </div>
        )}
      </div>
    </section>
  );
}
