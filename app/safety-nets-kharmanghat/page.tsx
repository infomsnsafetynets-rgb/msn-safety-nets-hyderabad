import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm specific Kharmanghat sub-localities or landmark roads before naming them individually
export const metadata = buildMetadata({
  title: `Safety Nets in Kharmanghat, ${SITE.city}`,
  description: `Balcony safety nets, children & pet mesh, pigeon netting, cloth hangers, and SS316 invisible grills in Kharmanghat, Hyderabad by ${SITE.name}.`,
  path: "/safety-nets-kharmanghat",
  keywords: [
    "safety nets kharmanghat",
    "balcony safety nets kharmanghat hyderabad",
    "pigeon nets kharmanghat",
    "invisible grills kharmanghat hyderabad",
    "cloth hangers kharmanghat",
  ],
});

const faqs = [
  {
    question: "How quickly can your team visit Kharmanghat for measurements?",
    answer: `Being based directly around ${SITE.address}, our field technicians reach residential streets and apartment blocks in Kharmanghat promptly with nylon, HDPE, SS316 cable, and cloth hanger hardware samples.`,
  },
  {
    question: "Which solutions do Kharmanghat homeowners request most frequently?",
    answer:
      "Families in Kharmanghat commonly combine balcony fall-protection nets or SS316 invisible grills with kitchen utility pigeon netting and ceiling-mounted stainless steel cloth hangers.",
  },
  {
    question: "Are ceiling cloth hangers installed cleanly in older or newly built Kharmanghat flats?",
    answer:
      "Yes. Our fitters check overhead concrete beams and plaster thickness before anchoring pulley cleats cleanly across apartment utility balconies and covered verandas.",
  },
];

export default function KharmanghatPage() {
  return (
    <LocationPageTemplate
      area="Kharmanghat"
      slug="safety-nets-kharmanghat"
      heroEyebrow="Local Kharmanghat & East Hyderabad Coverage"
      heroHeading={`Balcony Safety Nets, Grills & Cloth Hangers in Kharmanghat`}
      heroSub={`On-site survey, UV-treated netting, SS316 invisible grills, and pulley cloth drying hangers fitted cleanly across Kharmanghat, ${SITE.city}.`}
      solutionsHeading="Popular Safety & Utility Setups in Kharmanghat"
      ctaTitle="Arrange Your Free Kharmanghat Site Inspection"
      ctaSubtitle={`Speak with ${SITE.name} on ${SITE.phoneDisplay} for on-site measurements and material samples anywhere around Kharmanghat.`}
      imageSrc="/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp"
      imageAlt="Residential apartment balcony fitted with SS316 invisible grills and a ceiling pulley cloth hanger"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Serving Apartments &amp; Independent Homes Across Kharmanghat</h2>
            <p>
              Residential neighborhoods across Kharmanghat and nearby pockets of East and South-East Hyderabad combine multi-floor standalone apartments, duplex homes, and compact utility sit-outs. Keeping balconies child-safe, free from nesting pigeons, and uncluttered with laundry stands makes daily living far easier.
            </p>
            <p>
              With {SITE.name} operating directly from {SITE.address}, residents receive straightforward on-site dimensioning, clean drilling around tiles and concrete slabs, and clear written quotes before work begins.
            </p>
          </div>

          <div>
            <h2>Services Fitted in Kharmanghat Homes</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Smooth polymer containment mesh shielding upper verandas, bedroom windows, and internal stairs.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Humane perimeter exclusion around AC compressor ledges, open shafts, and laundry overhangs.
              </li>
              <li>
                <strong><Link href="/cloth-hangers" className="text-[#8F3822] font-semibold">Cloth Hangers</Link>:</strong> Ceiling-mounted stainless steel pulley drying rods keeping balcony walkways clear.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Rust-resistant SS316 cables providing modern open-view safety.
              </li>
            </ul>
            <p className="text-sm text-gray-600 mt-4">
              <Link href="/contact#quote-form" className="text-[#8F3822] font-semibold">Schedule a free Kharmanghat home survey</Link>{" "}
              or browse <Link href="/areas" className="text-[#8F3822] font-semibold">all Hyderabad coverage areas</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
