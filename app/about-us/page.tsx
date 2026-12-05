import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data/site";
import { getWarrantyLabel } from "@/lib/data/claims";
import { buildMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";
import CTABanner from "@/components/CTABanner";

export const metadata = buildMetadata({
  title: `About ${SITE.name} in ${SITE.city}`,
  description: `How ${SITE.name} approaches site measurement, marine SS316 hardware, UV-stabilized copolymer nets, and clean installations in Hyderabad.`,
  path: "/about-us",
  keywords: [
    "about msn safety nets",
    "hyderabad balcony protection team",
    "ss316 invisible grill fitment hyderabad",
    "safety net craftsmanship secunderabad",
  ],
});

export default function AboutPage() {
  const warrantyLabel = getWarrantyLabel();
  const breadcrumb = generateBreadcrumbSchema([
    { name: "Home", url: SITE.url },
    { name: "About Us", url: `${SITE.url}/about-us` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Breadcrumb items={[{ name: "About Us", href: "/about-us" }]} />

      {/* Intro Band */}
      <section className="py-16 md:py-24 bg-[#2B2F36] text-white text-center relative overflow-hidden border-b border-gray-700">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <span className="inline-block bg-[#B5472D]/30 text-[#F4E8D8] border border-[#F4E8D8]/25 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Who Builds Your Perimeter
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-5 tracking-tight">
            Thoughtful Balcony Barriers Built for {SITE.city} Architecture
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {SITE.name} partners with families, pet owners, and flat associations across {SITE.serviceRegion} to fit durable safety netting and slim SS316 invisible grills with respect for tilework and natural light.
          </p>
        </div>
      </section>

      {/* Practice & Hardware Philosophy */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 rounded-3xl overflow-hidden bg-[#FAFAFA] aspect-[4/3] border border-gray-200 shadow-lg relative">
              <Image
                src="/images/msn-installation-team-hyderabad-2.webp"
                alt="Technicians inspecting balcony anchor hardware and perimeter cord tension"
                width={1200}
                height={900}
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                className="object-cover w-full h-full"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                Our Craft &amp; Materials
              </span>
              <h2 className="text-3xl font-extrabold text-[#2B2F36] leading-tight tracking-tight">
                No Guesswork Quotes. Only Tested Substrates &amp; Tensioned Hardware.
              </h2>
              <p className="text-[#4B5563] leading-relaxed">
                High-rise residential towers across Gachibowli, Kokapet, and Kondapur face intense afternoon heat and gusty monsoon crosswinds, while established homes in Secunderabad and Banjara Hills feature diverse concrete, wood, and MS railing profiles. Standard one-size kits sag quickly under these stresses.
              </p>
              <p className="text-[#4B5563] leading-relaxed">
                Instead, our crew arrives on site with sample coils—transparent garware-grade nylon, UV-stabilized HDPE polymer nets in varied mesh apertures, and 2mm SS316 nylon-sheathed cables—so you can hold the hardware against your own balcony light before confirming a single square foot.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {[
                  { title: "On-Site", sub: "Laser dimensioning" },
                  { title: "SS316 / HDPE", sub: "Weather-rated stock" },
                  { title: warrantyLabel, sub: "Coverage details" },
                  { title: "Zero Mess", sub: "Drilled cleanly" },
                ].map((stat) => (
                  <div
                    key={stat.title}
                    className="bg-[#FAFAFA] rounded-xl p-3.5 text-center border border-gray-200/80"
                  >
                    <p className="text-base font-extrabold text-[#8F3822]">{stat.title}</p>
                    <p className="text-xs text-[#4B5563] mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Commitments */}
      <section className="py-16 bg-[#FAFAFA] border-t border-gray-200/70">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block bg-[#F4E8D8] text-[#8F3822] border border-[#B5472D]/20 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-3">
              Field Benchmarks
            </span>
            <h2 className="text-3xl font-extrabold text-[#2B2F36] tracking-tight">
              Three Rules Every Crew Follows on Site
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "RWA-Friendly Profiles",
                desc: "Slim 2mm wire spacing and low-glare netting preserve architectural uniformity so gated society facility teams rarely raise aesthetic objections.",
              },
              {
                num: "02",
                title: "Substrate-First Anchoring",
                desc: "We sound-check hollow tile joints versus structural RCC beams before drilling, placing stainless wall plugs strictly into load-bearing concrete or framing.",
              },
              {
                num: "03",
                title: "Transparent Square-Foot Pricing",
                desc: "You receive a written breakdown covering surface area, grade thickness, and stainless hardware prior to work starting—zero end-of-day surprises.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-xs hover:border-[#B5472D]/40 transition-colors"
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F4E8D8] text-[#8F3822] font-extrabold text-sm mb-4">
                  {item.num}
                </span>
                <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">{item.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/areas"
              className="text-sm font-bold text-[#8F3822] hover:underline"
            >
              See all {SITE.serviceRegion} localities we serve →
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Schedule a Free Assessment with ${SITE.name}`}
        subtitle={`Speak directly with our ${SITE.city} team for balcony measurements and hardware swatches.`}
      />
    </>
  );
}
