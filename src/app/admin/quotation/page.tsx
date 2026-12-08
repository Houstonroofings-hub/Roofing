import type { Metadata } from "next";
import { getDisplayName } from "@/config/business";
import { getAdminSession } from "@/lib/adminAuth";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminQuotationBuilder } from "@/components/admin/AdminQuotationBuilder";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Admin Quotation Portal | ${getDisplayName()}`,
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminQuotationPage() {
  const session = await getAdminSession();

  if (!session.authenticated) {
    return <AdminLoginForm isConfigured={session.configured} />;
  }

  return (
    <AdminQuotationBuilder adminUsername={session.username || "admin"} />
  );
}
