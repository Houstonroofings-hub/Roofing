import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  validatePhotoAttachment,
  validateQuoteFields,
  type QuoteFormFields,
} from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function isEmailBackendConfigured(): boolean {
  const hasResend = Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.QUOTE_TO_EMAIL?.trim()
  );
  const hasSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      process.env.QUOTE_TO_EMAIL?.trim()
  );
  return hasResend || hasSmtp;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function GET() {
  return NextResponse.json({
    backendConfigured: isEmailBackendConfigured(),
  });
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Too many enquiries were sent from this connection. Please wait a few minutes or contact us by telephone or WhatsApp.",
        },
        { status: 429 }
      );
    }

    const formData = await request.formData();

    const fields: QuoteFormFields = {
      fullName: String(formData.get("fullName") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      email: String(formData.get("email") ?? ""),
      postcode: String(formData.get("postcode") ?? "").toUpperCase(),
      serviceRequired: String(formData.get("serviceRequired") ?? ""),
      description: String(formData.get("description") ?? ""),
      privacyAccepted: formData.get("privacyAccepted") === "true",
      companyWebsite: String(formData.get("companyWebsite") ?? ""),
    };

    // Honeypot spam check: silently ignore automated bot submissions
    if (fields.companyWebsite && fields.companyWebsite.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Enquiry received.",
      });
    }

    const fieldErrors = validateQuoteFields(fields);
    const rawPhoto = formData.get("photo");
    const photoFile =
      rawPhoto instanceof File && rawPhoto.size > 0 ? rawPhoto : null;

    const photoError = validatePhotoAttachment(
      photoFile
        ? { type: photoFile.type, size: photoFile.size, name: photoFile.name }
        : null
    );
    if (photoError) {
      fieldErrors.photo = photoError;
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    // Per SRS Section 8: do not pretend the form works if no email backend is configured
    if (!isEmailBackendConfigured()) {
      return NextResponse.json(
        {
          ok: false,
          placeholderMode: true,
          message:
            "Development placeholder: Server-side validation passed, but no email delivery backend (RESEND_API_KEY or SMTP credentials) is configured yet. Please contact us via WhatsApp or telephone once confirmed.",
        },
        { status: 503 }
      );
    }

    const toEmail = process.env.QUOTE_TO_EMAIL!.trim();
    const fromEmail =
      process.env.QUOTE_FROM_EMAIL?.trim() || "no-reply@example.co.uk";

    const subject = `New Roofing Quote Enquiry: ${fields.serviceRequired} (${fields.postcode})`;
    const htmlBody = `
      <h2>New Roofing Quote Enquiry</h2>
      <p><strong>Full Name:</strong> ${escapeHtml(fields.fullName)}</p>
      <p><strong>Telephone:</strong> ${escapeHtml(fields.phone)}</p>
      <p><strong>Email:</strong> ${fields.email ? escapeHtml(fields.email) : "Not provided"}</p>
      <p><strong>Postcode:</strong> ${escapeHtml(fields.postcode)}</p>
      <p><strong>Service Required:</strong> ${escapeHtml(fields.serviceRequired)}</p>
      <p><strong>Description:</strong><br/>${escapeHtml(fields.description).replace(/\n/g, "<br/>")}</p>
      <p><strong>Privacy Policy Accepted:</strong> Yes</p>
    `;

    const attachmentBuffer = photoFile
      ? Buffer.from(await photoFile.arrayBuffer())
      : null;

    if (process.env.RESEND_API_KEY?.trim()) {
      const resendPayload: Record<string, unknown> = {
        from: fromEmail,
        to: [toEmail],
        subject,
        html: htmlBody,
        reply_to: fields.email || undefined,
      };

      if (attachmentBuffer && photoFile) {
        resendPayload.attachments = [
          {
            filename: photoFile.name || "roof-photo.jpg",
            content: attachmentBuffer.toString("base64"),
          },
        ];
      }

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY.trim()}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(resendPayload),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your enquiry at this moment. Please try again or reach us via WhatsApp or telephone.",
          },
          { status: 502 }
        );
      }
    } else {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST!.trim(),
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER!.trim(),
          pass: process.env.SMTP_PASS!.trim(),
        },
      });

      await transporter.sendMail({
        from: fromEmail,
        to: toEmail,
        replyTo: fields.email || undefined,
        subject,
        html: htmlBody,
        attachments:
          attachmentBuffer && photoFile
            ? [
                {
                  filename: photoFile.name || "roof-photo.jpg",
                  content: attachmentBuffer,
                  contentType: photoFile.type,
                },
              ]
            : undefined,
      });
    }

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your roofing quotation enquiry has been received and our team will be in touch shortly.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Something went wrong while processing your enquiry. Please try again or contact us via WhatsApp.",
      },
      { status: 500 }
    );
  }
}
