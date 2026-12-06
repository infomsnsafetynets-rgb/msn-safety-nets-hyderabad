import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm HITEC City residential tower RWA facade standards and PIN codes with client
export const metadata = buildMetadata({
  title: `Safety Nets in HITEC City, ${SITE.city}`,
  description: `High-rise balcony safety nets, SS316 invisible grills, pet barriers, and bird mesh for HITEC City apartments by ${SITE.name}. Free visit.`,
  path: "/safety-nets-hitec-city",
  keywords: [
    "safety nets hitec city",
    "invisible grills hitec city hyderabad",
    "balcony safety nets hitec city",
    "pigeon nets hitec city",
  ],
});

const faqs = [
  {
    question: "Can SS316 invisible grills be fitted on balconies with glass railings in HITEC City?",
    answer:
      "Yes. Our technicians anchor top and bottom aluminum tracks into structural concrete soffits, columns, and slab edges rather than clamping onto tempered glass panels.",
  },
  {
    question: "Do HITEC City high-rise apartments prefer invisible grills or nylon balcony nets?",
    answer:
      "Residents wanting slim, near-transparent cables that preserve wide skyline views typically pick SS316 balcony invisible grills, whereas families with toddlers or indoor cats often choose tight full-height nylon or HDPE safety nets.",
  },
  {
    question: "How can I book a site inspection and quote in HITEC City?",
    answer: `Contact ${SITE.name} at ${SITE.phoneDisplay} or submit the online quote form. Our technicians visit HITEC City apartments directly with samples and prepare an itemized estimate after measuring.`,
  },
];

export default function HitecCityPage() {
  return (
    <LocationPageTemplate
      area="HITEC City"
      slug="safety-nets-hitec-city"
      heroEyebrow="West Hyderabad High-Rise Service Area"
      heroHeading={`Safety Nets & SS316 Invisible Grills in HITEC City`}
      heroSub={`High-rise balcony netting, architectural SS316 invisible grills, pet enclosures, and pigeon screens fitted across HITEC City residences.`}
      solutionsHeading="High-Rise Safety Systems in HITEC City"
      ctaTitle="Securing a High-Rise Apartment in HITEC City?"
      ctaSubtitle={`Call or WhatsApp ${SITE.name} on ${SITE.phoneDisplay} for an on-site balcony and window survey in HITEC City.`}
      imageSrc="/images/msn-invisible-grill-panoramic-hyderabad-1.webp"
      imageAlt="Slim SS316 invisible grill cables installed across a high-rise HITEC City apartment window bay"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>High-Rise Balcony &amp; Window Engineering in HITEC City</h2>
            <p>
              Living in HITEC City frequently means occupying upper-storey apartments with floor-to-ceiling sliding glass, low glass balustrades, and wide open sit-outs exposed to brisk cross-winds. While elevated floors offer natural ventilation and expansive views, unguarded balcony drops and large bedroom window sliders call for dependable fall barriers that satisfy modern residential aesthetics.
            </p>
            <p>
              {SITE.name} serves HITEC City directly as a mobile field service area, bringing polymer mesh and marine-grade cable swatches straight to your apartment so hardware choices match both household safety needs and building rules.
            </p>
          </div>

          <div>
            <h2>Invisible Grills vs. Polymer Netting for Tall Towers</h2>
            <p>
              Selecting between cable grills and tensioned netting in HITEC City depends on family composition, facade appearance, and bird pressure:
            </p>
            <ul>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Thin nylon-coated SS316 stainless steel wires tensioned in anodized tracks resist weather corrosion while preserving daylight across tall glass facades.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Low-visibility UV-stabilized nylon and HDPE nets provide cushioned, full-span child fall protection across open balconies and internal stairs.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Dense four-edge sealed enclosures designed so curious cats and small dogs stay safely inside upper-floor sit-outs.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link> &amp; <Link href="/cloth-hangers" className="text-[#8F3822] font-semibold">Cloth Hangers</Link>:</strong> Clean bird exclusion around recessed utility ducts and AC ledges, paired with ceiling pulley hangers that keep compact balconies clutter-free.
              </li>
            </ul>
          </div>

          <div>
            <h2>Installation Discipline &amp; Quote Variables</h2>
            <p>
              Every high-rise installation around glass railings or stone cladding demands precise anchor placement into structural concrete slabs and vertical RCC columns—never drilling into glass panels or fragile cladding tiles. Final quotations reflect exact measured square footage, cable or twine specification, track configuration, and site access conditions rather than guesswork estimates.
            </p>
          </div>

          <div>
            <h2>Our Four-Step Delivery in HITEC City</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose my-6">
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8F3822] mb-1">1. Measurement</p>
                <p className="text-sm text-gray-600">On-site dimensioning of balcony rails, ceiling soffits, utility ducts, and sliding windows.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8F3822] mb-1">2. Quotation</p>
                <p className="text-sm text-gray-600">Side-by-side sample review with a clear itemized quote matched to your chosen grade.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8F3822] mb-1">3. Installation</p>
                <p className="text-sm text-gray-600">Structural drilling, track or hook mounting, and even perimeter lacing or wire tensioning.</p>
              </div>
              <div className="p-4 rounded-xl bg-[#FAFAFA] border border-gray-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8F3822] mb-1">4. Final Checking</p>
                <p className="text-sm text-gray-600">Walkthrough inspecting fastener stability, corner seals, and uniform barrier tension.</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              <Link href="/contact#quote-form" className="text-[#8F3822] font-semibold">Book a HITEC City apartment visit</Link>{" "}
              or view neighbouring corridors including{" "}
              <Link href="/safety-nets-madhapur" className="text-[#8F3822] font-semibold">Madhapur</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#8F3822] font-semibold">Gachibowli</Link>, and{" "}
              <Link href="/safety-nets-kondapur" className="text-[#8F3822] font-semibold">Kondapur</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
