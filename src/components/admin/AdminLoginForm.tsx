"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface AdminLoginFormProps {
  isConfigured: boolean;
}

export function AdminLoginForm({ isConfigured }: AdminLoginFormProps) {
  const router = useRouter();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.message || "Sign-in failed. Please try again.");
        return;
      }

      setPassword("");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#F4F5F6] min-h-[calc(100vh-140px)] py-8 sm:py-16 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm shadow-sm overflow-hidden">
        <div className="bg-[#172A3A] text-[#FFFFFF] px-5 py-5 sm:px-7 sm:py-6 border-b-2 border-[#D9A441]">
          <Image
            src="/images/logos/houston-final-logo.png"
            alt="Houston Roofing"
            width={1516}
            height={402}
            className="h-11 w-auto object-contain mb-3"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9A441]">
              Restricted Area
            </p>
            <h1 className="font-heading font-bold text-lg sm:text-xl text-[#FFFFFF]">
              Admin Quotation Portal
            </h1>
          </div>
          <p className="mt-2.5 text-xs text-[#CBD5E1] leading-relaxed">
            Authorised Houston Roofing staff only. Sign in to prepare itemised roofing quotations and PDF invoices.
          </p>
        </div>

        <div className="p-5 sm:p-7">
          {!isConfigured ? (
            <div className="bg-[#FFFBEB] border border-[#FCD34D] text-[#78350F] rounded-sm p-4 text-sm space-y-2">
              <p className="font-semibold">Admin password not configured yet</p>
              <p className="text-xs leading-relaxed">
                To protect this page, set{" "}
                <code className="font-mono bg-[#FEF3C7] px-1 py-0.5 rounded-sm">
                  ADMIN_PASSWORD
                </code>{" "}
                (and optionally{" "}
                <code className="font-mono bg-[#FEF3C7] px-1 py-0.5 rounded-sm">
                  ADMIN_USERNAME
                </code>{" "}
                and{" "}
                <code className="font-mono bg-[#FEF3C7] px-1 py-0.5 rounded-sm">
                  ADMIN_SESSION_SECRET
                </code>
                ) in <code className="font-mono">.env.local</code> or your hosting dashboard, then restart the server.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs font-medium px-3.5 py-2.5 rounded-sm"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-username"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#525D66] mb-1.5"
                >
                  Admin Username
                </label>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  autoCapitalize="none"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] text-[#252B30] focus:border-[#172A3A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#525D66] mb-1.5"
                >
                  Admin Password
                </label>
                <input
                  id="admin-password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] text-[#252B30] focus:border-[#172A3A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full min-h-[48px] bg-[#D9A441] hover:bg-[#C38F2E] disabled:opacity-60 text-[#172A3A] font-semibold text-sm px-5 py-3 rounded-sm transition-colors cursor-pointer"
              >
                {submitting ? "Verifying Access..." : "Sign In to Quotation Portal"}
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-[#E2E6EA] text-center">
            <Link
              href="/"
              className="text-xs text-[#525D66] hover:text-[#172A3A] underline underline-offset-4"
            >
              Return to Houston Roofing public website
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
