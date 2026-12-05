import Link from "next/link";
import { SITE } from "@/lib/data/site";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = `Arrange a Free Balcony or Window Survey`,
  subtitle = `Speak with ${SITE.name} to inspect net and SS316 invisible grill samples at your home in ${SITE.serviceRegion}.`,
}: CTABannerProps) {
  return (
    <section className="py-14 bg-[#2B2F36] relative overflow-hidden border-y border-black/20">
      <div className="max-w-5xl mx-auto px-4 relative z-10">
        <div className="bg-black/20 border border-white/10 rounded-3xl p-8 md:p-10 text-center">
          <span className="inline-block bg-[#F4E8D8] text-[#2B2F36] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Free Site Survey · {SITE.city}
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-extrabold text-white mb-3 tracking-tight">
            {title}
          </h2>
          <p className="text-gray-300 mb-8 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={SITE.phoneHref}
              id="cta-call-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold text-base md:text-lg rounded-xl shadow-[0_8px_25px_rgba(181,71,45,0.35)] transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #B5472D, #8F3822)",
              }}
            >
              Dial {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              id="cta-whatsapp-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1FB858] text-[#141920] font-bold text-base md:text-lg rounded-xl shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              WhatsApp Team
            </a>
            <Link
              href="/contact#quote-form"
              id="cta-quote-btn"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#2B2F36] hover:bg-[#F4E8D8] font-bold text-base md:text-lg rounded-xl transition-all duration-200"
            >
              Request Survey
            </Link>
          </div>
          <p className="mt-6 text-gray-300 text-xs md:text-sm">
            On-site measurement · Nylon, HDPE &amp; SS316 options · {SITE.serviceRegion}
          </p>
        </div>
      </div>
    </section>
  );
}
