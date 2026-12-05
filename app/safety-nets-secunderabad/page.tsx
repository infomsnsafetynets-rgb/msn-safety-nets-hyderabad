import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Secunderabad sub-area priorities (e.g., Sainikpuri / Trimulgherry / Begumpet) with client
export const metadata = buildMetadata({
  title: `Safety Nets in Secunderabad, ${SITE.city}`,
  description: `Balcony safety nets, pigeon safety nets, children & pet netting, and SS316 invisible grills across Secunderabad by ${SITE.name}. Free on-site visit.`,
  path: "/safety-nets-secunderabad",
  keywords: [
    "safety nets secunderabad",
    "pigeon nets secunderabad",
    "balcony safety nets secunderabad",
    "invisible grills secunderabad",
  ],
});

const faqs = [
  {
    question: "Do you serve both older residential colonies and new apartments across Secunderabad?",
    answer:
      "Yes. Our team covers independent bungalows, mid-rise apartments, and gated residential communities across Secunderabad with free on-site measurements.",
  },
  {
    question: "What works best for pigeon nesting on shaded Secunderabad verandas and window sills?",
    answer:
      "Our UV-stabilized pigeon safety nets seal open verandas, window alcoves, and AC condenser ledges cleanly so birds cannot roost or leave droppings.",
  },
  {
    question: "Can traditional mild steel window grills in Secunderabad homes be upgraded to invisible grills?",
    answer:
      "Yes. Many homeowners renovating Secunderabad flats and independent houses replace rusted iron bars with sleek SS316 balcony or window invisible grills.",
  },
];

export default function SecunderabadPage() {
  return (
    <LocationPageTemplate
      area="Secunderabad"
      slug="safety-nets-secunderabad"
      heroEyebrow="Secunderabad Residential Service Area"
      heroHeading={`Balcony Nets, Pigeon Control & Invisible Grills in Secunderabad`}
      heroSub={`Serving apartments, independent homes, and residential colonies across Secunderabad with UV-stabilized safety nets and SS316 invisible grills.`}
      solutionsHeading="Safety Solutions Across Secunderabad"
      ctaTitle="Book a Free Site Survey Anywhere in Secunderabad"
      ctaSubtitle={`Call or WhatsApp ${SITE.name} at ${SITE.phoneDisplay} for on-site measurements and clear itemized quotes in Secunderabad.`}
      imageSrc="/images/mns-balcony-safety-net-hyderabad-4.webp"
      imageAlt="Multi-bay residential parapet covered with tightly tensioned perimeter safety netting"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Serving Secunderabad&apos;s Diverse Residential Neighborhoods</h2>
            <p>
              Secunderabad features a rich blend of long-standing independent houses, shaded green residential colonies, multi-storey standalone flats, and modern gated apartments. Wide verandas, heritage-style recessed windows, and open utility balconies often face heavy bird activity from pigeons as well as fall-safety concerns for children, elders, and family pets.
            </p>
            <p>
              {SITE.name} treats Secunderabad as a core service area—our technicians travel directly to your residence to measure windows, verandas, and balconies and recommend practical, long-lasting installations.
            </p>
          </div>

          <div>
            <h2>Confirmed Services Available in Secunderabad</h2>
            <ul>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Humane exclusion netting tailored for verandas, AC ledges, and shaded window recesses.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Strong UV-stabilized nylon and HDPE meshes keeping balconies open to breeze while preventing accidental falls.
              </li>
              <li>
                <strong><Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link> &amp; <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Added safety across staircases, upper-floor railings, and terrace parapets.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Rust-resistant SS316 cable upgrades replacing older iron grates without darkening rooms.
              </li>
            </ul>
          </div>

          <div>
            <h2>Easy On-Site Assessment Across Secunderabad</h2>
            <p>
              Whether you live in an independent home or a multi-floor apartment building in Secunderabad, our team inspects mounting surfaces and provides a transparent quote before starting work.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Schedule your Secunderabad site visit</Link> or browse{" "}
              <Link href="/areas" className="text-[#8F3822] font-semibold">all service areas</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
