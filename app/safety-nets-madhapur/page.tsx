import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm specific Madhapur sub-pocket names if expanding beyond general locality copy
export const metadata = buildMetadata({
  title: `Safety Nets in Madhapur, ${SITE.city}`,
  description: `Pigeon control nets, balcony safety nets, children & pet netting, and SS316 invisible grills in Madhapur, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-madhapur",
  keywords: [
    "safety nets madhapur",
    "pigeon nets madhapur hyderabad",
    "balcony safety nets madhapur",
    "invisible grills madhapur",
  ],
});

const faqs = [
  {
    question: "How do pigeon safety nets solve balcony and AC ledge mess in Madhapur?",
    answer:
      "Dense residential blocks in Madhapur often see pigeons nesting behind AC outdoor units and utility balconies. Tightly anchored pigeon safety nets seal off those ledges cleanly so birds move elsewhere without getting trapped.",
  },
  {
    question: "Are balcony safety nets practical for rented flats in Madhapur?",
    answer:
      "Yes. Our technicians use clean, minimal anchor points on concrete edges or structural framing so the netting holds tight without messy wall damage.",
  },
  {
    question: "Can you cover both a utility balcony and bedroom windows in one visit?",
    answer:
      "Yes. During your Madhapur site visit, we can measure utility balconies for pigeon or balcony nets and bedroom windows for window invisible grills or pet netting together.",
  },
];

export default function MadhapurPage() {
  return (
    <LocationPageTemplate
      area="Madhapur"
      slug="safety-nets-madhapur"
      heroEyebrow="Madhapur Residential & Apartment Service Area"
      heroHeading={`Pigeon Nets, Balcony Nets & Invisible Grills in Madhapur`}
      heroSub={`Keep compact utility balconies, windows, and AC ledges pigeon-free and family-safe across Madhapur apartments and residential blocks.`}
      solutionsHeading="Safety Net & Grill Options for Madhapur Homes"
      ctaTitle="Looking for Pigeon or Balcony Nets in Madhapur?"
      ctaSubtitle={`Call or WhatsApp ${SITE.name} for a free site measurement across Madhapur and receive a clear, itemized quote.`}
      imageSrc="/images/msn-pigeon-safety-net-hyderabad-1.webp"
      imageAlt="Low-visibility anti-bird barrier mesh enclosing a residential apartment balcony"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Urban Apartment Needs in Madhapur</h2>
            <p>
              Madhapur blends closely spaced mid-rise apartment buildings, shared residential complexes, and busy streets near commercial workspaces. Because buildings sit close together and many flats include recessed utility balconies and exterior AC ledges, residents frequently deal with two overlapping concerns: persistent pigeon roosting and unguarded balcony or window openings.
            </p>
            <p>
              {SITE.name} serves Madhapur directly as a service area, helping both homeowners and tenants turn dusty, bird-prone ledges into clean, usable space while adding dependable fall protection for children and pets.
            </p>
          </div>

          <div>
            <h2>What Works Best for Madhapur Flats</h2>
            <ol>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> UV-stabilized mesh stretched tightly across utility areas, wash balconies, and AC condenser niches so pigeons cannot perch or build nests.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Lightweight yet strong nylon or HDPE barriers that keep fresh air flowing into compact flats while protecting family members.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link> &amp; <Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Ideal for modern apartments looking for rust-free SS316 cable protection without heavy welded iron grilles.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Extra perimeter security when young kids or cats share upper-floor living spaces.
              </li>
            </ol>
          </div>

          <div>
            <h2>Clean Fitting for Occupied Apartments</h2>
            <p>
              Most flats in Madhapur are already furnished and occupied. Our technicians plan anchor placements carefully, seal perimeter border ropes snugly around pipes and AC lines, and inspect tension with you before finishing.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Schedule your Madhapur inspection</Link> today.
            </p>
          </div>
        </div>
      }
    />
  );
}
