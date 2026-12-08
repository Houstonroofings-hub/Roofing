import { business, getDisplayName } from "@/config/business";

export type DocumentType = "quotation" | "invoice";
export type VatRate = 0 | 5 | 20;
export type DiscountType = "none" | "fixed" | "percent";
export type DepositMode = "none" | "percent" | "fixed";

export interface QuotationCompanyDetails {
  name: string;
  contactName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  vatNumber: string;
  companyNumber: string;
}

export interface QuotationCustomerDetails {
  name: string;
  companyOrLandlord: string;
  address: string;
  postcode: string;
  phone: string;
  email: string;
}

export interface QuotationLineItem {
  id: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface QuotationDocumentData {
  id: string;
  documentType: DocumentType;
  referenceNumber: string;
  issueDate: string;
  dueDate: string;
  jobTitle: string;
  company: QuotationCompanyDetails;
  customer: QuotationCustomerDetails;
  items: QuotationLineItem[];
  discountType: DiscountType;
  discountValue: number;
  vatRate: VatRate;
  depositMode: DepositMode;
  depositValue: number;
  notes: string;
  paymentDetails: string;
  updatedAt?: string;
}

export interface CalculatedTotals {
  subtotal: number;
  discountAmount: number;
  netAfterDiscount: number;
  vatAmount: number;
  grandTotal: number;
  depositAmount: number;
  balanceDue: number;
}

export interface RoofingLinePreset {
  label: string;
  title: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export const UNIT_OPTIONS = [
  "Job",
  "m2",
  "Linear m",
  "Day",
  "Hour",
  "Item",
] as const;

export const ROOFING_PRESETS: RoofingLinePreset[] = [
  {
    label: "Roof Inspection & Repairs",
    title: "Pitched Roof Repair & Tile Replacement",
    description:
      "Inspect affected roof slope, lift and replace damaged/slipped tiles or slates, check underlying breathable membrane and battens, and test water-tightness.",
    quantity: 1,
    unit: "Job",
    unitPrice: 380,
  },
  {
    label: "Chimney & Leadwork",
    title: "Chimney Stack Repointing & Code 4 Lead Flashing",
    description:
      "Rake out perished mortar joints to chimney brickwork, repoint with weather-resistant mortar mix, and dress new Code 4 lead step and apron flashing.",
    quantity: 1,
    unit: "Job",
    unitPrice: 650,
  },
  {
    label: "Full Roof Replacement",
    title: "Complete Pitched Roof Strip & Re-roof",
    description:
      "Strip existing coverings and perished felt, install breathable BS 5534 membrane, treated roofing battens, dry ridge system, and new matching roof tiles/slates.",
    quantity: 1,
    unit: "Job",
    unitPrice: 6400,
  },
  {
    label: "EPDM / Flat Roof",
    title: "Single-Ply EPDM Flat Roof Installation",
    description:
      "Strip old flat roof covering, inspect and replace timber decking where required, lay seamless EPDM rubber membrane with new perimeter edge trims.",
    quantity: 1,
    unit: "Job",
    unitPrice: 1850,
  },
  {
    label: "Fascias & Guttering",
    title: "uPVC Fascias, Soffits & Rainwater Guttering",
    description:
      "Remove weathered timber roofline, install maintenance-free uPVC fascia boards, vented soffits, eaves trays, and deep-flow guttering with downpipes.",
    quantity: 1,
    unit: "Job",
    unitPrice: 1150,
  },
  {
    label: "Scaffold & Waste",
    title: "Access Scaffolding & Licensed Waste Disposal",
    description:
      "Erect and dismantle compliant access scaffolding with edge protection, plus full clearance and licensed disposal of all stripped roofing waste.",
    quantity: 1,
    unit: "Job",
    unitPrice: 750,
  },
];

export function formatDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysISO(baseIso: string, days: number): string {
  const parsed = new Date(`${baseIso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    const fallback = new Date();
    fallback.setDate(fallback.getDate() + days);
    return formatDateISO(fallback);
  }
  parsed.setDate(parsed.getDate() + days);
  return formatDateISO(parsed);
}

export function formatDisplayDateUK(isoDate: string): string {
  if (!isoDate) return "-";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export function createUniqueId(): string {
  if (
    typeof globalThis !== "undefined" &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === "function"
  ) {
    return globalThis.crypto.randomUUID();
  }
  return `id-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export function generateReferenceNumber(
  type: DocumentType,
  deterministic = false
): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const seq = deterministic
    ? "01"
    : String(Math.floor(10 + Math.random() * 89));
  const prefix = type === "invoice" ? "HR-INV" : "HR-Q";
  return `${prefix}-${y}${m}${d}-${seq}`;
}

export function formatGBP(amount: number): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(safe);
}

export function calculateQuotationTotals(
  doc: Pick<
    QuotationDocumentData,
    "items" | "discountType" | "discountValue" | "vatRate" | "depositMode" | "depositValue"
  >
): CalculatedTotals {
  const subtotal = doc.items.reduce((sum, item) => {
    const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0;
    const price = Number.isFinite(item.unitPrice)
      ? Math.max(0, item.unitPrice)
      : 0;
    return sum + qty * price;
  }, 0);

  let discountAmount = 0;
  const safeDiscount = Number.isFinite(doc.discountValue)
    ? Math.max(0, doc.discountValue)
    : 0;

  if (doc.discountType === "fixed") {
    discountAmount = Math.min(subtotal, safeDiscount);
  } else if (doc.discountType === "percent") {
    const pct = Math.min(100, safeDiscount);
    discountAmount = (subtotal * pct) / 100;
  }

  const netAfterDiscount = Math.max(0, subtotal - discountAmount);
  const vatAmount = (netAfterDiscount * doc.vatRate) / 100;
  const grandTotal = netAfterDiscount + vatAmount;

  let depositAmount = 0;
  const safeDeposit = Number.isFinite(doc.depositValue)
    ? Math.max(0, doc.depositValue)
    : 0;
  if (doc.depositMode === "fixed") {
    depositAmount = Math.min(grandTotal, safeDeposit);
  } else if (doc.depositMode === "percent") {
    const pct = Math.min(100, safeDeposit);
    depositAmount = (grandTotal * pct) / 100;
  }

  const balanceDue = Math.max(0, grandTotal - depositAmount);

  return {
    subtotal,
    discountAmount,
    netAfterDiscount,
    vatAmount,
    grandTotal,
    depositAmount,
    balanceDue,
  };
}

export function getDefaultNotes(type: DocumentType): string {
  if (type === "invoice") {
    return [
      "Thank you for choosing Houston Roofing. All completed works are carried out to agreed specifications and site left clean and free of debris.",
      "Please quote the invoice reference number when making bank transfer payment.",
    ].join("\n");
  }

  return [
    "1. This quotation is valid for 30 days from the issue date.",
    "2. All waste and stripped roofing materials will be cleared from site unless stated otherwise.",
    "3. Should hidden structural timber decay (e.g. rotten rafters or decking) be uncovered once roof coverings are lifted, this will be photographed and agreed with you before additional remedial work proceeds.",
  ].join("\n");
}

export function createInitialQuotationDocument(
  type: DocumentType = "quotation",
  deterministic = false
): QuotationDocumentData {
  const issueDate = formatDateISO(new Date());
  const dueDate = addDaysISO(issueDate, type === "quotation" ? 30 : 14);

  return {
    id: deterministic ? "draft-initial" : createUniqueId(),
    documentType: type,
    referenceNumber: generateReferenceNumber(type, deterministic),
    issueDate,
    dueDate,
    jobTitle: "",
    company: {
      name: getDisplayName(),
      contactName: business.contactName || "Jordan Houston",
      tagline: business.tagline || "West Yorkshire Roofing Specialists",
      address:
        business.address ||
        business.baseLocation ||
        "Liversedge, Mirfield & Heckmondwike, West Yorkshire",
      phone: business.phone || "",
      email: business.email || "",
      website: business.website.replace(/^https?:\/\//, ""),
      vatNumber: "",
      companyNumber: "",
    },
    customer: {
      name: "",
      companyOrLandlord: "",
      address: "",
      postcode: "",
      phone: "",
      email: "",
    },
    items: [
      {
        id: deterministic ? "item-initial-1" : createUniqueId(),
        title: "Roofing Works",
        description: "",
        quantity: 1,
        unit: "Job",
        unitPrice: 0,
      },
    ],
    discountType: "none",
    discountValue: 0,
    vatRate: 0,
    depositMode: "none",
    depositValue: 0,
    notes: getDefaultNotes(type),
    paymentDetails:
      "Bank Transfer (BACS) · Account details available on confirmation · Payee: Houston Roofing",
  };
}
