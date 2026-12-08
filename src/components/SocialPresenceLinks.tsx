import { business } from "@/config/business";
import {
  FacebookIcon,
  GoogleIcon,
  InstagramIcon,
} from "@/components/Icons";

interface SocialPresenceLinksProps {
  variant?: "light" | "dark";
  includeGoogle?: boolean;
}

export interface NormalizedProfileLink {
  label: string;
  url: string;
  kind: "google" | "instagram" | "facebook" | "other";
}

export function getConfiguredOnlineProfiles(
  includeGoogle = true
): NormalizedProfileLink[] {
  const list: NormalizedProfileLink[] = [];
  const seenUrls = new Set<string>();

  if (includeGoogle && business.googleBusinessProfile) {
    seenUrls.add(business.googleBusinessProfile);
    list.push({
      label: "Google Business",
      url: business.googleBusinessProfile,
      kind: "google",
    });
  }

  for (const item of business.socialLinks) {
    const cleanUrl = item.url.trim();
    if (!cleanUrl || seenUrls.has(cleanUrl)) continue;
    seenUrls.add(cleanUrl);
    const lower = item.platform.toLowerCase();
    const kind = lower.includes("instagram")
      ? "instagram"
      : lower.includes("facebook")
        ? "facebook"
        : lower.includes("google")
          ? "google"
          : "other";
    list.push({
      label: item.platform,
      url: cleanUrl,
      kind,
    });
  }

  return list;
}

function ProfileIcon({ kind }: { kind: NormalizedProfileLink["kind"] }) {
  if (kind === "google") return <GoogleIcon className="w-4 h-4 shrink-0" />;
  if (kind === "instagram") return <InstagramIcon className="w-4 h-4 shrink-0" />;
  if (kind === "facebook") return <FacebookIcon className="w-4 h-4 shrink-0" />;
  return null;
}

export function SocialPresenceLinks({
  variant = "light",
  includeGoogle = true,
}: SocialPresenceLinksProps) {
  const profiles = getConfiguredOnlineProfiles(includeGoogle);
  if (profiles.length === 0) return null;

  const baseClass =
    variant === "dark"
      ? "inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 rounded-sm bg-[#243B50] hover:bg-[#324D66] border border-[#FFFFFF]/15 text-[#FFFFFF] text-xs font-medium transition-colors"
      : "inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-sm bg-[#FFFFFF] hover:bg-[#172A3A] border border-[#E2E6EA] hover:border-[#172A3A] text-[#172A3A] hover:text-[#FFFFFF] text-xs font-semibold transition-colors";

  return (
    <div className="flex flex-wrap gap-2.5">
      {profiles.map((profile) => (
        <a
          key={profile.url}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
        >
          <ProfileIcon kind={profile.kind} />
          <span>{profile.label}</span>
        </a>
      ))}
    </div>
  );
}
