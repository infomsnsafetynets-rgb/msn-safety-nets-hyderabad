import Link from "next/link";
import { FITMENT_PILLARS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-[#FAFAFA] border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Charcoal Summary Panel */}
          <div className="lg:col-span-5 bg-[#2B2F36] text-white rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-lg">
            <div>
              <span className="inline-block bg-[#F4E8D8] text-[#2B2F36] text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-5">
                4-Part Fitment Standard
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold leading-tight tracking-tight mb-4">
                How {SITE.name} Approaches Every Balcony &amp; Window
              </h2>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                Apartments and independent homes across {SITE.serviceRegion} differ in railing height, wind exposure, and wall finish. Our team measures every span in person before recommending materials or quoting.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-sm shadow-md transition-transform hover:scale-105"
                style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
              >
                Request Free Survey →
              </Link>
              <Link
                href="/areas"
                className="text-sm font-semibold text-[#F4E8D8] hover:underline"
              >
                View Service Areas
              </Link>
            </div>
          </div>

          {/* Right 2x2 Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FITMENT_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white rounded-2xl p-6 border border-gray-200/80 hover:border-[#B5472D]/40 shadow-xs hover:shadow-md transition-all"
              >
                <span className="inline-block px-3 py-1 rounded-lg bg-[#F4E8D8] text-[#8F3822] font-heading font-extrabold text-xs tracking-wider mb-4">
                  PILLAR {pillar.code}
                </span>
                <h3 className="font-heading font-bold text-[#2B2F36] text-lg mb-2">
                  {pillar.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
