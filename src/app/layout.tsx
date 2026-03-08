import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { COMPANY, SITE_URL } from "@/constants/info";
import { getLocalBusinessJsonLd } from "@/lib/jsonld";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.name} | PVC i ALU Stolarija Sarajevo`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "Više od 20 godina iskustva u izradi i ugradnji premium PVC i ALU stolarije u Sarajevu. REHAU profili, roletne, komarnici i ograde po mjeri.",
  keywords: [...COMPANY.keywords],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "bs_BA",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | PVC i ALU Stolarija Sarajevo`,
    description:
      "Više od 20 godina iskustva u izradi i ugradnji premium PVC i ALU stolarije u Sarajevu. REHAU profili, roletne, komarnici i ograde po mjeri.",
    images: [
      {
        url: "https://i.ibb.co/j9PtDShh/10642bb3-7f2b-484c-9977-a029e75a814d.png",
        width: 1200,
        height: 630,
        alt: "PORTAL-KG Sarajevo - Premium PVC i ALU Stolarija",
      },
    ],
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getLocalBusinessJsonLd();

  return (
    <html lang="bs" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <main id="main-content" className="overflow-x-hidden">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
