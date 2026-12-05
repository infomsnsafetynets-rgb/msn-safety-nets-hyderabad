import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";

export const metadata: Metadata = {
  title: `Page Not Found | ${SITE.name}`,
  description: `The page you requested could not be found. Browse balcony safety nets, SS316 invisible grills, or Hyderabad service areas at ${SITE.name}.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] border-b border-gray-200/80">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
          Error 404 · Page Unavailable
        </span>
        <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#2B2F36] tracking-tight mb-4">
          We Could Not Find That Page
        </h1>
        <p className="text-base md:text-lg text-[#4B5563] max-w-xl mx-auto leading-relaxed mb-8">
          The link may have moved or been typed incorrectly. Jump straight to our home page, confirmed safety solutions, or request a free Hyderabad balcony inspection.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3.5 text-white font-bold rounded-xl shadow-md hover:scale-105 transition-transform"
            style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
          >
            Back to Home
          </Link>
          <Link
            href="/areas"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-[#2B2F36] text-white font-bold rounded-xl hover:bg-black transition-colors"
          >
            Hyderabad Service Areas
          </Link>
          <Link
            href="/contact#quote-form"
            className="inline-flex items-center justify-center px-6 py-3.5 bg-white border border-[#B5472D]/35 text-[#8F3822] font-bold rounded-xl hover:bg-[#F4E8D8] transition-colors"
          >
            Book Free Site Visit
          </Link>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-2xs text-left">
          <h2 className="font-heading text-lg font-extrabold text-[#2B2F36] mb-4">
            Confirmed Safety Net &amp; Invisible Grill Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/${service.slug}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAFAFA] hover:bg-[#F4E8D8]/60 border border-gray-200/80 hover:border-[#B5472D]/35 text-sm font-bold text-[#2B2F36] hover:text-[#8F3822] transition-colors"
              >
                <span>{service.title}</span>
                <span aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
