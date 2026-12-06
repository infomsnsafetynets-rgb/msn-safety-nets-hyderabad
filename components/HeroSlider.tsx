"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { SITE } from "@/lib/data/site";
import { CLAIMS, getWarrantyLabel } from "@/lib/data/claims";
import { OFFER, isOfferActive } from "@/lib/data/offers";

const SLIDES = [
  { id: 1, tag: "Balcony Safety Nets", imagePath: "/images/msn-balcony-safety-net-hyderabad-6.webp", alt: "Exterior view of taut white balcony safety netting enclosing a residential apartment rail" },
  { id: 2, tag: "Balcony Invisible Grills", imagePath: "/images/msn-invisible-grill-balcony-hyderabad-3.webp", alt: "Slim SS316 marine steel balcony invisible grill cables framing an evening city skyline" },
  { id: 3, tag: "Ceiling Cloth Hangers", imagePath: "/images/msn-cloth-hanger-hyderabad-2.webp", alt: "Six-rod stainless steel ceiling pulley cloth drying hanger fitted cleanly on a balcony soffit" },
  { id: 4, tag: "Window Invisible Grills", imagePath: "/images/msn-invisible-grill-window-hyderabad-1.webp", alt: "Thin nylon-sheathed SS316 window safety cables mounted beside sliding glass" },
  { id: 5, tag: "Building Bird Netting", imagePath: "/images/msn-building-safety-net-hyderabad-1.webp", alt: "Full-elevation anti-bird safety netting shielding multi-floor apartment windows and AC units" },
  { id: 6, tag: "Duct & Shaft Netting", imagePath: "/images/msn-duct-area-safety-net-hyderabad-1.webp", alt: "Multi-storey apartment vertical duct shaft sealed with taut pigeon exclusion mesh" },
  { id: 7, tag: "Child Stair & Balcony Nets", imagePath: "/images/msn-children-safety-net-hyderabad-1.webp", alt: "High-tensile safety mesh spanning open railing bars on a residential balcony" },
  { id: 8, tag: "Pet Balcony Nets", imagePath: "/images/msn-pet-safety-net-hyderabad-1.webp", alt: "Full-height braided polymer balcony net enclosure suited for indoor pets" },
  { id: 9, tag: "Grills + Cloth Hangers", imagePath: "/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp", alt: "Combined SS316 balcony invisible grill and ceiling pulley cloth hanger installation" },
  { id: 10, tag: "Anti-Bird Parapet Spikes", imagePath: "/images/msn-bird-spikes-hyderabad-1.webp", alt: "Weather-resistant polycarbonate bird spikes lined neatly along a residential parapet wall" },
];

const SLIDE_INTERVAL_MS = 3800;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const offerActive = isOfferActive();
  const warrantyLabel = getWarrantyLabel();

  const stepTo = useCallback(
    (idx: number) => {
      if (locked) return;
      setLocked(true);
      setActiveIndex((idx + SLIDES.length) % SLIDES.length);
      setTimeout(() => setLocked(false), 550);
    },
    [locked]
  );

  const forward = useCallback(() => stepTo(activeIndex + 1), [activeIndex, stepTo]);
  const backward = useCallback(() => stepTo(activeIndex - 1), [activeIndex, stepTo]);

  useEffect(() => {
    const id = setInterval(forward, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [forward]);

  return (
    <section className="relative w-full overflow-hidden bg-[#2B2F36] min-h-[540px] md:min-h-[620px]">
      {SLIDES.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        const isNext = idx === (activeIndex + 1) % SLIDES.length;
        if (!isCurrent && !isNext) return null;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={slide.imagePath}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={idx === 0}
              fetchPriority={idx === 0 ? "high" : "low"}
              loading={idx === 0 ? "eager" : "lazy"}
              sizes="(max-width: 768px) 100vw, 1280px"
            />
          </div>
        );
      })}

      {/* Lighter charcoal gradient overlay so installation photos stay clear while keeping text readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#2B2F36]/80 via-[#2B2F36]/45 to-[#2B2F36]/15 z-20 pointer-events-none" />

      {/* Prev / Next Controls */}
      <button
        onClick={backward}
        aria-label="Show previous photo"
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#2B2F36]/70 hover:bg-[#B5472D] border border-white/25 text-white backdrop-blur-sm transition-all duration-200 cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      <button
        onClick={forward}
        aria-label="Show next photo"
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#2B2F36]/70 hover:bg-[#B5472D] border border-white/25 text-white backdrop-blur-sm transition-all duration-200 cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>

      {/* Main Hero Copy */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 py-20 md:py-28 flex flex-col items-start justify-center min-h-[540px] md:min-h-[620px]">
        <div className="max-w-2xl">
          {/* Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="inline-flex items-center gap-2 bg-[#F4E8D8] text-[#2B2F36] text-xs font-bold px-3.5 py-1.5 rounded-full">
              <span>{SITE.serviceRegion}</span>
              {CLAIMS.rating !== null && CLAIMS.reviewCount !== null && (
                <span>· {CLAIMS.rating}/5 ({CLAIMS.reviewCount})</span>
              )}
              {CLAIMS.installationCount !== null && <span>· {CLAIMS.installationCount}+ Homes</span>}
              {CLAIMS.yearsInBusiness !== null && <span>· {CLAIMS.yearsInBusiness}+ Yrs</span>}
            </span>

            <Link
              href="/terms-and-conditions#warranty-terms"
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-semibold px-3.5 py-1.5 rounded-full transition-colors"
            >
              <span>{warrantyLabel}</span>
              <span className="text-[#F4E8D8] underline underline-offset-2">Terms</span>
            </Link>

            {offerActive && (
              <Link
                href="/contact#quote-form"
                className="inline-flex items-center gap-1.5 bg-[#B5472D] hover:bg-[#8F3822] text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors shadow-sm"
              >
                <span>{OFFER.title}</span>
                <span className="font-medium">{OFFER.subtitle}</span>
              </Link>
            )}
          </div>

          <div className="mb-3" aria-live="polite" aria-atomic="true">
            <span className="inline-block bg-[#2B2F36]/80 border border-[#F4E8D8]/40 text-[#F4E8D8] text-xs font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
              {SLIDES[activeIndex].tag}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-5 tracking-tight">
            Balcony Safety Nets &amp; Invisible Grills Across{" "}
            <span className="text-[#F4E8D8]">{SITE.city}</span>
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-white/95 mb-8 leading-relaxed font-normal drop-shadow-xs">
            Protect kids, pets, and open balconies with UV-treated polymer netting, humane pigeon barriers, and sleek SS316 stainless steel window &amp; balcony invisible grills.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            <a
              href={SITE.phoneHref}
              id="hero-call-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-extrabold text-lg rounded-xl shadow-[0_8px_25px_rgba(181,71,45,0.4)] transition-all duration-200 hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg, #B5472D, #8F3822)",
              }}
            >
              Dial {SITE.phoneDisplay}
            </a>
            <Link
              href="/contact#quote-form"
              id="hero-quote-btn"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#2B2F36] hover:bg-[#F4E8D8] font-bold text-lg rounded-xl transition-all duration-200"
            >
              Book Free Measurement →
            </Link>
          </div>

          <div className="flex flex-wrap gap-4 mt-8 text-gray-200 text-xs sm:text-sm font-medium">
            {["On-Site Sample Check", "Masonry-Safe Anchors", "Zero-Obligation Quote", "Hyderabad & Secunderabad"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#F4E8D8]" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => stepTo(idx)}
            aria-label={`View slide ${idx + 1}`}
            className="min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex ? "w-6 bg-[#F4E8D8]" : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          </button>
        ))}
      </div>
    </section>
  );
}
