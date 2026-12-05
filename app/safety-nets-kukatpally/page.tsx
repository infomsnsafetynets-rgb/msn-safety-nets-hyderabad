import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Kukatpally / KPHB phase names or specific cluster references with client
export const metadata = buildMetadata({
  title: `Safety Nets in Kukatpally, ${SITE.city}`,
  description: `Balcony safety nets, pigeon safety nets, children & pet netting, and SS316 invisible grills in Kukatpally, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-kukatpally",
  keywords: [
    "safety nets kukatpally",
    "balcony safety nets kukatpally hyderabad",
    "pigeon nets kukatpally",
    "invisible grills kukatpally",
  ],
});

const faqs = [
  {
    question: "Can safety nets be installed on older concrete balconies as well as modern apartments in Kukatpally?",
    answer:
      "Yes. Whether your home in Kukatpally has traditional brick-and-concrete parapets, steel railings, or newer glass-railing balconies, our team selects matching anchors and tension ropes for a firm fit.",
  },
  {
    question: "Which net is better for heavy pigeon traffic around Kukatpally residential blocks?",
    answer:
      "For balconies and exterior shafts facing heavy pigeon nesting, our UV-stabilized HDPE pigeon netting holds tension well through intense summer heat and monsoon rain.",
  },
  {
    question: "Do you also fit window invisible grills for ground and upper floors in Kukatpally?",
    answer:
      "Yes, we measure and install SS316 window invisible grills on sliding and casement windows across residential apartments and independent houses in Kukatpally.",
  },
];

export default function KukatpallyPage() {
  return (
    <LocationPageTemplate
      area="Kukatpally"
      slug="safety-nets-kukatpally"
      heroEyebrow="Kukatpally Residential Service Area"
      heroHeading={`Balcony Safety Nets & Pigeon Control in Kukatpally`}
      heroSub={`Dependable balcony safety nets, pigeon exclusion mesh, children & pet netting, and SS316 invisible grills across Kukatpally apartments and independent homes.`}
      solutionsHeading="Safety Net & Grill Services in Kukatpally"
      ctaTitle="Schedule a Free Measurement in Kukatpally"
      ctaSubtitle="From standalone apartment buildings to gated communities across Kukatpally, our team measures on-site with zero obligation."
      imageSrc="/images/msn-invisible-grill-panoramic-hyderabad-1.webp"
      imageAlt="Floor-to-ceiling apartment window bay shielded with tensioned SS316 invisible grill wires"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Mixed Residential Architecture Across Kukatpally</h2>
            <p>
              Kukatpally combines established residential neighborhoods of independent two- and three-storey homes, mid-rise standalone apartment blocks, and larger multi-tower residential complexes. That variety means balconies and windows come in many shapes—from curved concrete parapets and metal grill verandas to wide sliding French windows.
            </p>
            <p>
              {SITE.name} serves Kukatpally with custom-cut netting and SS316 invisible grill tracks adapted to each building&apos;s exact structure.
            </p>
          </div>

          <div>
            <h2>Key Applications in Kukatpally Households</h2>
            <ul>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Seals off open verandas, laundry balconies, and AC ledges where pigeons frequently gather.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Reliable perimeter protection for elders, children, and pets without darkening indoor living rooms.
              </li>
              <li>
                <strong><Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link> &amp; <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Added security along wide railing gaps, stairwells, and terrace walls.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Rust-resistant SS316 stainless steel cables replacing bulky, repaint-heavy iron grates.
              </li>
            </ul>
          </div>

          <div>
            <h2>Built for Local Sun &amp; Monsoon Exposure</h2>
            <p>
              West-facing balconies and exposed terraces in Kukatpally face strong afternoon sun followed by seasonal downpours. Using UV-stabilized nylon or HDPE twines alongside stainless steel hardware helps keep installations taut and neat.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Request your Kukatpally site visit</Link> or explore{" "}
              <Link href="/areas" className="text-[#8F3822] font-semibold">nearby service areas</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
