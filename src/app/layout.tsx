import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { business, getDisplayName } from "@/config/business";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { AnalyticsLoader } from "@/components/AnalyticsLoader";
import {
  buildRoofingContractorSchema,
  StructuredData,
} from "@/components/StructuredData";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.website),
  title: {
    default: `${getDisplayName()} | Roofing Across Mirfield, Cleckheaton, Brighouse & Leeds`,
    template: `%s | ${getDisplayName()}`,
  },
  description:
    "Reliable roof repairs, new roof installations, flat roofing, chimney repairs, and roofline care across Mirfield, Liversedge, Heckmondwike, Gomersal, Cleckheaton, Brighouse, and Leeds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#252B30] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#D9A441] focus:text-[#172A3A] focus:font-semibold focus:rounded-sm"
        >
          Skip to main content
        </a>

        <StructuredData data={buildRoofingContractorSchema()} />
        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <WhatsAppFloatingButton />
        <CookieConsentBanner />
        <AnalyticsLoader />
      </body>
    </html>
  );
}
