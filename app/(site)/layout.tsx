import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "../globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PromoBanner } from "@/components/PromoBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import { FACEBOOK_URL } from "@/lib/default-content";
import { getSiteContent } from "@/lib/content";

const display = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const sans = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
});

const DESCRIPTION =
  "Sveznalica – akademska i obrazovna podrška studentima: seminarski, diplomski i master radovi, metodičke pripreme, dnevnici prakse, prezentacije, ankete, CV i motivaciona pisma. Sve online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} – akademska i obrazovna podrška`, template: `%s | ${SITE_NAME}` },
  description: DESCRIPTION,
  keywords: [
    "seminarski radovi", "diplomski rad", "master rad", "metodičke pripreme", "dnevnik prakse",
    "praktikum", "PowerPoint prezentacije", "CV", "motivaciono pismo", "Sveznalica",
  ],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} – akademska i obrazovna podrška`,
    description: DESCRIPTION,
    images: [{ url: "/brand-cover.jpg", width: 1104, height: 1456, alt: "Sveznalica" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand-cover.jpg"] },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
  icons: { icon: "/brand-cover.jpg" },
};

export const viewport: Viewport = { themeColor: "#fcecee", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const site = await getSiteContent();
  return (
    <html lang="sr" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen flex flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: SITE_NAME,
            url: SITE_URL,
            description: DESCRIPTION,
            email: site.email,
            areaServed: "RS",
            sameAs: [`https://www.instagram.com/${site.instagram}/`, FACEBOOK_URL],
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: "sr-RS",
          }}
        />
        <PromoBanner />
        <Header />
        <ScrollReveal />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
