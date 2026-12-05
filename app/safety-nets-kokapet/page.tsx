import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Kokapet / Neopolis tower cluster details with client before referencing specific developments
export const metadata = buildMetadata({
  title: `Safety Nets in Kokapet, ${SITE.city}`,
  description: `Marine-grade SS316 balcony & window invisible grills, balcony safety nets, pet & child nets, and pigeon nets in Kokapet, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-kokapet",
  keywords: [
    "safety nets kokapet",
    "invisible grills kokapet hyderabad",
    "balcony safety nets kokapet",
    "window invisible grills kokapet",
  ],
});

const faqs = [
  {
    question: "Why are SS316 balcony invisible grills popular in tall residential towers in Kokapet?",
    answer:
      "Kokapet's tall high-rise towers have wide glass-railing balconies exposed to strong upper-floor winds. SS316 invisible grills preserve open views while providing firm perimeter safety without altering tower elevations.",
  },
  {
    question: "Can safety nets be anchored on balconies with glass balustrades in Kokapet?",
    answer:
      "Yes. Our technicians anchor safety nets and invisible grill tracks into concrete slabs, ceiling soffits, and structural columns around glass railings without stressing the glass panels.",
  },
  {
    question: "Do you provide both pet safety nets and pigeon nets for Kokapet flats?",
    answer:
      "Yes. During your free Kokapet site visit, we can measure your main balcony, utility area, and AC ledge to recommend the best net or invisible grill setup.",
  },
];

export default function KokapetPage() {
  return (
    <LocationPageTemplate
      area="Kokapet"
      slug="safety-nets-kokapet"
      heroEyebrow="Kokapet High-Rise Residential Service Area"
      heroHeading={`High-Rise Invisible Grills & Safety Nets in Kokapet`}
      heroSub={`SS316 balcony & window invisible grills, high-tensile balcony safety nets, pet & child protection, and pigeon nets for modern towers in Kokapet.`}
      solutionsHeading="High-Rise Safety Options in Kokapet"
      ctaTitle="Equip Your Kokapet High-Rise Flat Safely"
      ctaSubtitle="Schedule a free on-site survey in Kokapet—we bring SS316 cable and UV-stabilized netting samples directly to your apartment."
      imageSrc="/images/msn-invisible-grill-window-hyderabad-1.webp"
      imageAlt="Nylon-sheathed SS316 invisible grill cables mounted across a wide apartment window bay"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Modern Tower Architecture in Kokapet</h2>
            <p>
              Kokapet has rapidly become one of West Hyderabad&apos;s premier high-rise residential zones, featuring tall sky-towers, glass-balustrade balconies, and expansive corner windows built for sweeping views. At higher elevations, brisk crosswinds and open balcony drops make dependable perimeter safety essential—especially for households moving into newly handed-over apartments with young kids or pets.
            </p>
            <p>
              {SITE.name} serves Kokapet directly with solutions built specifically for tall modern residential towers and glass-railing balconies.
            </p>
          </div>

          <div>
            <h2>Top Installations for Kokapet Apartments</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Sleek marine-grade SS316 cables fixed cleanly into ceiling and parapet concrete, leaving skyline vistas completely open.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Slim cable barriers for expansive bedroom and living-room sliding windows.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Taut UV-stabilized nylon or HDPE mesh providing full-height fall protection around open balconies.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link> &amp; <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Tight perimeter sealing for cats, dogs, utility balconies, and recessed AC ledges.
              </li>
            </ul>
          </div>

          <div>
            <h2>Clean Anchoring Around Glass Railings</h2>
            <p>
              Installing around toughened glass railings requires careful measurement so anchors sit firmly in concrete and structural pillars rather than glass panels. Our team inspects every balcony edge on-site before quoting.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Book your Kokapet inspection</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
