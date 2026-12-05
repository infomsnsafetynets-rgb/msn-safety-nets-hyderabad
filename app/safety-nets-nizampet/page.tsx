import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Nizampet sub-locality names if citing specific housing layouts
export const metadata = buildMetadata({
  title: `Safety Nets in Nizampet, ${SITE.city}`,
  description: `Pigeon safety nets, balcony safety nets, children & pet netting, and SS316 invisible grills in Nizampet, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-nizampet",
  keywords: [
    "safety nets nizampet",
    "pigeon nets nizampet hyderabad",
    "balcony safety nets nizampet",
    "invisible grills nizampet",
  ],
});

const faqs = [
  {
    question: "Why are pigeon safety nets so commonly needed in Nizampet apartment blocks?",
    answer:
      "Closely built mid-rise apartments in Nizampet create sheltered ledges, utility corridors, and AC recesses that attract pigeons. Fitting pigeon safety nets blocks access humanely and keeps balconies clean.",
  },
  {
    question: "Can you install child safety nets on external staircase corridors or narrow balconies in Nizampet?",
    answer:
      "Yes. Our technicians measure railings, stair landings, and corridor openings on-site and fit UV-stabilized children safety nets with sturdy stainless steel hooks.",
  },
  {
    question: "How quickly can a site visit be scheduled in Nizampet?",
    answer: `Call or WhatsApp ${SITE.phoneDisplay} to arrange a convenient free measurement visit at your Nizampet apartment.`,
  },
];

export default function NizampetPage() {
  return (
    <LocationPageTemplate
      area="Nizampet"
      slug="safety-nets-nizampet"
      heroEyebrow="Nizampet Apartment Corridor Service Area"
      heroHeading={`Pigeon & Balcony Safety Nets in Nizampet, ${SITE.city}`}
      heroSub={`Practical balcony fall-protection nets, humane pigeon control mesh, child & pet netting, and SS316 invisible grills for Nizampet homes.`}
      solutionsHeading="Safety Solutions for Nizampet Residents"
      ctaTitle="Keep Your Nizampet Balcony Clean & Safe"
      ctaSubtitle="Call or WhatsApp our team for a free on-site measurement in Nizampet with clear square-foot pricing."
      imageSrc="/images/mns-pigeon-safety-net-hyderabad-2.webp"
      imageAlt="Zero-gap pigeon exclusion mesh stretched firmly across an exterior concrete bay"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Everyday Safety &amp; Pigeon Control in Nizampet</h2>
            <p>
              Nizampet is filled with lively mid-rise residential apartments, family flats, and independent multi-storey buildings where balconies serve daily household needs—from fresh-air seating and potted plants to utility washing spaces. Because apartment blocks sit close together, residents frequently struggle with pigeons roosting on AC ledges and laundry railings, alongside the constant need to keep open railings safe for young children.
            </p>
            <p>
              {SITE.name} serves Nizampet directly as a service area, installing durable safety nets and SS316 invisible grills designed to last through hot summers and heavy rains.
            </p>
          </div>

          <div>
            <h2>Matching the Right Solution to Your Opening</h2>
            <ol>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Custom-fitted across utility balconies, window ledges, and AC unit pockets to stop droppings and nesting without harming birds.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Soft, tightly tensioned UV-stabilized nylon or HDPE mesh protecting toddlers around open railings and corridors.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Fine-aperture enclosures keeping cats and dogs safely inside balconies.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link> &amp; <Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Sleek SS316 stainless steel cable grilles offering rust-free security without blocking daylight.
              </li>
            </ol>
          </div>

          <div>
            <h2>Straightforward Quotes With Zero Guesswork</h2>
            <p>
              Our technician visits your flat in Nizampet, measures every balcony or window cleanly, shows real material samples, and shares an itemized quote before any drilling begins.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Schedule your free Nizampet measurement</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
