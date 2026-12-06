import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Cricket Practice Nets in ${SITE.city}`,
  description: `Knotted box cricket and batting practice net enclosures installed for rooftop turfs, academies, and backyards in Hyderabad & Secunderabad.`,
  path: "/cricket-practice-nets",
  keywords: [
    "cricket practice nets hyderabad",
    "box cricket net setup secunderabad",
    "terrace cricket net installation",
    "cricket batting cage net hyderabad",
  ],
});

const faqs = [
  {
    question: "Can you fit a cricket practice net on an apartment terrace or open plot?",
    answer:
      "Yes. We measure terrace dimensions, open plots, or school grounds on site and install knotted green HDPE batting cages sized to your available run-up and boundary length.",
  },
  {
    question: "What mesh size and twine hold up to hard leather-ball or tennis-ball sessions?",
    answer:
      "During your site visit, we review mesh aperture and heavy-gauge twisted HDPE cord samples suited to leather-ball net sessions or casual box cricket play.",
  },
  {
    question: "Do you supply steel frame poles or attach netting to existing structures?",
    answer:
      "Our team inspects existing boundary poles, pergola frames, or concrete parapet columns first and coordinates rigging hardware so overhead and side panels stay properly tensioned.",
  },
  {
    question: "How long does fitting a standard single-lane cricket practice cage take?",
    answer:
      "Once support frames are ready, rigging, lacing, and tensioning a single-lane practice net typically completes within half a day to a full day depending on total span.",
  },
];

export default function CricketPracticeNetsPage() {
  return (
    <ServicePageTemplate
      title="Cricket Practice Nets"
      slug="cricket-practice-nets"
      heroHeadline={`Box Cricket & Cricket Practice Nets in ${SITE.city}`}
      heroSub={`Rigged knotted HDPE batting cages and enclosed turf lanes across ${SITE.serviceRegion} for academies, residential terraces, and community grounds.`}
      imagePath="/images/msn-cricket-practice-net-hyderabad-1.webp"
      imageAlt="Outdoor box cricket practice net cage rigged tightly over green artificial turf"
      relatedServices={[
        { title: "Sports Nets", slug: "sports-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pigeon Bird Spikes", slug: "pigeon-bird-spikes" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Focused Batting &amp; Bowling Practice Without Chasing Balls</h2>
            <p>
              Whether setting up a coaching lane, a weekend box-cricket turf, or a private rooftop batting bay in{" "}
              <Link href="/safety-nets-kompally" className="text-[#8F3822] font-semibold hover:underline">Kompally</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#8F3822] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-hitec-city" className="text-[#8F3822] font-semibold hover:underline">HITEC City</Link>, or{" "}
              <Link href="/safety-nets-uppal" className="text-[#8F3822] font-semibold hover:underline">Uppal</Link>,
              dependable cage netting keeps fast deliveries and lofted drives contained safely inside the lane.
            </p>
            <p>
              {SITE.name} fits heavy-duty knotted HDPE cricket practice nets with reinforced border ropes and overhead roof panels that stand up to daily repetition and Hyderabad sun.
            </p>
          </div>

          <div>
            <h2>Key Details Built Into Every Cricket Cage Setup</h2>
            <ul>
              <li><strong>Close-Aperture Knotted Mesh:</strong> Sized to stop cricket balls cleanly without excessive stretch or bounce-back hazards.</li>
              <li><strong>Double-Layered Impact Zones:</strong> Extra reinforcement options behind the batter and along high-wear side panels.</li>
              <li><strong>Overhead Roof Netting:</strong> Full top enclosure so high lofts stay inside terrace or turf boundaries.</li>
              <li><strong>Multi-Sport Compatibility:</strong> Easily integrates with wider{" "}
                <Link href="/sports-nets" className="text-[#8F3822] font-semibold hover:underline">sports boundary nets</Link>{" "}
                when dividing multi-lane facilities.
              </li>
            </ul>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Installed Cricket Practice Cage View
            </h2>
            <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs max-w-xl">
              <div className="relative aspect-[4/3] w-full bg-gray-100">
                <Image
                  src="/images/msn-cricket-practice-net-hyderabad-1.webp"
                  alt="Enclosed green box cricket practice net lane rigged tightly over artificial turf"
                  fill
                  sizes="(max-width: 640px) 100vw, 560px"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
              <p className="px-4 py-3 text-xs font-bold text-[#2B2F36]">
                Box Cricket &amp; Batting Practice Cage — Knotted UV-Stabilized HDPE Mesh
              </p>
            </div>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Book an On-Site Turf or Terrace Measurement
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Share your lane length, width, and height—our crew checks anchoring posts and provides a clear itemized estimate before work begins.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              View{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">all service localities</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">schedule your site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
