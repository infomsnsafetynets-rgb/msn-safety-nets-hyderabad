import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Kompally villa community RWA facade guidelines, sub-pocket priorities, and PIN codes with client
export const metadata = buildMetadata({
  title: `Safety Nets in Kompally, ${SITE.city}`,
  description: `Balcony safety nets, children & pet mesh, pigeon netting, and SS316 invisible grills in Kompally, Hyderabad by ${SITE.name}. Free site survey.`,
  path: "/safety-nets-kompally",
  keywords: [
    "safety nets kompally",
    "balcony safety nets kompally hyderabad",
    "invisible grills kompally",
    "pigeon nets kompally",
  ],
});

const faqs = [
  {
    question: "What works better for duplex balconies and open terraces in Kompally?",
    answer:
      "Duplex villas and multi-floor apartments in Kompally often pair SS316 balcony invisible grills on street-facing sit-outs with UV-treated HDPE or nylon balcony safety nets along side utilities and upper landings.",
  },
  {
    question: "Can indoor staircase railings and villa windows in Kompally be protected together?",
    answer:
      "Yes. During a single visit, our technicians measure exterior balconies, duplex internal stairwells for child safety mesh, and bedroom windows for slim window invisible grills.",
  },
  {
    question: "How does MSN Safety Nets prepare a quotation for Kompally homes?",
    answer: `We inspect each opening on site, check whether masonry or railing anchors are needed, let you compare polymer and SS316 cable samples, and share an itemized estimate based on measured area and selected material grade. Call ${SITE.phoneDisplay} to arrange a visit.`,
  },
];

export default function KompallyPage() {
  return (
    <LocationPageTemplate
      area="Kompally"
      slug="safety-nets-kompally"
      heroEyebrow="North Hyderabad Residential Service Area"
      heroHeading={`Safety Nets & Invisible Grills in Kompally, ${SITE.city}`}
      heroSub={`Tailored balcony netting, duplex stair barriers, pigeon mesh, and SS316 invisible grills installed on site across Kompally residences.`}
      solutionsHeading="Safety Installations Available in Kompally"
      ctaTitle="Planning Balcony or Terrace Protection in Kompally?"
      ctaSubtitle={`Call or WhatsApp ${SITE.name} at ${SITE.phoneDisplay} for an on-site measurement visit with net and SS316 wire swatches in Kompally.`}
      imageSrc="/images/msn-balcony-safety-net-hyderabad-3.webp"
      imageAlt="Weather-stabilized balcony safety netting anchored cleanly along a Kompally apartment parapet"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Protecting Villas, Duplexes &amp; Gated Flats Across Kompally</h2>
            <p>
              Homeowners across Kompally live in a wide mix of independent duplex villas, low-density gated enclaves, and mid-rise residential apartment blocks. Broad sit-out balconies, upper-floor stairwells, and open setback spaces bring steady daylight and fresh air, yet those same open drops create everyday safety worries for toddlers, older family members, and indoor pets.
            </p>
            <p>
              {SITE.name} serves Kompally directly through mobile field crews—never as a separate branch office—bringing material samples straight to your home so you can choose barriers that blend neatly with your facade.
            </p>
          </div>

          <div>
            <h2>Balcony, Window &amp; Staircase Considerations in Kompally</h2>
            <p>
              Because many Kompally residences feature deeper verandas and double-height openings than compact central-city flats, barrier selection depends on how each opening is used:
            </p>
            <ul>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Soft, high-tensile nylon or knotted HDPE netting stretched taut across parapet walls, villa terraces, and internal duplex staircases.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Marine-grade SS316 stainless steel wires housed in slim aluminum tracks—well suited for front-elevation villa balconies and broad sliding windows where unobstructed views matter.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Four-edge laced perimeter barriers built to stop cats and small dogs from squeezing through railing gaps.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link> &amp; <Link href="/cloth-hangers" className="text-[#8F3822] font-semibold">Cloth Hangers</Link>:</strong> Humane bird exclusion around utility wash areas and ceiling-mounted pulley drying rods that free up veranda floor space.
              </li>
            </ul>
          </div>

          <div>
            <h2>Site Conditions &amp; What Shapes Your Quotation</h2>
            <p>
              Before drilling begins, technicians check overhead RCC beams, parapet plaster depth, and railing alignment so fasteners sit inside solid structure rather than brittle trim. No flat rates are guessed over the phone; every quotation depends on measured square footage, chosen polymer thickness or SS316 wire spacing, corner turns, and ladder or scaffolding access.
            </p>
          </div>

          <div>
            <h2>Four-Stage Fitting Workflow in Kompally</h2>
            <ol>
              <li>
                <strong>Measurement:</strong> We inspect every balcony, terrace edge, or window opening in person and record exact dimensions.
              </li>
              <li>
                <strong>Quotation:</strong> After you compare nylon, HDPE, and SS316 cable samples, we provide a clear itemized estimate before scheduling work.
              </li>
              <li>
                <strong>Installation:</strong> Hardware is anchored neatly into structural masonry or framing, then laced or tensioned evenly across the span.
              </li>
              <li>
                <strong>Final Checking:</strong> Together with you, our crew tests anchor firmness, border rope seals, and uniform wire or mesh tension prior to handover.
              </li>
            </ol>
            <p className="text-sm text-gray-600 mt-4">
              <Link href="/contact#quote-form" className="text-[#8F3822] font-semibold">Request a Kompally site survey</Link>{" "}
              or explore nearby service zones including{" "}
              <Link href="/safety-nets-nizampet" className="text-[#8F3822] font-semibold">Nizampet</Link>,{" "}
              <Link href="/safety-nets-bachupally" className="text-[#8F3822] font-semibold">Bachupally</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold">Secunderabad</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
