import { jsPDF } from "jspdf";
import {
  calculateQuotationTotals,
  formatDisplayDateUK,
  formatGBP,
  type QuotationDocumentData,
} from "@/lib/quotationTypes";

const NAVY: [number, number, number] = [23, 42, 58];
const NAVY_SECONDARY: [number, number, number] = [36, 59, 80];
const GOLD: [number, number, number] = [217, 164, 65];
const CHARCOAL: [number, number, number] = [37, 43, 48];
const MUTED: [number, number, number] = [82, 93, 102];
const SURFACE_LIGHT: [number, number, number] = [244, 245, 246];
const HAIRLINE: [number, number, number] = [226, 230, 234];
const WHITE: [number, number, number] = [255, 255, 255];

let cachedLogoDataUrl: string | null = null;
let logoLoadPromise: Promise<void> | null = null;

/**
 * Preloads the transparent PNG brand logo as a Data URL so PDF generation stays
 * synchronous on tap/click (critical for iOS Safari download/preview support).
 */
export function preloadQuotationLogo(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (cachedLogoDataUrl) return Promise.resolve();
  if (logoLoadPromise) return logoLoadPromise;

  logoLoadPromise = fetch("/images/logos/houston-final-logo.png")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch logo");
      return res.blob();
    })
    .then(
      (blob) =>
        new Promise<void>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === "string") {
              cachedLogoDataUrl = reader.result;
            }
            resolve();
          };
          reader.onerror = () => resolve();
          reader.readAsDataURL(blob);
        })
    )
    .catch(() => {
      // Fallback to drawn emblem if asset is unavailable
    });

  return logoLoadPromise;
}

/**
 * Normalizes punctuation so built-in Helvetica WinAnsi encoding renders cleanly.
 */
function sanitizePdfText(value: string): string {
  return value
    .replace(/\u2014|\u2013/g, "-")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u2022/g, "*")
    .replace(/\u00A0/g, " ");
}

function drawBrandEmblem(doc: jsPDF, x: number, y: number, size: number) {
  // Option 3: Minimal Architectural Apex (Gold apex + white H pillars)
  doc.setFillColor(...NAVY_SECONDARY);
  doc.roundedRect(x, y, size, size, 1.0, 1.0, "F");
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, size, size, 1.0, 1.0, "S");

  const cx = x + size / 2;

  // Gold minimal apex
  doc.setDrawColor(...GOLD);
  doc.setLineWidth(1.0);
  doc.line(x + size * 0.16, y + size * 0.42, cx, y + size * 0.17);
  doc.line(cx, y + size * 0.17, x + size * 0.84, y + size * 0.42);

  // Architectural white H pillars integrated below roof
  doc.setDrawColor(...WHITE);
  doc.setLineWidth(0.9);
  const leftPillarX = x + size * 0.29;
  const rightPillarX = x + size * 0.71;
  const hTopY = y + size * 0.47;
  const hBottomY = y + size * 0.82;
  const hMidY = (hTopY + hBottomY) / 2;

  doc.line(leftPillarX, hTopY, leftPillarX, hBottomY);
  doc.line(rightPillarX, hTopY, rightPillarX, hBottomY);
  doc.line(leftPillarX, hMidY, rightPillarX, hMidY);
}

function drawHeaderBanner(doc: jsPDF, data: QuotationDocumentData) {
  const isInvoice = data.documentType === "invoice";
  const docLabel = isInvoice ? "INVOICE" : "QUOTATION";

  // Top Navy Header Band (#172A3A — matches site seamlessly with transparent PNG logo)
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, 210, 38, "F");

  // Gold Accent Strip
  doc.setFillColor(...GOLD);
  doc.rect(0, 38, 210, 1.4, "F");

  const contactBits = [
    data.company.phone,
    data.company.email,
    data.company.website,
    data.company.address,
  ]
    .filter((b) => Boolean(b && b.trim().length > 0))
    .map((b) => sanitizePdfText(b as string));

  if (cachedLogoDataUrl) {
    // Transparent PNG logo aspect ratio is 1516x402 (~3.77:1)
    doc.addImage(cachedLogoDataUrl, "PNG", 15, 5.5, 79, 21);
    if (contactBits.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.setTextColor(203, 213, 225);
      doc.text(contactBits.join("  |  "), 15, 33.5, { maxWidth: 120 });
    }
  } else {
    drawBrandEmblem(doc, 15, 9, 17);

    doc.setTextColor(...WHITE);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(
      sanitizePdfText((data.company.name || "Houston Roofing").toUpperCase()),
      36,
      16
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...GOLD);
    doc.text(
      sanitizePdfText(
        data.company.tagline || "Leeds & West Yorkshire Roofing Specialists"
      ),
      36,
      22
    );

    if (contactBits.length > 0) {
      doc.setFontSize(7.5);
      doc.setTextColor(203, 213, 225);
      doc.text(contactBits.join("  |  "), 36, 28, { maxWidth: 105 });
    }
  }

  // Right Document Meta
  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(...GOLD);
  doc.text(docLabel, 195, 14.5, { align: "right" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...WHITE);
  doc.text(
    sanitizePdfText(`Ref: ${data.referenceNumber || "DRAFT"}`),
    195,
    21.5,
    { align: "right" }
  );
  doc.setTextColor(203, 213, 225);
  doc.text(
    sanitizePdfText(`Issued: ${formatDisplayDateUK(data.issueDate)}`),
    195,
    26.8,
    { align: "right" }
  );
  doc.text(
    sanitizePdfText(
      `${isInvoice ? "Payment Due" : "Valid Until"}: ${formatDisplayDateUK(
        data.dueDate
      )}`
    ),
    195,
    31.8,
    { align: "right" }
  );
}

function drawTableHeader(doc: jsPDF, y: number): number {
  doc.setFillColor(...NAVY);
  doc.rect(15, y, 180, 8.5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(...WHITE);

  doc.text("ITEM & DESCRIPTION", 18, y + 5.6);
  doc.text("QTY / UNIT", 136, y + 5.6, { align: "right" });
  doc.text("UNIT PRICE", 165, y + 5.6, { align: "right" });
  doc.text("AMOUNT", 192, y + 5.6, { align: "right" });

  return y + 8.5;
}

export function buildQuotationPdf(data: QuotationDocumentData): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const isInvoice = data.documentType === "invoice";
  const pageHeight = 297;
  const bottomMargin = 20;
  const maxContentY = pageHeight - bottomMargin;

  drawHeaderBanner(doc, data);

  let y = 45;

  // Customer & Business Details Grid (2 Columns)
  const colWidth = 86;
  const leftX = 15;
  const rightX = 109;

  // Measure lines first to align card height
  const customerLines: string[] = [];
  if (data.customer.name.trim()) {
    customerLines.push(sanitizePdfText(data.customer.name.trim()));
  }
  if (data.customer.companyOrLandlord.trim()) {
    customerLines.push(sanitizePdfText(data.customer.companyOrLandlord.trim()));
  }
  if (data.customer.address.trim()) {
    const addrParts = doc.splitTextToSize(
      sanitizePdfText(data.customer.address.trim()),
      colWidth - 8
    ) as string[];
    customerLines.push(...addrParts);
  }
  if (data.customer.postcode.trim()) {
    customerLines.push(
      sanitizePdfText(data.customer.postcode.trim().toUpperCase())
    );
  }
  if (data.customer.phone.trim()) {
    customerLines.push(`Tel: ${sanitizePdfText(data.customer.phone.trim())}`);
  }
  if (data.customer.email.trim()) {
    customerLines.push(`Email: ${sanitizePdfText(data.customer.email.trim())}`);
  }
  if (customerLines.length === 0) {
    customerLines.push("Customer details not specified");
  }

  const companyLines: string[] = [
    sanitizePdfText(data.company.name || "Houston Roofing"),
  ];
  if (data.company.contactName?.trim()) {
    companyLines.push(sanitizePdfText(data.company.contactName.trim()));
  }
  if (data.company.address.trim()) {
    const compAddr = doc.splitTextToSize(
      sanitizePdfText(data.company.address.trim()),
      colWidth - 8
    ) as string[];
    companyLines.push(...compAddr);
  }
  if (data.company.phone.trim()) {
    companyLines.push(`Tel: ${sanitizePdfText(data.company.phone.trim())}`);
  }
  if (data.company.email.trim()) {
    companyLines.push(`Email: ${sanitizePdfText(data.company.email.trim())}`);
  }
  if (data.company.website?.trim()) {
    companyLines.push(`Web: ${sanitizePdfText(data.company.website.trim())}`);
  }
  if (data.company.vatNumber.trim()) {
    companyLines.push(`VAT No: ${sanitizePdfText(data.company.vatNumber.trim())}`);
  }
  if (data.company.companyNumber.trim()) {
    companyLines.push(
      `Company No: ${sanitizePdfText(data.company.companyNumber.trim())}`
    );
  }

  const maxLines = Math.max(customerLines.length, companyLines.length);
  const boxHeight = Math.max(28, 12 + maxLines * 4.3);

  // Left card: Prepared For / Bill To
  doc.setFillColor(...SURFACE_LIGHT);
  doc.setDrawColor(...HAIRLINE);
  doc.setLineWidth(0.3);
  doc.rect(leftX, y, colWidth, boxHeight, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text(isInvoice ? "BILL TO" : "PREPARED FOR", leftX + 4, y + 6);

  doc.setFontSize(9);
  customerLines.forEach((line, index) => {
    doc.setFont("helvetica", index === 0 ? "bold" : "normal");
    doc.setTextColor(...(index === 0 ? NAVY : CHARCOAL));
    doc.text(line, leftX + 4, y + 11.5 + index * 4.3);
  });

  // Right card: From Contractor
  doc.setFillColor(...SURFACE_LIGHT);
  doc.rect(rightX, y, colWidth, boxHeight, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED);
  doc.text("CONTRACTOR", rightX + 4, y + 6);

  doc.setFontSize(9);
  companyLines.forEach((line, index) => {
    doc.setFont("helvetica", index === 0 ? "bold" : "normal");
    doc.setTextColor(...(index === 0 ? NAVY : CHARCOAL));
    doc.text(line, rightX + 4, y + 11.5 + index * 4.3);
  });

  y += boxHeight + 6;

  // Optional Project / Site Title Bar
  if (data.jobTitle.trim()) {
    const jobLines = doc.splitTextToSize(
      sanitizePdfText(data.jobTitle.trim()),
      168
    ) as string[];
    const barHeight = 9 + (jobLines.length - 1) * 4.2;

    doc.setFillColor(250, 248, 242);
    doc.setDrawColor(...HAIRLINE);
    doc.rect(15, y, 180, barHeight, "FD");

    doc.setFillColor(...GOLD);
    doc.rect(15, y, 1.5, barHeight, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text("PROJECT / WORKS SUMMARY:", 19, y + 4.3);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY);
    doc.text(jobLines, 19, y + 8.3);

    y += barHeight + 6;
  }

  // Items Table
  y = drawTableHeader(doc, y);

  const ensureSpace = (neededHeight: number, repeatTableHeader = false) => {
    if (y + neededHeight <= maxContentY) return;
    doc.addPage();
    doc.setFillColor(...NAVY);
    doc.rect(0, 0, 210, 14, "F");
    doc.setFillColor(...GOLD);
    doc.rect(0, 14, 210, 0.8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...WHITE);
    doc.text(
      sanitizePdfText(
        `${data.company.name || "Houston Roofing"}  |  ${
          isInvoice ? "INVOICE" : "QUOTATION"
        } ${data.referenceNumber}`
      ),
      15,
      9
    );
    y = 22;
    if (repeatTableHeader) {
      y = drawTableHeader(doc, y);
    }
  };

  data.items.forEach((item, index) => {
    const cleanTitle = sanitizePdfText(item.title.trim() || `Item ${index + 1}`);
    const cleanDesc = sanitizePdfText(item.description.trim());

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    const titleLines = doc.splitTextToSize(cleanTitle, 96) as string[];

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.3);
    const descLines = cleanDesc
      ? (doc.splitTextToSize(cleanDesc, 96) as string[])
      : [];

    const textBlockHeight =
      titleLines.length * 4.3 +
      (descLines.length > 0 ? 1.5 + descLines.length * 3.9 : 0);
    const rowHeight = Math.max(12, textBlockHeight + 6);

    ensureSpace(rowHeight + 2, true);

    if (index % 2 === 1) {
      doc.setFillColor(250, 251, 252);
      doc.rect(15, y, 180, rowHeight, "F");
    }

    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.25);
    doc.line(15, y + rowHeight, 195, y + rowHeight);

    const contentTopY = y + 5.2;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(...NAVY);
    doc.text(titleLines, 18, contentTopY);

    if (descLines.length > 0) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.3);
      doc.setTextColor(...MUTED);
      doc.text(descLines, 18, contentTopY + titleLines.length * 4.3 + 0.8);
    }

    const qty = Number.isFinite(item.quantity) ? item.quantity : 0;
    const unitPrice = Number.isFinite(item.unitPrice) ? item.unitPrice : 0;
    const lineTotal = qty * unitPrice;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(...CHARCOAL);
    doc.text(
      sanitizePdfText(`${qty} ${item.unit || ""}`.trim()),
      136,
      contentTopY,
      { align: "right" }
    );
    doc.text(formatGBP(unitPrice), 165, contentTopY, { align: "right" });

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...NAVY);
    doc.text(formatGBP(lineTotal), 192, contentTopY, { align: "right" });

    y += rowHeight;
  });

  y += 6;

  // Totals Summary Block
  const totals = calculateQuotationTotals(data);
  const summaryRows: Array<{ label: string; value: string; bold?: boolean }> = [
    { label: "Subtotal", value: formatGBP(totals.subtotal) },
  ];

  if (totals.discountAmount > 0) {
    const discountLabel =
      data.discountType === "percent"
        ? `Discount (${data.discountValue}%)`
        : "Discount";
    summaryRows.push({
      label: discountLabel,
      value: `-${formatGBP(totals.discountAmount)}`,
    });
  }

  if (data.vatRate > 0) {
    summaryRows.push({
      label: `VAT (${data.vatRate}%)`,
      value: formatGBP(totals.vatAmount),
    });
  } else {
    summaryRows.push({
      label: "VAT (Not Applicable)",
      value: formatGBP(0),
    });
  }

  const extraDepositRows = totals.depositAmount > 0 ? 2 : 0;
  const summaryHeight = summaryRows.length * 6.5 + 14 + extraDepositRows * 6;

  ensureSpace(summaryHeight + 8, false);

  const summaryX = 115;
  const summaryW = 80;

  doc.setFillColor(...SURFACE_LIGHT);
  doc.setDrawColor(...HAIRLINE);
  doc.rect(summaryX, y, summaryW, summaryRows.length * 6.5 + 3, "FD");

  summaryRows.forEach((row, idx) => {
    const ry = y + 5.5 + idx * 6.5;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(...MUTED);
    doc.text(sanitizePdfText(row.label), summaryX + 4, ry);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...CHARCOAL);
    doc.text(row.value, summaryX + summaryW - 4, ry, { align: "right" });
  });

  const totalBarY = y + summaryRows.length * 6.5 + 3;
  doc.setFillColor(...NAVY);
  doc.rect(summaryX, totalBarY, summaryW, 10, "F");
  doc.setFillColor(...GOLD);
  doc.rect(summaryX, totalBarY, 1.5, 10, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...WHITE);
  doc.text(
    isInvoice ? "TOTAL DUE" : "TOTAL QUOTATION",
    summaryX + 5,
    totalBarY + 6.5
  );
  doc.setTextColor(...GOLD);
  doc.setFontSize(11);
  doc.text(
    formatGBP(totals.grandTotal),
    summaryX + summaryW - 4,
    totalBarY + 6.7,
    { align: "right" }
  );

  let afterTotalsY = totalBarY + 12;

  if (totals.depositAmount > 0) {
    doc.setFillColor(250, 248, 242);
    doc.setDrawColor(...HAIRLINE);
    doc.rect(summaryX, afterTotalsY, summaryW, 12.5, "FD");

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.3);
    doc.setTextColor(...MUTED);
    doc.text("Deposit to Confirm", summaryX + 4, afterTotalsY + 4.8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...NAVY);
    doc.text(
      formatGBP(totals.depositAmount),
      summaryX + summaryW - 4,
      afterTotalsY + 4.8,
      { align: "right" }
    );

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...MUTED);
    doc.text("Balance on Completion", summaryX + 4, afterTotalsY + 9.8);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(...CHARCOAL);
    doc.text(
      formatGBP(totals.balanceDue),
      summaryX + summaryW - 4,
      afterTotalsY + 9.8,
      { align: "right" }
    );

    afterTotalsY += 15;
  }

  y = afterTotalsY + 4;

  // Notes & Terms
  if (data.notes.trim()) {
    const noteLines = doc.splitTextToSize(
      sanitizePdfText(data.notes.trim()),
      172
    ) as string[];
    const notesBlockHeight = 10 + noteLines.length * 4;
    ensureSpace(notesBlockHeight, false);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...NAVY);
    doc.text(
      isInvoice ? "INVOICE NOTES" : "TERMS, SCOPE & NOTES",
      15,
      y + 3
    );

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(...MUTED);
    doc.text(noteLines, 15, y + 8);
    y += notesBlockHeight + 4;
  }

  // Payment Instructions or Quotation Acceptance Block
  if (data.paymentDetails.trim()) {
    const payLines = doc.splitTextToSize(
      sanitizePdfText(data.paymentDetails.trim()),
      172
    ) as string[];
    const payHeight = 10 + payLines.length * 4;
    ensureSpace(payHeight + 4, false);

    doc.setFillColor(...SURFACE_LIGHT);
    doc.setDrawColor(...HAIRLINE);
    doc.rect(15, y, 180, payHeight, "FD");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...NAVY);
    doc.text("PAYMENT DETAILS", 19, y + 5.2);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.2);
    doc.setTextColor(...CHARCOAL);
    doc.text(payLines, 19, y + 10);

    y += payHeight + 6;
  }

  if (!isInvoice) {
    ensureSpace(24, false);
    doc.setDrawColor(...HAIRLINE);
    doc.rect(15, y, 180, 20, "S");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(...NAVY);
    doc.text("CUSTOMER ACCEPTANCE", 19, y + 5.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.text("Signed: _______________________________", 19, y + 14.5);
    doc.text("Print Name: ___________________________", 90, y + 14.5);
    doc.text("Date: ______________", 158, y + 14.5);
  }

  // Footer across all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(...HAIRLINE);
    doc.setLineWidth(0.3);
    doc.line(15, 283, 195, 283);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    doc.text(
      sanitizePdfText(
        `${data.company.name || "Houston Roofing"}${
          data.company.website?.trim() ? ` · ${data.company.website.trim()}` : ""
        } · West Yorkshire`
      ),
      15,
      288
    );
    doc.text(`Page ${i} of ${totalPages}`, 195, 288, { align: "right" });
  }

  return doc;
}

export function downloadQuotationPdf(data: QuotationDocumentData): string {
  const doc = buildQuotationPdf(data);
  const safeRef = (data.referenceNumber || data.documentType)
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "-");
  const prefix = data.documentType === "invoice" ? "Invoice" : "Quotation";
  const fileName = `${prefix}-${safeRef}.pdf`;
  doc.save(fileName);
  return fileName;
}

export function previewQuotationPdfInTab(data: QuotationDocumentData): void {
  const doc = buildQuotationPdf(data);
  const blobUrl = doc.output("bloburl");
  window.open(String(blobUrl), "_blank", "noopener,noreferrer");
}
