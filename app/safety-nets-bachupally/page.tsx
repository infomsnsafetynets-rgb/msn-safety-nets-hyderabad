import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Bachupally gated community names with client before mentioning specific complexes
export const metadata = buildMetadata({
  title: `Safety Nets in Bachupally, ${SITE.city}`,
  description: `Balcony safety nets, children & pet protection netting, pigeon nets, and SS316 invisible grills in Bachupally, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-bachupally",
  keywords: [
    "safety nets bachupally",
    "balcony safety nets bachupally hyderabad",
    "pet safety nets bachupally",
    "invisible grills bachupally",
  ],
});

const faqs = [
  {
    question: "Do UV-stabilized safety nets hold up well in open, windy layouts around Bachupally?",
    answer:
      "Yes. Newly built residential towers around Bachupally often face open-air winds and direct sunlight. UV-stabilized HDPE and nylon netting anchored with stainless steel fasteners stays taut and weather-resistant.",
  },
  {
    question: "Can I get both balcony safety nets and window invisible grills in a new Bachupally flat?",
    answer:
      "Yes. Many families moving into new apartments choose balcony safety nets or balcony invisible grills for main sit-outs and window invisible grills for bedrooms.",
  },
  {
    question: "Do you inspect the site before quoting in Bachupally?",
    answer:
      "Yes, our team provides a free on-site visit across Bachupally to measure exact dimensions and discuss material choices before quoting.",
  },
];

export default function BachupallyPage() {
  return (
    <LocationPageTemplate
      area="Bachupally"
      slug="safety-nets-bachupally"
      heroEyebrow="Bachupally Developing Residential Service Area"
      heroHeading={`Balcony Safety Nets & Invisible Grills in Bachupally`}
      heroSub={`Weather-resistant balcony safety nets, children & pet netting, pigeon barriers, and SS316 invisible grills for Bachupally&apos;s expanding apartment communities.`}
      solutionsHeading="Safety Options for Bachupally Apartments"
      ctaTitle="Moving Into a New Flat in Bachupally?"
      ctaSubtitle="Book a free site visit before or right after handover—we measure balconies and windows and share a clear quote."
      imageSrc="/images/mns-balcony-safety-net-hyderabad-3.webp"
      imageAlt="Weather-stabilized copolymer balcony netting tensioned cleanly across an open residential veranda"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Securing New Residential Enclaves in Bachupally</h2>
            <p>
              Bachupally has seen steady growth in large multi-storey apartment complexes and family-friendly gated communities with wide open-air surroundings. Because many residential towers sit on elevated ground with unobstructed wind exposure across open terraces and balconies, strong perimeter fastening and UV-resistant materials are essential from day one.
            </p>
            <p>
              {SITE.name} serves Bachupally as a dedicated service area, helping new homeowners and families prepare balconies, utility areas, and wide windows safely before or after move-in.
            </p>
          </div>

          <div>
            <h2>How Bachupally Families Use Our Confirmed Services</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Taut perimeter netting anchored solidly into concrete beams to handle open-corridor winds while keeping daylight unobstructed.
              </li>
              <li>
                <strong><Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link> &amp; <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Soft, gap-free protection for toddlers, indoor cats, and dogs exploring elevated balconies.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Prevents pigeons from settling on new utility balconies and AC outdoor ledges.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Marine-grade SS316 stainless steel cables fitted neatly on glass-railing balconies and sliding windows.
              </li>
            </ul>
          </div>

          <div>
            <h2>Pre-Move-In &amp; Occupied Flat Visits</h2>
            <p>
              Whether your Bachupally home is still undergoing interior carpentry or is already occupied, our technicians coordinate cleanly with your schedule and explain anchor placement and coverage terms upfront.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Request a Bachupally site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
