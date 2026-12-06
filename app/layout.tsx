import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import StickyMobileBar from "@/components/StickyMobileBar";
import TrackingProvider from "@/components/TrackingProvider";
import { generateLocalBusinessSchema, generateWebSiteSchema } from "@/lib/schema";
import { SITE } from "@/lib/data/site";

const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const gscVerificationToken = (
  process.env.NEXT_PUBLIC_GSC_VERIFICATION || "kd4nGPhUnIodBdMqvgJ-4SVHnKd-RTsVEmolmP3f4Mc"
).trim();

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.name} | Balcony Nets & Grills in ${SITE.city}`,
  description: `Custom balcony safety nets, child & pet mesh, pigeon netting, and SS316 invisible grills in Hyderabad & Secunderabad. Call ${SITE.phoneDisplay}.`,
  keywords: [
    "safety nets in hyderabad",
    "invisible grills in hyderabad",
    "balcony safety nets",
    "pigeon nets",
    SITE.name.toLowerCase(),
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  ...(gscVerificationToken ? { verification: { google: gscVerificationToken } } : {}),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    images: [
      {
        url: "/images/msn-og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE.name} in ${SITE.city}`,
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/images/msn-og-image.png"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icon-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredPayload = [generateLocalBusinessSchema(), generateWebSiteSchema()];

  return (
    <html lang="en-IN" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-MPMNPL5D"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date());`,
          }}
        />
        <meta name="theme-color" content="#B5472D" />
        {structuredPayload.map((node, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(node) }}
          />
        ))}
      </head>
      <body className="antialiased bg-white text-[#2B2F36]">
        <a href="#primary-view" className="skip-to-content">
          Jump to main section
        </a>
        <Header />
        <main id="primary-view">{children}</main>
        <Footer />
        <ScrollToTop />
        <StickyMobileBar />
        <TrackingProvider />

        {/* Fixed Quick Actions (Desktop only; mobile uses StickyMobileBar) */}
        <aside
          aria-label="Quick direct contact"
          className="hidden md:flex fixed bottom-6 right-6 z-50 flex-col items-center gap-3"
        >
          <a
            href={SITE.phoneHref}
            aria-label={`Telephone ${SITE.name}`}
            className="group relative w-13 h-13 sm:w-14 sm:h-14 text-white rounded-full shadow-[0_8px_25px_rgba(181,71,45,0.4)] flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
          >
            <span className="absolute inset-0 rounded-full bg-[#B5472D] animate-ping opacity-25" />
            <svg className="w-6 h-6 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            <span className="absolute right-16 bg-[#2B2F36] text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
              Call Helpline
            </span>
          </a>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open WhatsApp chat"
            className="group relative w-13 h-13 sm:w-14 sm:h-14 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.35)] flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
          >
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            <span className="absolute right-16 bg-[#2B2F36] text-white text-xs font-semibold px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-lg">
              WhatsApp Desk
            </span>
          </a>
        </aside>
      </body>
    </html>
  );
}
