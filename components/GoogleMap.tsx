import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function GoogleMap() {
  return (
    <section className="py-12 bg-[#FAFAFA] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200/80 shadow-xs max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full mb-3">
              Coverage Region
            </span>
            <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#2B2F36] tracking-tight">
              {SITE.address}
            </h2>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed max-w-xl">
              Our technicians travel across {SITE.serviceRegion} for on-site measurements and installations—no branch visit needed.
            </p>
            {SITE.hours && <p className="text-xs text-gray-600 mt-2 font-semibold">{SITE.hours}</p>}
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm shadow-sm"
              style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
            >
              Dial {SITE.phoneDisplay}
            </a>
            <Link
              href="/areas"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F4E8D8] text-[#2B2F36] font-bold text-sm hover:bg-[#B5472D] hover:text-white transition-colors"
            >
              Browse 12 Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
