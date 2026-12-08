"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { business } from "@/config/business";
import {
  ALLOWED_SERVICES,
  validatePhotoAttachment,
  validateQuoteFields,
  type QuoteFieldErrors,
  type QuoteFormFields,
} from "@/lib/validation";
import {
  buildStructuredQuoteWhatsAppMessage,
  buildStructuredQuoteWhatsAppUrl,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/Icons";
import { WhatsAppActionLink } from "@/components/WhatsAppActionLink";

export function ContactForm() {
  const pathname = usePathname() || "/contact/";
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service") || "";
  const matchedService = ALLOWED_SERVICES.find(
    (s) => s.toLowerCase() === initialServiceParam.toLowerCase()
  );

  const isWhatsAppStage1 = business.quoteMode === "whatsapp";

  const [fields, setFields] = useState<QuoteFormFields>({
    fullName: "",
    phone: "",
    email: "",
    postcode: "",
    serviceRequired: matchedService || "",
    description: "",
    privacyAccepted: false,
    companyWebsite: "",
  });

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<QuoteFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "whatsapp_ready" | "whatsapp_preview" | "error" | "placeholder";
    message: string;
    whatsappMessagePreview?: string;
    whatsappLaunchUrl?: string;
  }>({ type: "idle", message: "" });
  const [backendConfigured, setBackendConfigured] = useState<boolean | null>(
    null
  );
  const startedRef = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isWhatsAppStage1) return;
    fetch("/api/quote/")
      .then((res) => res.json())
      .then((data: { backendConfigured?: boolean }) => {
        setBackendConfigured(Boolean(data.backendConfigured));
      })
      .catch(() => {
        setBackendConfigured(null);
      });
  }, [isWhatsAppStage1]);

  const markFormStarted = () => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("quote_form_start", {
        page_path: pathname,
        service_category: fields.serviceRequired || "unspecified",
      });
    }
  };

  const handleFieldChange = <K extends keyof QuoteFormFields>(
    key: K,
    value: QuoteFormFields[K]
  ) => {
    markFormStarted();
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    markFormStarted();
    const file = event.target.files?.[0] ?? null;
    const photoErr = validatePhotoAttachment(file);
    if (photoErr) {
      setPhotoFile(null);
      setErrors((prev) => ({ ...prev, photo: photoErr }));
      return;
    }
    setErrors((prev) => ({ ...prev, photo: undefined }));
    setPhotoFile(file);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitState({ type: "idle", message: "" });

    const clientErrors = validateQuoteFields(fields);
    if (!isWhatsAppStage1) {
      const photoError = validatePhotoAttachment(photoFile);
      if (photoError) {
        clientErrors.photo = photoError;
      }
    }

    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    // Stage 1: Static WhatsApp-first quote flow
    if (isWhatsAppStage1) {
      const formattedMessage = buildStructuredQuoteWhatsAppMessage({
        fullName: fields.fullName,
        phone: fields.phone,
        email: fields.email,
        postcode: fields.postcode,
        serviceRequired: fields.serviceRequired,
        description: fields.description,
      });
      const waUrl = buildStructuredQuoteWhatsAppUrl({
        fullName: fields.fullName,
        phone: fields.phone,
        email: fields.email,
        postcode: fields.postcode,
        serviceRequired: fields.serviceRequired,
        description: fields.description,
      });

      trackEvent("whatsapp_click", {
        page_path: pathname,
        service_category: fields.serviceRequired,
        placement: "quote_form_stage1",
        configured: Boolean(waUrl),
      });

      if (waUrl) {
        window.open(waUrl, "_blank", "noopener,noreferrer");
        setSubmitState({
          type: "whatsapp_ready",
          message:
            "WhatsApp has been opened with your roofing enquiry details pre-filled. Please press Send in WhatsApp and attach any roof photos directly in the chat.",
          whatsappLaunchUrl: waUrl,
        });
      } else {
        setSubmitState({
          type: "whatsapp_preview",
          message:
            "Stage 1 WhatsApp Quote Preview: Your enquiry details are validated and formatted below. Once NEXT_PUBLIC_BUSINESS_WHATSAPP is set in src/config/business.ts, clicking submit will open WhatsApp directly with this exact message.",
          whatsappMessagePreview: formattedMessage,
        });
      }
      return;
    }

    // Stage 2: Server-side API + Email delivery
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("fullName", fields.fullName.trim());
      formData.append("phone", fields.phone.trim());
      formData.append("email", fields.email.trim());
      formData.append("postcode", fields.postcode.trim().toUpperCase());
      formData.append("serviceRequired", fields.serviceRequired);
      formData.append("description", fields.description.trim());
      formData.append("privacyAccepted", String(fields.privacyAccepted));
      formData.append("companyWebsite", fields.companyWebsite || "");
      if (photoFile) {
        formData.append("photo", photoFile);
      }

      const response = await fetch("/api/quote/", {
        method: "POST",
        body: formData,
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        placeholderMode?: boolean;
        message?: string;
        errors?: QuoteFieldErrors;
      };

      if (!response.ok || !payload.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setSubmitState({
          type: payload.placeholderMode ? "placeholder" : "error",
          message:
            payload.message ||
            "Unable to submit your enquiry right now. Please try again.",
        });
        return;
      }

      trackEvent("quote_form_submit", {
        page_path: pathname,
        service_category: fields.serviceRequired,
      });

      setSubmitState({
        type: "success",
        message:
          payload.message ||
          "Thank you. Your roofing quotation enquiry has been sent.",
      });
      setFields({
        fullName: "",
        phone: "",
        email: "",
        postcode: "",
        serviceRequired: "",
        description: "",
        privacyAccepted: false,
        companyWebsite: "",
      });
      setPhotoFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setSubmitState({
        type: "error",
        message:
          "A network error prevented submission. Please try again or message us on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="quote-form"
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-6 sm:p-8 space-y-5"
    >
      <div>
        <h2 className="font-heading font-bold text-2xl text-[#172A3A]">
          Request a Roofing Quotation
        </h2>
        <p className="mt-1.5 text-sm text-[#525D66]">
          {isWhatsAppStage1
            ? "Complete your details below to prepare a structured WhatsApp enquiry—you can attach roof photos directly once WhatsApp opens."
            : "Complete the form below with your postcode and issue details. Required fields are marked with *."}
        </p>
      </div>

      {!isWhatsAppStage1 && backendConfigured === false && (
        <div
          role="note"
          className="p-3.5 bg-[#F4F5F6] border-l-4 border-[#D9A441] text-xs text-[#252B30] leading-relaxed"
        >
          <strong className="block font-semibold text-[#172A3A]">
            Development Placeholder Form
          </strong>
          Client and server validation are active, while live email delivery awaits{" "}
          <code>RESEND_API_KEY</code> or <code>SMTP_*</code> environment configuration.
        </div>
      )}

      {submitState.type === "whatsapp_ready" && (
        <div
          role="status"
          className="p-4 bg-[#ECFDF5] border border-[#1B8755]/35 text-[#14532D] rounded-sm text-sm space-y-2"
        >
          <strong className="block font-semibold">
            WhatsApp Enquiry Ready
          </strong>
          <p>{submitState.message}</p>
          {submitState.whatsappLaunchUrl && (
            <a
              href={submitState.whatsappLaunchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#1B8755] underline underline-offset-4"
            >
              Open WhatsApp again &rarr;
            </a>
          )}
        </div>
      )}

      {submitState.type === "whatsapp_preview" && (
        <div
          role="status"
          className="p-4 bg-[#F4F5F6] border border-[#1B8755]/40 rounded-sm text-sm space-y-3"
        >
          <strong className="block font-semibold text-[#172A3A]">
            WhatsApp Quote Preview (Number Pending Confirmation)
          </strong>
          <p className="text-xs text-[#525D66] leading-relaxed">
            {submitState.message}
          </p>
          <pre className="p-3 bg-[#172A3A] text-[#E2E8F0] text-xs rounded-sm whitespace-pre-wrap font-mono leading-relaxed">
            {submitState.whatsappMessagePreview}
          </pre>
        </div>
      )}

      {submitState.type === "success" && (
        <div
          role="status"
          className="p-4 bg-[#ECFDF5] border border-[#1B8755]/30 text-[#14532D] rounded-sm text-sm"
        >
          <strong className="block font-semibold">Enquiry Submitted</strong>
          <p className="mt-1">{submitState.message}</p>
        </div>
      )}

      {(submitState.type === "error" || submitState.type === "placeholder") && (
        <div
          role="alert"
          className={`p-4 rounded-sm text-sm border ${
            submitState.type === "placeholder"
              ? "bg-[#FEF9EC] border-[#D9A441] text-[#172A3A]"
              : "bg-[#FEF2F2] border-[#DC2626]/40 text-[#991B1B]"
          }`}
        >
          <p>{submitState.message}</p>
          <div className="mt-3">
            <WhatsAppActionLink
              context="contact"
              placement="form_fallback"
              label="Send details via WhatsApp instead"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1B8755] underline cursor-pointer"
            />
          </div>
        </div>
      )}

      {/* Honeypot field hidden from human visitors */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.companyWebsite}
          onChange={(e) => handleFieldChange("companyWebsite", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-[#172A3A] mb-1.5"
          >
            Full name <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fields.fullName}
            onChange={(e) => handleFieldChange("fullName", e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-[#172A3A] mb-1.5"
          >
            Telephone number <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => handleFieldChange("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#172A3A] mb-1.5"
          >
            Email address <span className="text-xs text-[#525D66]">(optional)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="postcode"
            className="block text-sm font-medium text-[#172A3A] mb-1.5"
          >
            Postcode <span className="text-[#B91C1C]">*</span>
          </label>
          <input
            id="postcode"
            name="postcode"
            type="text"
            required
            autoComplete="postal-code"
            placeholder="e.g. WF14 9AA or LS6 2AA"
            value={fields.postcode}
            onChange={(e) => handleFieldChange("postcode", e.target.value)}
            aria-invalid={Boolean(errors.postcode)}
            className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
          />
          {errors.postcode && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.postcode}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="serviceRequired"
          className="block text-sm font-medium text-[#172A3A] mb-1.5"
        >
          Service required <span className="text-[#B91C1C]">*</span>
        </label>
        <select
          id="serviceRequired"
          name="serviceRequired"
          required
          value={fields.serviceRequired}
          onChange={(e) => handleFieldChange("serviceRequired", e.target.value)}
          aria-invalid={Boolean(errors.serviceRequired)}
          className="w-full min-h-[44px] px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
        >
          <option value="">Select a service...</option>
          {ALLOWED_SERVICES.map((serviceName) => (
            <option key={serviceName} value={serviceName}>
              {serviceName}
            </option>
          ))}
        </select>
        {errors.serviceRequired && (
          <p className="mt-1 text-xs text-[#B91C1C]">
            {errors.serviceRequired}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-[#172A3A] mb-1.5"
        >
          Description of roofing issue or project{" "}
          <span className="text-[#B91C1C]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          required
          placeholder="Describe what you have noticed (for example: slipped slates at front eaves, leak near chimney, or flat roof quote for rear extension)."
          value={fields.description}
          onChange={(e) => handleFieldChange("description", e.target.value)}
          aria-invalid={Boolean(errors.description)}
          className="w-full px-3.5 py-2.5 border border-[#CBD5E1] rounded-sm text-base sm:text-sm text-[#252B30] bg-[#FFFFFF] focus:border-[#172A3A]"
        />
        {errors.description && (
          <p className="mt-1 text-xs text-[#B91C1C]">{errors.description}</p>
        )}
      </div>

      {isWhatsAppStage1 ? (
        <div className="p-3.5 bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm text-xs text-[#525D66] leading-relaxed">
          <strong className="text-[#172A3A]">Have roof photos?</strong>{" "}
          Once your WhatsApp chat opens, tap the attachment icon inside WhatsApp to send ground-level photos directly with your enquiry.
        </div>
      ) : (
        <div>
          <label
            htmlFor="photo"
            className="block text-sm font-medium text-[#172A3A] mb-1.5"
          >
            Optional roof photograph{" "}
            <span className="text-xs text-[#525D66]">
              (JPG, PNG or WebP, max 5 MB)
            </span>
          </label>
          <input
            ref={fileInputRef}
            id="photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="block w-full text-xs text-[#525D66] file:mr-3 file:py-2 file:px-4 file:rounded-sm file:border file:border-[#CBD5E1] file:text-xs file:font-semibold file:bg-[#F4F5F6] file:text-[#172A3A] hover:file:bg-[#E2E6EA] cursor-pointer"
          />
          {photoFile && !errors.photo && (
            <p className="mt-1.5 text-xs text-[#1B8755]">
              Attached: {photoFile.name} ({Math.round(photoFile.size / 1024)} KB)
            </p>
          )}
          {errors.photo && (
            <p className="mt-1 text-xs text-[#B91C1C]">{errors.photo}</p>
          )}
        </div>
      )}

      <div>
        <label className="flex items-start gap-2.5 text-xs sm:text-sm text-[#252B30] cursor-pointer">
          <input
            type="checkbox"
            checked={fields.privacyAccepted}
            onChange={(e) =>
              handleFieldChange("privacyAccepted", e.target.checked)
            }
            className="mt-1 h-4 w-4 accent-[#172A3A] rounded-sm"
          />
          <span>
            I confirm that my details may be used to respond to this roofing enquiry in accordance with the{" "}
            <Link
              href="/privacy-policy/"
              className="text-[#172A3A] underline underline-offset-2 font-medium"
            >
              Privacy Policy
            </Link>
            . <span className="text-[#B91C1C]">*</span>
          </span>
        </label>
        {errors.privacyAccepted && (
          <p className="mt-1 text-xs text-[#B91C1C]">
            {errors.privacyAccepted}
          </p>
        )}
      </div>

      {isWhatsAppStage1 ? (
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1B8755] hover:bg-[#156F45] text-[#FFFFFF] font-semibold text-sm px-7 py-3.5 rounded-sm transition-colors cursor-pointer"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Send Quote Enquiry via WhatsApp</span>
        </button>
      ) : (
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center bg-[#D9A441] hover:bg-[#C38F2E] disabled:opacity-60 text-[#172A3A] font-semibold text-sm px-8 py-3.5 rounded-sm transition-colors cursor-pointer"
        >
          {submitting ? "Sending Enquiry..." : "Submit Quote Enquiry"}
        </button>
      )}
    </form>
  );
}
