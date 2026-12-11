import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";

import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildOrganizationGraphSchema, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: `${SITE_NAME} | Enterprise AI, Cybersecurity & Custom Software`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Good As Gold Cyber Technologies Inc. builds production AI & LLM systems, zero-trust cybersecurity, custom software, data platforms, and global engineering teams.",
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: `${SITE_NAME} | Enterprise AI, Cybersecurity & Custom Software`,
    description:
      "Production AI & LLM systems, zero-trust cybersecurity, custom software engineering, data analytics, and global IT staff augmentation.",
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Enterprise AI, Cybersecurity & Custom Software`,
    description:
      "Production AI & LLM systems, zero-trust cybersecurity, custom software engineering, data analytics, and global IT staff augmentation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationGraphSchema = buildOrganizationGraphSchema();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#06070a] text-stone-100 antialiased selection:bg-[#d7b57a]/40 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#d7b57a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0a0b0d]"
        >
          Skip to main content
        </a>
        <JsonLd data={organizationGraphSchema} />
        <div className="relative min-h-screen overflow-x-clip">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(215,181,122,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(77,94,121,0.18),transparent_25%)]" />
          <div className="relative z-10">
            <SiteHeader />
            <div id="main-content">{children}</div>
            <SiteFooter />
          </div>
        </div>
      </body>
    </html>
  );
}
