import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Manikonda sub-area spellings (e.g. Puppalaguda / Alkapur) if citing specific clusters
export const metadata = buildMetadata({
  title: `Safety Nets in Manikonda, ${SITE.city}`,
  description: `Balcony safety nets, pet safety nets, children protection mesh, pigeon nets, and SS316 invisible grills in Manikonda, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-manikonda",
  keywords: [
    "safety nets manikonda",
    "balcony safety nets manikonda hyderabad",
    "invisible grills manikonda",
    "pigeon nets manikonda",
  ],
});

const faqs = [
  {
    question: "Can balcony safety nets and invisible grills be fitted on curved or angled Manikonda balconies?",
    answer:
      "Yes. Many standalone apartments and gated towers in Manikonda have L-shaped or angled balconies. We measure each segment individually so netting or cable tracks follow the exact contour cleanly.",
  },
  {
    question: "What is the best option for keeping pet cats safe on Manikonda high-rise balconies?",
    answer:
      "Our pet safety nets use tight mesh apertures anchored along all four edges of the balcony so curious cats cannot slip over railings or squeeze under gaps.",
  },
  {
    question: "Do you handle pigeon issues around kitchen utility shafts in Manikonda?",
    answer:
      "Yes, we fit durable pigeon safety nets across kitchen utility balconies, exhaust openings, and exterior AC ledges.",
  },
];

export default function ManikondaPage() {
  return (
    <LocationPageTemplate
      area="Manikonda"
      slug="safety-nets-manikonda"
      heroEyebrow="Manikonda Residential Service Area"
      heroHeading={`Balcony Safety Nets & Invisible Grills in Manikonda`}
      heroSub={`Custom-measured safety netting, pet and child protection, pigeon barriers, and SS316 invisible grills for Manikonda apartments and villas.`}
      solutionsHeading="Safety Options Installed Across Manikonda"
      ctaTitle="Secure Your Manikonda Apartment Today"
      ctaSubtitle="Schedule a free on-site inspection in Manikonda with clear square-foot quotations before installation."
      imageSrc="/images/mns-pet-safety-net-hyderabad-1.webp"
      imageAlt="Dense braided polymer pet safety netting anchored cleanly around all four balcony sides"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Adapting to Manikonda&apos;s Varied Apartment Layouts</h2>
            <p>
              Manikonda sits between major residential and tech hubs and features an active mix of boutique five-storey apartments, villa enclaves, and taller multi-tower complexes. Many flats here have L-shaped sit-outs, compact kitchen utility balconies, and large master-bedroom windows facing open breezes and neighboring rooftops.
            </p>
            <p>
              {SITE.name} serves Manikonda directly with custom-fitted nets and SS316 invisible grills tailored to odd angles, glass balustrades, and concrete slabs.
            </p>
          </div>

          <div>
            <h2>Most Requested Services in Manikonda</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Clean, taut perimeter barriers protecting families on upper floors without blocking morning light.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Reinforced mesh closures built for households with curious cats, small dogs, or toddlers.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Seals off open utility areas and exterior AC units from persistent roosting birds.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Sleek SS316 stainless steel cable barriers that preserve unobstructed views.
              </li>
            </ul>
          </div>

          <div>
            <h2>No-Obligation Site Measurements</h2>
            <p>
              Because balcony heights and parapet designs differ from block to block in Manikonda, our team measures on-site before quoting so every anchor point, rope, and track profile is accounted for upfront.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Book a Manikonda inspection</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
