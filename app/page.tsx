import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ServiceCard from "@/components/ServiceCard";
import WhyChooseUs from "@/components/WhyChooseUs";
import WorkProcess from "@/components/WorkProcess";
import EstimateWidget from "@/components/EstimateWidget";
import FAQ from "@/components/FAQ";
import GoogleMap from "@/components/GoogleMap";
import CTABanner from "@/components/CTABanner";
import { SERVICES, LOCATIONS, FAQS } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import { generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: `${SITE.name} | Balcony Nets & Grills in ${SITE.city}`,
  description: `Balcony safety nets, child & pet mesh, pigeon nets, and SS316 invisible grills across Hyderabad & Secunderabad. Free site visit: ${SITE.phoneDisplay}.`,
  alternates: { canonical: SITE.url },
};

const SERVICE_IMAGES: Record<string, { path: string; alt: string; position?: string }> = {
  "balcony-safety-nets": {
    path: "/images/msn-balcony-safety-net-hyderabad-6.webp",
    alt: "High-tensile white balcony safety net fitted floor-to-ceiling across a residential apartment",
  },
  "children-safety-nets": {
    path: "/images/msn-children-safety-net-hyderabad-1.webp",
    alt: "Fine-aperture protective safety netting fastened along open apartment railing bars",
  },
  "pet-safety-nets": {
    path: "/images/msn-pet-safety-net-hyderabad-1.webp",
    alt: "Reinforced braided polymer balcony enclosure securing open railing height for pets",
  },
  "pigeon-safety-nets": {
    path: "/images/msn-pigeon-safety-net-hyderabad-1.webp",
    alt: "Low-visibility bird barrier netting spanning a concrete balcony and utility overhang",
  },
  "balcony-invisible-grills": {
    path: "/images/msn-invisible-grill-balcony-hyderabad-3.webp",
    alt: "Vertical SS316 marine stainless steel cables tensioned inside balcony aluminum tracks",
  },
  "window-invisible-grills": {
    path: "/images/msn-invisible-grill-window-hyderabad-1.webp",
    alt: "Slim nylon-coated SS316 window safety grill fitted neatly across sliding shutters",
  },
  "cloth-hangers": {
    path: "/images/msn-cloth-hanger-hyderabad-3.webp",
    alt: "Resident lowering a ceiling-mounted stainless steel pulley cloth hanger with drying clothes",
    position: "object-[center_28%]",
  },
  "pigeon-bird-spikes": {
    path: "/images/msn-bird-spikes-hyderabad-1.webp",
    alt: "UV-stabilized polycarbonate pigeon bird spikes fitted along a residential parapet wall",
  },
  "sports-nets": {
    path: "/images/msn-sports-net-hyderabad-1.webp",
    alt: "Large outdoor multi-sport turf enclosure wrapped with tall boundary and overhead sports netting",
  },
  "cricket-practice-nets": {
    path: "/images/msn-cricket-practice-net-hyderabad-1.webp",
    alt: "Enclosed green box cricket practice net lane rigged tightly over artificial turf",
  },
};

export default function HomePage() {
  const warrantyLabel = getWarrantyLabel();
  const netServices = SERVICES.filter((s) => s.category === "Safety Nets");
  const grillAndUtilityServices = SERVICES.filter(
    (s) => s.category === "Invisible Grills" || s.category === "Utility Solutions"
  );
  const specialtyServices = SERVICES.filter(
    (s) => s.category === "Bird & Sports Solutions"
  );

  const faqItems = FAQS.map((item) => ({
    question: item.question,
    answer: item.answer,
  }));
  const faqSchema = generateFAQSchema(faqItems);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* 1. Primary Hero Showcase */}
      <HeroSlider />

      {/* 2. Key Assurance Band */}
      <div className="bg-[#F4E8D8] border-y border-[#B5472D]/15">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { heading: "Free Home Survey", detail: "Laser measurement & swatches" },
            { heading: SITE.city, detail: "& Secunderabad service areas" },
            { heading: "HDPE & SS316", detail: "Sun and rain tested hardware" },
            { heading: warrantyLabel, detail: "See coverage details" },
          ].map((item) => (
            <div
              key={item.detail}
              className="bg-white/80 rounded-xl px-4 py-3 border border-[#B5472D]/10 text-center shadow-2xs"
            >
              <p className="text-base md:text-lg font-extrabold text-[#8F3822] tracking-tight">
                {item.heading}
              </p>
              <p className="text-xs text-[#2B2F36] font-medium mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Early Interactive Estimate Request Tool */}
      <section className="py-12 md:py-16 bg-[#FAFAFA] border-b border-gray-200/70">
        <div className="max-w-4xl mx-auto px-4">
          <EstimateWidget />
        </div>
      </section>

      {/* 4. Confirmed Services — Grouped by Category */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-14">
          <div className="max-w-3xl">
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Confirmed Protection Systems
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] tracking-tight leading-tight">
              Tailored Netting &amp; Architectural Grills for {SITE.city} Flats and Villas
            </h2>
            <p className="mt-3 text-[#4B5563] text-sm md:text-base leading-relaxed">
              Every opening in a modern home behaves differently—from breezy upper-floor balconies to terrace sports turfs and parapet ledges. Explore our protection and utility product lines below.
            </p>
          </div>

          {/* Safety Nets Group */}
          <div>
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-7">
              <h3 className="text-xl md:text-2xl font-extrabold text-[#2B2F36]">
                1. Polymer Safety Netting Systems
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8F3822] bg-[#F4E8D8] px-3 py-1 rounded-full">
                UV-Stabilized Copolymer
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {netServices.map((s, idx) => {
                const img = SERVICE_IMAGES[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    featured={idx === 0}
                    imagePath={img?.path}
                    imageAlt={img?.alt}
                  />
                );
              })}
            </div>
          </div>

          {/* Invisible Grills & Utility Group */}
          <div>
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-7">
              <h3 className="text-xl md:text-2xl font-extrabold text-[#2B2F36]">
                2. SS316 Invisible Grills &amp; Utility Hardware
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-white bg-[#2B2F36] px-3 py-1 rounded-full">
                SS316 Cables &amp; Pulley Racks
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {grillAndUtilityServices.map((s) => {
                const img = SERVICE_IMAGES[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    featured={s.category === "Invisible Grills"}
                    imagePath={img?.path}
                    imageAlt={img?.alt}
                    imagePosition={img?.position}
                  />
                );
              })}
            </div>
          </div>

          {/* Bird Spikes & Sports Netting Group */}
          <div>
            <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-7">
              <h3 className="text-xl md:text-2xl font-extrabold text-[#2B2F36]">
                3. Bird Deterrent Spikes &amp; Sports Netting
              </h3>
              <span className="text-xs font-bold uppercase tracking-wider text-[#8F3822] bg-[#F4E8D8] px-3 py-1 rounded-full">
                Ledge Spikes &amp; Practice Turfs
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {specialtyServices.map((s) => {
                const img = SERVICE_IMAGES[s.slug];
                return (
                  <ServiceCard
                    key={s.slug}
                    title={s.title}
                    description={s.shortDesc}
                    slug={s.slug}
                    category={s.category}
                    imagePath={img?.path}
                    imageAlt={img?.alt}
                    imagePosition={img?.position}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Four-Part Fitment Standard */}
      <WhyChooseUs />

      {/* 6. About MSN Snapshot */}
      <section className="py-16 md:py-24 bg-[#FAFAFA] border-y border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
                Local Installation Craft
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] mb-5 leading-tight tracking-tight">
                Engineered for High-Rise Winds, Monsoon Rain &amp; Open Light
              </h2>
              <p className="text-[#4B5563] leading-relaxed mb-4">
                {SITE.name} fits safety barriers that integrate quietly into your home facade rather than turning your balcony into a cage. From high-rise corridors along the Financial District to independent floors in Secunderabad, we match hardware to the exact wall substrate.
              </p>
              <p className="text-[#4B5563] leading-relaxed mb-7">
                Before drilling a single anchor, our technicians verify tile lines, AC copper routing, and community association rules so the finished perimeter stays rigid, clean, and unobtrusive.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  { title: "Exact Area Billing", sub: "Measured opening by opening" },
                  { title: "Rust-Safe Anchors", sub: "Stainless fasteners & tensioners" },
                  { title: "Zero Loose Ends", sub: "Double perimeter rope lashing" },
                  { title: "Sample Swatches", sub: "Compare grades in your light" },
                ].map((card) => (
                  <div key={card.title} className="bg-white rounded-xl p-4 border border-gray-200/80 shadow-2xs">
                    <p className="text-sm font-extrabold text-[#8F3822]">{card.title}</p>
                    <p className="text-xs text-[#4B5563] mt-1">{card.sub}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-white font-bold rounded-xl shadow-md hover:scale-[1.02] transition-transform"
                style={{ background: "linear-gradient(135deg, #B5472D 0%, #8F3822 100%)" }}
              >
                Read About Our Installation Practices
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>

            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border border-gray-200">
              <Image
                src="/images/msn-installation-team-hyderabad-1.webp"
                alt="Technicians measuring and stringing perimeter safety netting along a residential balcony"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Horizontal Work Process */}
      <WorkProcess />

      {/* 8. Applications Visual Strip */}
      <section className="py-16 md:py-24 bg-[#FAFAFA] border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
                Recent Works
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] tracking-tight">
                Recent Works &amp; Installed Setups
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#B5472D]/40 text-[#8F3822] font-bold text-sm rounded-xl hover:bg-[#B5472D] hover:text-white transition-colors self-start"
            >
              Open Full Showcase
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { src: "/images/msn-balcony-safety-net-hyderabad-8.webp", tag: "Balcony Safety Nets", alt: "Bright daylight knotted balcony safety mesh enclosing an open residential veranda" },
              { src: "/images/msn-invisible-grill-balcony-hyderabad-3.webp", tag: "Balcony Invisible Grills", alt: "Close-spaced vertical SS316 marine steel balcony invisible grill cables" },
              { src: "/images/msn-cloth-hanger-hyderabad-2.webp", tag: "Ceiling Cloth Hangers", alt: "Ceiling pulley stainless steel cloth drying hanger mounted neatly overhead" },
              { src: "/images/msn-cloth-hanger-hyderabad-4.webp", tag: "Twin-Bay Cloth Hangers", alt: "Dual ceiling-mounted pulley cloth hangers fitted side by side on a veranda" },
              { src: "/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp", tag: "Grills + Cloth Hangers", alt: "Apartment balcony combining SS316 invisible grills with ceiling cloth hanger rods" },
              { src: "/images/msn-cloth-hanger-hyderabad-1.webp", tag: "Veranda Pulley Hangers", alt: "Compact six-rod stainless steel ceiling cloth hanger fitted in a utility balcony" },
              { src: "/images/msn-invisible-grill-window-hyderabad-1.webp", tag: "Window Invisible Grills", alt: "Slim window invisible grill profile aligned beside residential glass panes" },
              { src: "/images/msn-duct-area-safety-net-hyderabad-1.webp", tag: "Duct & Shaft Netting", alt: "Vertical apartment utility duct shaft sealed cleanly with anti-bird mesh" },
              { src: "/images/msn-building-safety-net-hyderabad-1.webp", tag: "Building Bird Netting", alt: "Multi-floor apartment exterior protected against pigeons with full-height netting" },
              { src: "/images/msn-bird-spikes-hyderabad-1.webp", tag: "Pigeon Bird Spikes", alt: "Polycarbonate bird deterrent spikes fastened along a terrace parapet ledge" },
              { src: "/images/msn-sports-net-hyderabad-1.webp", tag: "Sports Nets", alt: "Outdoor multi-sport turf court enclosed with tall boundary and overhead sports netting" },
              { src: "/images/msn-cricket-practice-net-hyderabad-1.webp", tag: "Cricket Practice Nets", alt: "Enclosed box cricket practice net cage rigged cleanly over outdoor turf" },
            ].map((item) => (
              <div
                key={item.tag}
                className="relative h-60 md:h-72 rounded-2xl overflow-hidden group shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200/80"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B2F36]/85 via-[#2B2F36]/15 to-transparent" />
                <span className="absolute bottom-3 left-3 bg-[#B5472D] text-white font-bold text-xs px-3 py-1 rounded-full shadow-md">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Service Coverage Across Hyderabad & Secunderabad */}
      <section className="py-16 md:py-20 bg-white border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Service Areas
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#2B2F36] tracking-tight">
              Home Visits Across {LOCATIONS.length} {SITE.serviceRegion} Corridors
            </h2>
            <p className="mt-2 text-[#4B5563] max-w-xl mx-auto text-sm leading-relaxed">
              Our mobile technicians reach apartments, gated villas, and offices across West, East, Central, North Hyderabad, and Secunderabad.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/${loc.slug}`}
                className="flex items-center gap-2.5 p-4 bg-[#FAFAFA] rounded-xl border border-gray-200/80 hover:bg-[#F4E8D8]/40 hover:border-[#B5472D]/40 hover:text-[#8F3822] transition-all text-[#2B2F36] text-sm font-semibold shadow-2xs"
              >
                <svg className="w-4 h-4 text-[#B5472D] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {loc.area}
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/areas"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#8F3822] hover:underline"
            >
              Browse complete {SITE.city} &amp; Secunderabad service area index →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Regional Dispatch Note */}
      <GoogleMap />

      {/* 11. Common Customer FAQs */}
      <FAQ items={faqItems} />

      {/* 12. Closing Consultation Banner */}
      <CTABanner
        title={`Ready for a Clean, Measured Balcony Fitment in ${SITE.city}?`}
        subtitle={`Book your complimentary on-site measurement and itemized material estimate across ${SITE.serviceRegion}.`}
      />
    </>
  );
}
