"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  addDaysISO,
  calculateQuotationTotals,
  createInitialQuotationDocument,
  createUniqueId,
  formatDisplayDateUK,
  formatGBP,
  generateReferenceNumber,
  getDefaultNotes,
  ROOFING_PRESETS,
  UNIT_OPTIONS,
  type DepositMode,
  type DiscountType,
  type DocumentType,
  type QuotationDocumentData,
  type QuotationLineItem,
  type RoofingLinePreset,
  type VatRate,
} from "@/lib/quotationTypes";
import {
  downloadQuotationPdf,
  preloadQuotationLogo,
  previewQuotationPdfInTab,
} from "@/lib/quotationPdf";

const DRAFTS_STORAGE_KEY = "houston_roofing_admin_quote_drafts_v1";
const COMPANY_PROFILE_KEY = "houston_roofing_admin_company_profile_v1";
const MAX_SAVED_DRAFTS = 25;

interface AdminQuotationBuilderProps {
  adminUsername: string;
}

export function AdminQuotationBuilder({
  adminUsername,
}: AdminQuotationBuilderProps) {
  const router = useRouter();
  const [doc, setDoc] = useState<QuotationDocumentData>(() =>
    createInitialQuotationDocument("quotation", true)
  );
  const [savedDrafts, setSavedDrafts] = useState<QuotationDocumentData[]>([]);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [showDrafts, setShowDrafts] = useState(false);
  const [showCompanyEditor, setShowCompanyEditor] = useState(false);
  const [showOptionalCustomer, setShowOptionalCustomer] = useState(false);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  // Hydrate saved drafts, contractor profile, and cached PDF logo on mount
  useEffect(() => {
    void preloadQuotationLogo();
    const timer = window.setTimeout(() => {
      try {
        const rawDrafts = window.localStorage.getItem(DRAFTS_STORAGE_KEY);
        if (rawDrafts) {
          const parsed = JSON.parse(rawDrafts) as QuotationDocumentData[];
          if (Array.isArray(parsed)) {
            setSavedDrafts(parsed);
          }
        }

        const rawProfile = window.localStorage.getItem(COMPANY_PROFILE_KEY);
        if (rawProfile) {
          const profile = JSON.parse(rawProfile) as {
            company?: QuotationDocumentData["company"];
            paymentDetails?: string;
          };
          if (profile.company || profile.paymentDetails) {
            setDoc((prev) => ({
              ...prev,
              company: profile.company
                ? {
                    ...prev.company,
                    ...profile.company,
                    phone: profile.company.phone?.trim() || prev.company.phone,
                    email: profile.company.email?.trim() || prev.company.email,
                    website:
                      profile.company.website?.trim() || prev.company.website,
                    contactName:
                      profile.company.contactName?.trim() ||
                      prev.company.contactName,
                  }
                : prev.company,
              paymentDetails:
                typeof profile.paymentDetails === "string" &&
                profile.paymentDetails.trim()
                  ? profile.paymentDetails
                  : prev.paymentDetails,
            }));
          }
        }
      } catch {
        // Ignore malformed browser storage
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const totals = useMemo(() => calculateQuotationTotals(doc), [doc]);
  const isInvoice = doc.documentType === "invoice";

  const persistCompanyProfile = (nextDoc: QuotationDocumentData) => {
    try {
      window.localStorage.setItem(
        COMPANY_PROFILE_KEY,
        JSON.stringify({
          company: nextDoc.company,
          paymentDetails: nextDoc.paymentDetails,
        })
      );
    } catch {
      // Ignore storage quota issues
    }
  };

  const saveToDraftHistory = (targetDoc: QuotationDocumentData) => {
    const stamped: QuotationDocumentData = {
      ...targetDoc,
      updatedAt: new Date().toISOString(),
    };
    setSavedDrafts((prev) => {
      const filtered = prev.filter((d) => d.id !== stamped.id);
      const next = [stamped, ...filtered].slice(0, MAX_SAVED_DRAFTS);
      try {
        window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
    persistCompanyProfile(targetDoc);
  };

  const handleDocumentTypeChange = (nextType: DocumentType) => {
    if (nextType === doc.documentType) return;

    setDoc((prev) => {
      const oldDefaultNotes = getDefaultNotes(prev.documentType);
      const shouldSwapNotes =
        !prev.notes.trim() || prev.notes.trim() === oldDefaultNotes.trim();

      const nextRef = prev.referenceNumber.startsWith("HR-")
        ? prev.referenceNumber.replace(
            /^HR-(Q|INV)-/,
            nextType === "invoice" ? "HR-INV-" : "HR-Q-"
          )
        : generateReferenceNumber(nextType);

      return {
        ...prev,
        documentType: nextType,
        referenceNumber: nextRef,
        dueDate: addDaysISO(prev.issueDate, nextType === "quotation" ? 30 : 14),
        notes: shouldSwapNotes ? getDefaultNotes(nextType) : prev.notes,
      };
    });
  };

  const handleConvertToInvoice = () => {
    setDoc((prev) => ({
      ...prev,
      id: createUniqueId(),
      documentType: "invoice",
      referenceNumber: prev.referenceNumber.startsWith("HR-Q-")
        ? prev.referenceNumber.replace(/^HR-Q-/, "HR-INV-")
        : generateReferenceNumber("invoice"),
      issueDate: prev.issueDate,
      dueDate: addDaysISO(prev.issueDate, 14),
      notes: getDefaultNotes("invoice"),
    }));
    setStatusBanner({
      type: "success",
      message:
        "Duplicated details into a new Invoice draft. Review payment details and download PDF.",
    });
  };

  const handleResetNew = (type: DocumentType = doc.documentType) => {
    const fresh = createInitialQuotationDocument(type);
    setDoc((prev) => ({
      ...fresh,
      company: prev.company,
      paymentDetails: prev.paymentDetails,
    }));
    setFormError(null);
    setStatusBanner(null);
    setMobileTab("edit");
  };

  const updateItem = (
    id: string,
    patch: Partial<Omit<QuotationLineItem, "id">>
  ) => {
    setDoc((prev) => ({
      ...prev,
      items: prev.items.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
    setFormError(null);
  };

  const addBlankItem = () => {
    setDoc((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: createUniqueId(),
          title: "",
          description: "",
          quantity: 1,
          unit: "Job",
          unitPrice: 0,
        },
      ],
    }));
  };

  const addPresetItem = (preset: RoofingLinePreset) => {
    setDoc((prev) => {
      const onlyInitialPlaceholder =
        prev.items.length === 1 &&
        prev.items[0].title === "Roofing Works" &&
        !prev.items[0].description.trim() &&
        prev.items[0].unitPrice === 0;

      const newItem: QuotationLineItem = {
        id: createUniqueId(),
        title: preset.title,
        description: preset.description,
        quantity: preset.quantity,
        unit: preset.unit,
        unitPrice: preset.unitPrice,
      };

      return {
        ...prev,
        items: onlyInitialPlaceholder ? [newItem] : [...prev.items, newItem],
      };
    });
    setFormError(null);
  };

  const removeItem = (id: string) => {
    setDoc((prev) => {
      if (prev.items.length <= 1) return prev;
      return {
        ...prev,
        items: prev.items.filter((item) => item.id !== id),
      };
    });
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    setDoc((prev) => {
      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= prev.items.length) return prev;
      const copy = [...prev.items];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return { ...prev, items: copy };
    });
  };

  const validateBeforePdf = (): string | null => {
    if (!doc.referenceNumber.trim()) {
      return "Please enter a quotation or invoice reference number.";
    }
    if (!doc.customer.name.trim() && !doc.customer.companyOrLandlord.trim()) {
      return "Please enter the customer name or landlord/company name.";
    }
    const hasMeaningfulItem = doc.items.some(
      (item) => item.title.trim() || item.description.trim() || item.unitPrice > 0
    );
    if (!hasMeaningfulItem) {
      return "Please enter at least one work item description or amount.";
    }
    return null;
  };

  const runPdfDownload = () => {
    setStatusBanner(null);

    const validationError = validateBeforePdf();
    if (validationError) {
      setFormError(validationError);
      setMobileTab("edit");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setFormError(null);
    try {
      const fileName = downloadQuotationPdf(doc);
      saveToDraftHistory(doc);
      setStatusBanner({
        type: "success",
        message: `Generated and downloaded ${fileName} (${formatGBP(
          totals.grandTotal
        )}).`,
      });
    } catch {
      setStatusBanner({
        type: "error",
        message:
          "Failed to generate the PDF file. Please check entered details and try again.",
      });
    }
  };

  const handleGeneratePdf = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runPdfDownload();
  };

  const handlePreviewPdfTab = () => {
    const validationError = validateBeforePdf();
    if (validationError) {
      setFormError(validationError);
      setMobileTab("edit");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setFormError(null);
    saveToDraftHistory(doc);
    previewQuotationPdfInTab(doc);
  };

  const handleLoadDraft = (draft: QuotationDocumentData) => {
    setDoc(draft);
    setShowDrafts(false);
    setFormError(null);
    setStatusBanner({
      type: "success",
      message: `Loaded saved ${draft.documentType} (${draft.referenceNumber}).`,
    });
  };

  const handleDeleteDraft = (id: string) => {
    setSavedDrafts((prev) => {
      const next = prev.filter((d) => d.id !== id);
      try {
        window.localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout/", { method: "POST" });
    } finally {
      router.refresh();
    }
  };

  return (
    <div className="bg-[#F4F5F6] min-h-[calc(100vh-140px)] pb-24 xl:pb-10">
      {/* Admin Top Bar */}
      <section className="bg-[#172A3A] text-[#FFFFFF] border-b-2 border-[#D9A441]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logos/houston-final-icon.png"
              alt="Houston Roofing emblem"
              width={48}
              height={48}
              className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 object-contain"
            />
            <div>
              <div className="inline-flex items-center gap-2 mb-0.5">
                <span className="w-4 h-[2px] bg-[#D9A441]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D9A441]">
                  Admin Site Tool · {adminUsername}
                </span>
              </div>
              <h1 className="font-heading font-bold text-lg sm:text-3xl text-[#FFFFFF]">
                Quotation &amp; PDF Invoice Generator
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowDrafts((v) => !v)}
              className="min-h-[40px] border border-[#FFFFFF]/25 hover:border-[#D9A441] text-[#FFFFFF] text-xs font-semibold px-2.5 sm:px-3.5 py-2 rounded-sm transition-colors cursor-pointer text-center"
            >
              History ({savedDrafts.length})
            </button>
            <button
              type="button"
              onClick={() => handleResetNew(doc.documentType)}
              className="min-h-[40px] border border-[#FFFFFF]/25 hover:border-[#FFFFFF] text-[#E2E8F0] text-xs font-semibold px-2.5 sm:px-3.5 py-2 rounded-sm transition-colors cursor-pointer text-center"
            >
              New Draft
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="min-h-[40px] bg-[#243B50] hover:bg-[#324D66] text-[#FFFFFF] text-xs font-semibold px-2.5 sm:px-3.5 py-2 rounded-sm transition-colors cursor-pointer text-center"
            >
              {signingOut ? "Exiting..." : "Sign Out"}
            </button>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Edit / Preview Switcher (< xl) */}
      <div className="xl:hidden sticky top-0 z-30 bg-[#FFFFFF] border-b border-[#E2E6EA] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-2">
          <div
            role="tablist"
            aria-label="Mobile view switcher"
            className="grid grid-cols-2 flex-1 bg-[#F4F5F6] p-1 rounded-sm border border-[#E2E6EA]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "edit"}
              onClick={() => setMobileTab("edit")}
              className={`min-h-[38px] text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                mobileTab === "edit"
                  ? "bg-[#172A3A] text-[#FFFFFF]"
                  : "text-[#525D66]"
              }`}
            >
              Edit Details
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === "preview"}
              onClick={() => setMobileTab("preview")}
              className={`min-h-[38px] text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                mobileTab === "preview"
                  ? "bg-[#172A3A] text-[#FFFFFF]"
                  : "text-[#525D66]"
              }`}
            >
              Preview A4
            </button>
          </div>

          <div className="text-right pl-2 shrink-0">
            <span className="block text-[10px] uppercase tracking-wider text-[#525D66] font-semibold">
              {isInvoice ? "Invoice" : "Quote"}
            </span>
            <span className="font-heading font-bold text-sm text-[#172A3A]">
              {formatGBP(totals.grandTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Saved Drafts Drawer */}
      {showDrafts && (
        <section className="bg-[#FFFFFF] border-b border-[#E2E6EA]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-heading font-bold text-sm text-[#172A3A] uppercase tracking-[0.08em]">
                Saved Quotations &amp; Invoices (This Device)
              </h2>
              <button
                type="button"
                onClick={() => setShowDrafts(false)}
                className="min-h-[36px] px-2 text-xs font-semibold text-[#525D66] hover:text-[#172A3A] underline cursor-pointer"
              >
                Close
              </button>
            </div>
            {savedDrafts.length === 0 ? (
              <p className="text-xs text-[#525D66]">
                No saved documents yet. Every PDF you generate is stored here for quick reuse on site.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {savedDrafts.map((draft) => {
                  const draftTotals = calculateQuotationTotals(draft);
                  return (
                    <div
                      key={draft.id}
                      className="border border-[#E2E6EA] rounded-sm p-3.5 bg-[#F4F5F6] flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#172A3A] text-[#D9A441]">
                            {draft.documentType}
                          </span>
                          <span className="text-xs font-semibold text-[#172A3A]">
                            {formatGBP(draftTotals.grandTotal)}
                          </span>
                        </div>
                        <p className="mt-2 font-heading font-bold text-sm text-[#172A3A] truncate">
                          {draft.customer.name ||
                            draft.customer.companyOrLandlord ||
                            "Unnamed Customer"}
                        </p>
                        <p className="text-xs text-[#525D66] truncate">
                          {draft.referenceNumber} ·{" "}
                          {formatDisplayDateUK(draft.issueDate)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-[#E2E6EA]">
                        <button
                          type="button"
                          onClick={() => handleLoadDraft(draft)}
                          className="min-h-[38px] px-3 bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-xs font-semibold text-[#172A3A] hover:border-[#172A3A] cursor-pointer"
                        >
                          Load
                        </button>
                        <button
                          type="button"
                          onClick={() => downloadQuotationPdf(draft)}
                          className="min-h-[38px] px-3 bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-xs font-semibold text-[#C38F2E] hover:border-[#C38F2E] cursor-pointer"
                        >
                          PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteDraft(draft.id)}
                          className="ml-auto min-h-[38px] px-3 text-xs font-semibold text-[#991B1B] hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-8">
        {statusBanner && (
          <div
            role="status"
            className={`mb-5 p-4 rounded-sm border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
              statusBanner.type === "success"
                ? "bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]"
                : "bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]"
            }`}
          >
            <p className="text-sm font-medium">{statusBanner.message}</p>
            {statusBanner.type === "success" && (
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePreviewPdfTab}
                  className="min-h-[40px] bg-[#FFFFFF] border border-[#065F46]/25 text-[#065F46] text-xs font-semibold px-3.5 py-2 rounded-sm hover:bg-[#F0FDF4] cursor-pointer"
                >
                  Open PDF Tab
                </button>
                {!isInvoice && (
                  <button
                    type="button"
                    onClick={handleConvertToInvoice}
                    className="min-h-[40px] bg-[#172A3A] text-[#FFFFFF] text-xs font-semibold px-3.5 py-2 rounded-sm hover:bg-[#243B50] cursor-pointer"
                  >
                    Convert to Invoice
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <form
          id="admin-quotation-form"
          onSubmit={handleGeneratePdf}
          noValidate
          className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-start"
        >
          {/* Left Form Column (Hidden on mobile when Preview tab is selected) */}
          <div
            className={`xl:col-span-7 space-y-5 sm:space-y-6 ${
              mobileTab === "preview" ? "hidden xl:block" : "block"
            }`}
          >
            {formError && (
              <div
                role="alert"
                className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm font-medium px-4 py-3 rounded-sm"
              >
                {formError}
              </div>
            )}

            {/* 1. Document Type & Reference */}
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-4 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E6EA]">
                <div>
                  <h2 className="font-heading font-bold text-base sm:text-lg text-[#172A3A]">
                    1. Document Type &amp; Dates
                  </h2>
                  <p className="text-xs text-[#525D66]">
                    Switch between customer quotation and final PDF invoice.
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Document Type"
                  className="grid grid-cols-2 sm:inline-flex rounded-sm border border-[#E2E6EA] bg-[#F4F5F6] p-1 w-full sm:w-auto"
                >
                  <button
                    type="button"
                    onClick={() => handleDocumentTypeChange("quotation")}
                    className={`min-h-[40px] px-4 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                      !isInvoice
                        ? "bg-[#172A3A] text-[#FFFFFF]"
                        : "text-[#525D66] hover:text-[#172A3A]"
                    }`}
                  >
                    Quotation
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDocumentTypeChange("invoice")}
                    className={`min-h-[40px] px-4 py-1.5 text-xs font-semibold rounded-sm transition-colors cursor-pointer ${
                      isInvoice
                        ? "bg-[#172A3A] text-[#FFFFFF]"
                        : "text-[#525D66] hover:text-[#172A3A]"
                    }`}
                  >
                    Invoice
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label
                    htmlFor="ref-number"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Reference No.
                  </label>
                  <input
                    id="ref-number"
                    type="text"
                    value={doc.referenceNumber}
                    onChange={(e) =>
                      setDoc((prev) => ({
                        ...prev,
                        referenceNumber: e.target.value,
                      }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 sm:col-span-2 gap-3.5">
                  <div>
                    <label
                      htmlFor="issue-date"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                    >
                      Issue Date
                    </label>
                    <input
                      id="issue-date"
                      type="date"
                      value={doc.issueDate}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          issueDate: e.target.value,
                        }))
                      }
                      className="w-full min-h-[44px] px-2.5 sm:px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="due-date"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                    >
                      {isInvoice ? "Due Date" : "Valid Until"}
                    </label>
                    <input
                      id="due-date"
                      type="date"
                      value={doc.dueDate}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          dueDate: e.target.value,
                        }))
                      }
                      className="w-full min-h-[44px] px-2.5 sm:px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="job-title"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                >
                  Project / Site Summary (Optional)
                </label>
                <input
                  id="job-title"
                  type="text"
                  value={doc.jobTitle}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, jobTitle: e.target.value }))
                  }
                  placeholder="e.g. Rear slate repair & chimney flashing – Mirfield"
                  className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                />
              </div>
            </div>

            {/* 2. Customer & Property Details */}
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E6EA]">
                <div>
                  <h2 className="font-heading font-bold text-base sm:text-lg text-[#172A3A]">
                    2. Customer &amp; Property
                  </h2>
                  <p className="text-xs text-[#525D66]">
                    Shown in Prepared For / Bill To on the PDF.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCompanyEditor((v) => !v)}
                  className="min-h-[36px] px-2.5 text-xs font-semibold text-[#172A3A] bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm hover:border-[#172A3A] cursor-pointer"
                >
                  {showCompanyEditor
                    ? "Hide Contractor Info"
                    : "Edit Business / VAT"}
                </button>
              </div>

              {showCompanyEditor && (
                <div className="bg-[#F4F5F6] border border-[#E2E6EA] rounded-sm p-3.5 sm:p-4 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#172A3A]">
                    Contractor Details ({doc.company.name})
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      aria-label="Business name"
                      value={doc.company.name}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, name: e.target.value },
                        }))
                      }
                      placeholder="Business name"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      aria-label="Business tagline"
                      value={doc.company.tagline}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, tagline: e.target.value },
                        }))
                      }
                      placeholder="Tagline"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="tel"
                      inputMode="tel"
                      aria-label="Business telephone"
                      value={doc.company.phone}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, phone: e.target.value },
                        }))
                      }
                      placeholder="Business telephone"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="email"
                      inputMode="email"
                      aria-label="Business email"
                      value={doc.company.email}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, email: e.target.value },
                        }))
                      }
                      placeholder="Business email"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      aria-label="Business website"
                      value={doc.company.website}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, website: e.target.value },
                        }))
                      }
                      placeholder="Website (e.g. www.houstonroofings.co.uk)"
                      className="sm:col-span-2 min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      aria-label="Business address"
                      value={doc.company.address}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: { ...prev.company, address: e.target.value },
                        }))
                      }
                      placeholder="Business address (e.g. Leeds, West Yorkshire)"
                      className="sm:col-span-2 min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      aria-label="VAT number"
                      value={doc.company.vatNumber}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: {
                            ...prev.company,
                            vatNumber: e.target.value,
                          },
                        }))
                      }
                      placeholder="VAT number (optional)"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                    <input
                      type="text"
                      aria-label="Company registration number"
                      value={doc.company.companyNumber}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          company: {
                            ...prev.company,
                            companyNumber: e.target.value,
                          },
                        }))
                      }
                      placeholder="Company No. (optional)"
                      className="min-h-[44px] px-3 py-2 text-base sm:text-xs border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="customer-name"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Customer Name *
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    autoComplete="name"
                    value={doc.customer.name}
                    onChange={(e) => {
                      setFormError(null);
                      setDoc((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, name: e.target.value },
                      }));
                    }}
                    placeholder="e.g. Mr & Mrs Harrison"
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="customer-postcode"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Postcode
                  </label>
                  <input
                    id="customer-postcode"
                    type="text"
                    autoComplete="postal-code"
                    value={doc.customer.postcode}
                    onChange={(e) =>
                      setDoc((prev) => ({
                        ...prev,
                        customer: {
                          ...prev.customer,
                          postcode: e.target.value.toUpperCase(),
                        },
                      }))
                    }
                    placeholder="e.g. LS6 3AA"
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none uppercase"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="customer-address"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Property Address
                  </label>
                  <input
                    id="customer-address"
                    type="text"
                    autoComplete="street-address"
                    value={doc.customer.address}
                    onChange={(e) =>
                      setDoc((prev) => ({
                        ...prev,
                        customer: { ...prev.customer, address: e.target.value },
                      }))
                    }
                    placeholder="House number & street, Leeds"
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowOptionalCustomer((v) => !v)}
                className="text-xs font-semibold text-[#172A3A] underline underline-offset-4 py-1 cursor-pointer"
              >
                {showOptionalCustomer
                  ? "Hide optional contact fields"
                  : "+ Add Landlord / Phone / Email (Optional)"}
              </button>

              {showOptionalCustomer && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                  <div>
                    <label
                      htmlFor="customer-company"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                    >
                      Landlord / Company
                    </label>
                    <input
                      id="customer-company"
                      type="text"
                      value={doc.customer.companyOrLandlord}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          customer: {
                            ...prev.customer,
                            companyOrLandlord: e.target.value,
                          },
                        }))
                      }
                      placeholder="Optional"
                      className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                    >
                      Customer Phone
                    </label>
                    <input
                      id="customer-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={doc.customer.phone}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          customer: { ...prev.customer, phone: e.target.value },
                        }))
                      }
                      placeholder="Optional"
                      className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="customer-email"
                      className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                    >
                      Customer Email
                    </label>
                    <input
                      id="customer-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={doc.customer.email}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          customer: { ...prev.customer, email: e.target.value },
                        }))
                      }
                      placeholder="Optional"
                      className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* 3. Line Items & Pricing */}
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-4 sm:p-6 space-y-4">
              <div className="pb-3 border-b border-[#E2E6EA]">
                <h2 className="font-heading font-bold text-base sm:text-lg text-[#172A3A]">
                  3. Work Description &amp; Amounts
                </h2>
                <p className="text-xs text-[#525D66]">
                  Tap a quick preset or type custom roofing items and amounts below.
                </p>

                <div className="mt-3 flex overflow-x-auto sm:flex-wrap gap-2 pb-1.5">
                  {ROOFING_PRESETS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => addPresetItem(preset)}
                      className="shrink-0 min-h-[40px] text-xs font-semibold bg-[#F4F5F6] hover:bg-[#172A3A] text-[#172A3A] hover:text-[#FFFFFF] border border-[#E2E6EA] px-3 py-2 rounded-sm transition-colors cursor-pointer"
                    >
                      + {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {doc.items.map((item, idx) => {
                  const lineTotal =
                    Math.max(0, item.quantity) * Math.max(0, item.unitPrice);
                  return (
                    <div
                      key={item.id}
                      className="border border-[#E2E6EA] rounded-sm p-3.5 sm:p-4 bg-[#FAFBFB] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#172A3A]">
                          Item #{idx + 1} · {formatGBP(lineTotal)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => moveItem(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move item ${idx + 1} up`}
                            className="min-h-[36px] px-2.5 bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-xs font-medium text-[#525D66] hover:text-[#172A3A] disabled:opacity-35 cursor-pointer"
                          >
                            Up
                          </button>
                          <button
                            type="button"
                            onClick={() => moveItem(idx, 1)}
                            disabled={idx === doc.items.length - 1}
                            aria-label={`Move item ${idx + 1} down`}
                            className="min-h-[36px] px-2.5 bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm text-xs font-medium text-[#525D66] hover:text-[#172A3A] disabled:opacity-35 cursor-pointer"
                          >
                            Down
                          </button>
                          {doc.items.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="min-h-[36px] px-2.5 bg-[#FEF2F2] border border-[#FECACA] rounded-sm text-xs font-semibold text-[#991B1B] cursor-pointer"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#525D66] mb-1">
                          Work Item Heading
                        </label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) =>
                            updateItem(item.id, { title: e.target.value })
                          }
                          placeholder="e.g. Ridge Tile Re-bedding & Flashing Repair"
                          className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] focus:border-[#172A3A] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#525D66] mb-1">
                          Detailed Scope Description
                        </label>
                        <textarea
                          rows={3}
                          value={item.description}
                          onChange={(e) =>
                            updateItem(item.id, { description: e.target.value })
                          }
                          placeholder="Describe materials, preparation, installation method, and clearance included..."
                          className="w-full px-3 py-2.5 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] focus:border-[#172A3A] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
                        <div>
                          <label className="block text-xs font-semibold text-[#525D66] mb-1">
                            Qty
                          </label>
                          <input
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="0.5"
                            value={item.quantity}
                            onFocus={(e) => e.currentTarget.select()}
                            onChange={(e) =>
                              updateItem(item.id, {
                                quantity:
                                  Number.parseFloat(e.target.value) || 0,
                              })
                            }
                            className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] focus:border-[#172A3A] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#525D66] mb-1">
                            Unit
                          </label>
                          <select
                            value={item.unit}
                            onChange={(e) =>
                              updateItem(item.id, { unit: e.target.value })
                            }
                            className="w-full min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] focus:border-[#172A3A] focus:outline-none"
                          >
                            {UNIT_OPTIONS.map((unit) => (
                              <option key={unit} value={unit}>
                                {unit}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#525D66] mb-1">
                            Amount (£)
                          </label>
                          <input
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="0.01"
                            value={item.unitPrice}
                            onFocus={(e) => {
                              if (item.unitPrice === 0) {
                                e.currentTarget.select();
                              }
                            }}
                            onChange={(e) =>
                              updateItem(item.id, {
                                unitPrice:
                                  Number.parseFloat(e.target.value) || 0,
                              })
                            }
                            className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF] focus:border-[#172A3A] focus:outline-none"
                          />
                        </div>

                        <div className="min-h-[44px] bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm px-3 py-1.5 text-right flex flex-col justify-center">
                          <span className="block text-[10px] font-semibold uppercase text-[#525D66]">
                            Line Total
                          </span>
                          <span className="text-sm font-bold text-[#172A3A]">
                            {formatGBP(lineTotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={addBlankItem}
                className="w-full min-h-[44px] border border-dashed border-[#172A3A]/40 hover:border-[#172A3A] bg-[#F4F5F6] hover:bg-[#E2E6EA]/50 text-[#172A3A] text-xs font-semibold py-2.5 rounded-sm transition-colors cursor-pointer"
              >
                + Add Another Work Item
              </button>
            </div>

            {/* 4. VAT, Discount, Deposit & Notes */}
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm p-4 sm:p-6 space-y-4">
              <h2 className="font-heading font-bold text-base sm:text-lg text-[#172A3A] pb-3 border-b border-[#E2E6EA]">
                4. Tax, Deposit &amp; Terms
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label
                    htmlFor="vat-rate"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    UK VAT Rate
                  </label>
                  <select
                    id="vat-rate"
                    value={doc.vatRate}
                    onChange={(e) =>
                      setDoc((prev) => ({
                        ...prev,
                        vatRate: Number(e.target.value) as VatRate,
                      }))
                    }
                    className="w-full min-h-[44px] px-3 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                  >
                    <option value={0}>No VAT (Not Registered)</option>
                    <option value={20}>20% Standard VAT</option>
                    <option value={5}>5% Reduced VAT</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="discount-type"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Discount
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="discount-type"
                      value={doc.discountType}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          discountType: e.target.value as DiscountType,
                        }))
                      }
                      className="min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    >
                      <option value="none">None</option>
                      <option value="fixed">£ Fixed</option>
                      <option value="percent">% Off</option>
                    </select>
                    {doc.discountType !== "none" && (
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.01"
                        aria-label="Discount value"
                        value={doc.discountValue}
                        onFocus={(e) => {
                          if (doc.discountValue === 0) {
                            e.currentTarget.select();
                          }
                        }}
                        onChange={(e) =>
                          setDoc((prev) => ({
                            ...prev,
                            discountValue:
                              Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                        className="w-full min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="deposit-mode"
                    className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                  >
                    Deposit Schedule
                  </label>
                  <div className="flex gap-2">
                    <select
                      id="deposit-mode"
                      value={doc.depositMode}
                      onChange={(e) =>
                        setDoc((prev) => ({
                          ...prev,
                          depositMode: e.target.value as DepositMode,
                        }))
                      }
                      className="min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                    >
                      <option value="none">None</option>
                      <option value="percent">% Deposit</option>
                      <option value="fixed">£ Deposit</option>
                    </select>
                    {doc.depositMode !== "none" && (
                      <input
                        type="number"
                        inputMode="decimal"
                        min="0"
                        step="0.01"
                        aria-label="Deposit value"
                        value={doc.depositValue}
                        onFocus={(e) => {
                          if (doc.depositValue === 0) {
                            e.currentTarget.select();
                          }
                        }}
                        onChange={(e) =>
                          setDoc((prev) => ({
                            ...prev,
                            depositValue:
                              Number.parseFloat(e.target.value) || 0,
                          }))
                        }
                        className="w-full min-h-[44px] px-2.5 py-2 text-base sm:text-sm border border-[#E2E6EA] rounded-sm bg-[#FFFFFF]"
                      />
                    )}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="doc-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                >
                  {isInvoice
                    ? "Invoice Notes & Warranty"
                    : "Quotation Terms, Exclusions & Notes"}
                </label>
                <textarea
                  id="doc-notes"
                  rows={4}
                  value={doc.notes}
                  onChange={(e) =>
                    setDoc((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  className="w-full px-3 py-2.5 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="payment-details"
                  className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#525D66] mb-1.5"
                >
                  Payment Details (BACS / Bank Transfer Instructions)
                </label>
                <textarea
                  id="payment-details"
                  rows={2}
                  value={doc.paymentDetails}
                  onChange={(e) =>
                    setDoc((prev) => ({
                      ...prev,
                      paymentDetails: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2.5 text-base sm:text-sm border border-[#E2E6EA] rounded-sm focus:border-[#172A3A] focus:outline-none"
                />
              </div>

              {/* Desktop Bottom Generate Action Bar */}
              <div className="hidden xl:flex pt-4 border-t border-[#E2E6EA] items-center justify-between gap-3">
                <div>
                  <span className="block text-xs text-[#525D66]">
                    {isInvoice ? "Total Invoice Due" : "Total Quotation"}
                  </span>
                  <span className="font-heading font-bold text-2xl text-[#172A3A]">
                    {formatGBP(totals.grandTotal)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handlePreviewPdfTab}
                    className="border border-[#172A3A] text-[#172A3A] hover:bg-[#F4F5F6] font-semibold text-sm px-4 py-3 rounded-sm transition-colors cursor-pointer"
                  >
                    Open PDF Tab
                  </button>
                  <button
                    type="submit"
                    className="bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-semibold text-sm px-6 py-3 rounded-sm transition-colors shadow-sm cursor-pointer"
                  >
                    Generate &amp; Download PDF{" "}
                    {isInvoice ? "Invoice" : "Quotation"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live A4 Preview Column (Visible on xl+, or on mobile when Preview tab selected) */}
          <div
            className={`xl:col-span-5 xl:sticky xl:top-6 space-y-4 ${
              mobileTab === "preview" ? "block" : "hidden xl:block"
            }`}
          >
            <div className="bg-[#FFFFFF] border border-[#E2E6EA] rounded-sm shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-[#F4F5F6] border-b border-[#E2E6EA] flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#172A3A]">
                  Live A4 Document Preview
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePreviewPdfTab}
                    className="min-h-[36px] border border-[#172A3A]/30 text-[#172A3A] text-xs font-semibold px-3 py-1.5 rounded-sm hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Open PDF
                  </button>
                  <button
                    type="submit"
                    className="hidden sm:inline-flex items-center min-h-[36px] bg-[#172A3A] hover:bg-[#243B50] text-[#FFFFFF] text-xs font-semibold px-3 py-1.5 rounded-sm transition-colors cursor-pointer"
                  >
                    Download PDF
                  </button>
                </div>
              </div>

              {/* A4 Sheet Preview */}
              <div className="p-3 sm:p-5 bg-[#E8ECEF]">
                <div className="bg-[#FFFFFF] border border-[#CBD5E1] shadow-md text-[#252B30] text-xs overflow-hidden">
                  {/* PDF Header Mirror */}
                  <div className="bg-[#172A3A] text-[#FFFFFF] p-4 sm:p-5 border-b-[3px] border-[#D9A441] flex flex-col sm:flex-row sm:justify-between gap-3">
                    <div className="min-w-0">
                      <Image
                        src="/images/logos/houston-final-logo.png"
                        alt={doc.company.name || "Houston Roofing"}
                        width={1516}
                        height={402}
                        className="h-11 sm:h-12 w-auto object-contain"
                      />
                      {(doc.company.phone || doc.company.email || doc.company.website) && (
                        <p className="mt-1.5 text-[10px] text-[#CBD5E1] break-words">
                          {[doc.company.phone, doc.company.email, doc.company.website]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}
                    </div>

                    <div className="sm:text-right shrink-0 border-t border-[#FFFFFF]/10 pt-2 sm:border-t-0 sm:pt-0">
                      <p className="font-heading font-extrabold text-sm text-[#D9A441] tracking-wider">
                        {isInvoice ? "INVOICE" : "QUOTATION"}
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold">
                        Ref: {doc.referenceNumber || "DRAFT"}
                      </p>
                      <p className="text-[10px] text-[#CBD5E1]">
                        Issued: {formatDisplayDateUK(doc.issueDate)}
                      </p>
                      <p className="text-[10px] text-[#CBD5E1]">
                        {isInvoice ? "Due" : "Valid"}:{" "}
                        {formatDisplayDateUK(doc.dueDate)}
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="bg-[#F4F5F6] border border-[#E2E6EA] p-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#525D66] mb-1">
                          {isInvoice ? "Bill To" : "Prepared For"}
                        </p>
                        <p className="font-bold text-[#172A3A]">
                          {doc.customer.name || "Customer Name"}
                        </p>
                        {doc.customer.companyOrLandlord && (
                          <p className="text-[11px]">
                            {doc.customer.companyOrLandlord}
                          </p>
                        )}
                        {doc.customer.address && (
                          <p className="text-[11px]">{doc.customer.address}</p>
                        )}
                        {doc.customer.postcode && (
                          <p className="text-[11px] font-medium">
                            {doc.customer.postcode}
                          </p>
                        )}
                        {doc.customer.phone && (
                          <p className="text-[10px] text-[#525D66] mt-0.5">
                            Tel: {doc.customer.phone}
                          </p>
                        )}
                      </div>

                      <div className="bg-[#F4F5F6] border border-[#E2E6EA] p-3">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#525D66] mb-1">
                          Contractor
                        </p>
                        <p className="font-bold text-[#172A3A]">
                          {doc.company.name || "Houston Roofing"}
                        </p>
                        {doc.company.contactName && (
                          <p className="text-[11px] font-medium text-[#252B30]">
                            {doc.company.contactName}
                          </p>
                        )}
                        {doc.company.address && (
                          <p className="text-[11px]">{doc.company.address}</p>
                        )}
                        {doc.company.phone && (
                          <p className="text-[10px] text-[#525D66]">
                            Tel: {doc.company.phone}
                          </p>
                        )}
                        {doc.company.email && (
                          <p className="text-[10px] text-[#525D66] break-all">
                            Email: {doc.company.email}
                          </p>
                        )}
                        {doc.company.website && (
                          <p className="text-[10px] text-[#525D66] break-all">
                            Web: {doc.company.website}
                          </p>
                        )}
                        {doc.company.vatNumber && (
                          <p className="text-[10px] text-[#525D66]">
                            VAT: {doc.company.vatNumber}
                          </p>
                        )}
                      </div>
                    </div>

                    {doc.jobTitle.trim() && (
                      <div className="bg-[#FAF8F2] border border-[#E2E6EA] border-l-[3px] border-l-[#D9A441] px-3 py-2">
                        <span className="block text-[9px] font-bold uppercase text-[#525D66]">
                          Project Summary
                        </span>
                        <span className="font-semibold text-[#172A3A] text-[11px]">
                          {doc.jobTitle}
                        </span>
                      </div>
                    )}

                    {/* Preview Table */}
                    <div className="border border-[#E2E6EA]">
                      <div className="bg-[#172A3A] text-[#FFFFFF] px-3 py-1.5 grid grid-cols-12 text-[9px] font-bold uppercase tracking-wider">
                        <span className="col-span-6 sm:col-span-7">
                          Item &amp; Scope
                        </span>
                        <span className="col-span-2 text-right">Qty</span>
                        <span className="col-span-4 sm:col-span-3 text-right">
                          Amount
                        </span>
                      </div>
                      <div className="divide-y divide-[#E2E6EA]">
                        {doc.items.map((item, idx) => (
                          <div
                            key={item.id}
                            className="px-3 py-2 grid grid-cols-12 gap-2 items-start"
                          >
                            <div className="col-span-6 sm:col-span-7 min-w-0">
                              <p className="font-bold text-[11px] text-[#172A3A] break-words">
                                {item.title.trim() || `Item ${idx + 1}`}
                              </p>
                              {item.description.trim() && (
                                <p className="text-[10px] text-[#525D66] whitespace-pre-line mt-0.5 leading-snug break-words">
                                  {item.description}
                                </p>
                              )}
                            </div>
                            <span className="col-span-2 text-right text-[10px]">
                              {item.quantity} {item.unit}
                            </span>
                            <span className="col-span-4 sm:col-span-3 text-right font-bold text-[11px] text-[#172A3A]">
                              {formatGBP(item.quantity * item.unitPrice)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Preview Totals */}
                    <div className="flex justify-end">
                      <div className="w-full sm:w-56 border border-[#E2E6EA]">
                        <div className="p-2.5 bg-[#F4F5F6] space-y-1 text-[11px]">
                          <div className="flex justify-between">
                            <span className="text-[#525D66]">Subtotal</span>
                            <span className="font-semibold">
                              {formatGBP(totals.subtotal)}
                            </span>
                          </div>
                          {totals.discountAmount > 0 && (
                            <div className="flex justify-between">
                              <span className="text-[#525D66]">Discount</span>
                              <span className="font-semibold">
                                -{formatGBP(totals.discountAmount)}
                              </span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-[#525D66]">
                              {doc.vatRate > 0
                                ? `VAT (${doc.vatRate}%)`
                                : "VAT (N/A)"}
                            </span>
                            <span className="font-semibold">
                              {formatGBP(totals.vatAmount)}
                            </span>
                          </div>
                        </div>
                        <div className="bg-[#172A3A] text-[#FFFFFF] border-l-[3px] border-l-[#D9A441] px-2.5 py-2 flex justify-between items-center font-bold">
                          <span className="text-[11px]">
                            {isInvoice ? "TOTAL DUE" : "TOTAL"}
                          </span>
                          <span className="text-sm text-[#D9A441]">
                            {formatGBP(totals.grandTotal)}
                          </span>
                        </div>
                        {totals.depositAmount > 0 && (
                          <div className="px-2.5 py-1.5 bg-[#FAF8F2] text-[10px] space-y-0.5 border-t border-[#E2E6EA]">
                            <div className="flex justify-between">
                              <span className="text-[#525D66]">Deposit</span>
                              <span className="font-semibold text-[#172A3A]">
                                {formatGBP(totals.depositAmount)}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#525D66]">Balance</span>
                              <span className="font-semibold">
                                {formatGBP(totals.balanceDue)}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {doc.notes.trim() && (
                      <div className="pt-2 border-t border-[#E2E6EA]">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-[#172A3A] mb-1">
                          {isInvoice ? "Invoice Notes" : "Terms & Notes"}
                        </p>
                        <p className="text-[10px] text-[#525D66] whitespace-pre-line leading-relaxed">
                          {doc.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Thumb-Friendly Sticky Mobile Bottom Action Dock (< xl) */}
      <div className="xl:hidden fixed bottom-0 inset-x-0 z-30 bg-[#172A3A] text-[#FFFFFF] border-t-2 border-[#D9A441] shadow-2xl px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="block text-[10px] uppercase tracking-wider text-[#CBD5E1]">
              {isInvoice ? "Invoice Due" : "Quote Total"}
            </span>
            <span className="block font-heading font-bold text-lg text-[#FFFFFF] truncate">
              {formatGBP(totals.grandTotal)}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setMobileTab((prev) => (prev === "edit" ? "preview" : "edit"))
              }
              className="min-h-[44px] border border-[#FFFFFF]/30 text-[#FFFFFF] text-xs font-semibold px-3.5 py-2 rounded-sm cursor-pointer"
            >
              {mobileTab === "edit" ? "Preview" : "Edit"}
            </button>
            <button
              type="button"
              onClick={runPdfDownload}
              className="min-h-[44px] bg-[#D9A441] hover:bg-[#C38F2E] text-[#172A3A] font-bold text-xs sm:text-sm px-4 py-2 rounded-sm shadow-sm cursor-pointer"
            >
              Download PDF {isInvoice ? "Invoice" : "Quote"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
