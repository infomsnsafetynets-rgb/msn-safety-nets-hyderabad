import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Uppal sub-locality priorities, RWA rules, and PIN codes with client
export const metadata = buildMetadata({
  title: `Safety Nets in Uppal, ${SITE.city}`,
  description: `UV-stabilized balcony safety nets, pigeon exclusion mesh, and SS316 invisible grills fitted in Uppal, Hyderabad by ${SITE.name}. Call ${SITE.phone}.`,
  path: "/safety-nets-uppal",
  keywords: [
    "safety nets uppal",
    "pigeon nets uppal hyderabad",
    "balcony safety nets uppal",
    "invisible grills uppal",
  ],
});

const faqs = [
  {
    question: "Why do Uppal apartments frequently combine pigeon netting with balcony nets?",
    answer:
      "Many standalone flats and residential blocks in Uppal have recessed wash balconies and outdoor AC compressor ledges where pigeons roost. Fitting UV-stabilized pigeon netting alongside balcony safety mesh keeps laundry areas clean while securing railings for children.",
  },
  {
    question: "Are SS316 invisible grills suitable for Uppal homes with older window openings?",
    answer:
      "Yes. As long as surrounding concrete sills or wall jambs are structurally sound, SS316 window invisible grills mount cleanly in slim tracks to replace rusted iron bars or protect sliding windows.",
  },
  {
    question: "What factors decide the cost of safety nets or invisible grills in Uppal?",
    answer:
      "Quotations depend on measured square footage, net twine or SS316 cable gauge, wall or ceiling anchor access, and whether utility shafts or wrap-around corners are included.",
  },
];

export default function UppalPage() {
  return (
    <LocationPageTemplate
      area="Uppal"
      slug="safety-nets-uppal"
      heroEyebrow="East Hyderabad Residential Service Area"
      heroHeading={`Balcony Safety Nets & Invisible Grills in Uppal, ${SITE.city}`}
      heroSub={`Dependable balcony protection, anti-bird utility mesh, ceiling cloth hangers, and SS316 invisible grills fitted on site across Uppal homes.`}
      solutionsHeading="Safety & Utility Options for Uppal Residences"
      ctaTitle="Schedule a Home Survey Anywhere in Uppal"
      ctaSubtitle={`Reach ${SITE.name} on ${SITE.phoneDisplay} for on-site measurements, sample review, and an itemized quote in Uppal.`}
      imageSrc="/images/msn-balcony-safety-net-hyderabad-8.webp"
      imageAlt="Bright daylight view of knotted white balcony safety netting tensioned along an Uppal apartment rail"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Practical Balcony &amp; Window Safety Across Uppal</h2>
            <p>
              Residential neighborhoods across Uppal combine independent multi-storey family homes, mid-rise apartment buildings, and compact utility verandas. Open sit-outs, kitchen wash areas, and exterior AC ledges face daily exposure to sun, monsoon rain, and nesting pigeons, while open railings and wide windows leave families looking for reliable child and pet safety barriers.
            </p>
            <p>
              {SITE.name} operates Uppal as a direct service area—our technicians visit your residence with net and SS316 stainless steel wire samples rather than outsourcing measurements.
            </p>
          </div>

          <div>
            <h2>Matching the Right System to Uppal Property Layouts</h2>
            <p>
              Older standalone buildings and newer gated apartments in Uppal differ in ceiling height, parapet thickness, and window framing. During an inspection, we help you choose between polymer mesh and marine-grade wire barriers:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose my-6">
              <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-gray-200/80">
                <h3 className="font-heading font-bold text-[#2B2F36] text-base mb-2">
                  Polymer Netting Options
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  UV-stabilized nylon and HDPE meshes work well for full-height enclosures, children, indoor pets, and bird-prone utility corners.
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-bold">
                  <Link href="/balcony-safety-nets" className="text-[#8F3822] hover:underline">Balcony Safety Nets</Link>
                  <Link href="/pigeon-safety-nets" className="text-[#8F3822] hover:underline">Pigeon Safety Nets</Link>
                  <Link href="/children-safety-nets" className="text-[#8F3822] hover:underline">Children Safety Nets</Link>
                  <Link href="/pet-safety-nets" className="text-[#8F3822] hover:underline">Pet Safety Nets</Link>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#FAFAFA] border border-gray-200/80">
                <h3 className="font-heading font-bold text-[#2B2F36] text-base mb-2">
                  SS316 Invisible Grills &amp; Utility Add-Ons
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                  Corrosion-resistant SS316 cables keep front balconies and sliding windows bright without heavy mild-steel bars, while pulley rods keep drying laundry off the floor.
                </p>
                <div className="flex flex-wrap gap-3 text-xs font-bold">
                  <Link href="/balcony-invisible-grills" className="text-[#8F3822] hover:underline">Balcony Invisible Grills</Link>
                  <Link href="/window-invisible-grills" className="text-[#8F3822] hover:underline">Window Invisible Grills</Link>
                  <Link href="/cloth-hangers" className="text-[#8F3822] hover:underline">Cloth Hangers</Link>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2>Anchoring Quality &amp; Quotation Transparency</h2>
            <p>
              Clean installation in occupied Uppal flats requires careful drilling into solid concrete lintels, structural columns, and sound brick masonry—never weak plaster alone. Utility pipes and AC lines are sealed neatly along border ropes so birds cannot slip through gaps.
            </p>
            <p>
              Because no two balconies share identical dimensions, estimates are calculated only after physical inspection—taking into account opening width and height, selected net denier or SS316 wire spacing, and mounting access.
            </p>
          </div>

          <div>
            <h2>How Your Uppal Installation Progresses</h2>
            <ul>
              <li>
                <strong>Measurement:</strong> Accurate on-site tape measurement of every balcony, window reveal, or utility shaft.
              </li>
              <li>
                <strong>Quotation:</strong> Itemized written pricing reviewed with you after inspecting material swatches.
              </li>
              <li>
                <strong>Installation:</strong> Tidy anchor placement, track alignment or border lacing, and uniform tensioning.
              </li>
              <li>
                <strong>Final Checking:</strong> Joint walkthrough verifying hook strength, edge closures, and clean balcony handover.
              </li>
            </ul>
            <p className="text-sm text-gray-600 mt-4">
              <Link href="/contact#quote-form" className="text-[#8F3822] font-semibold">Book an Uppal measurement visit</Link>{" "}
              or view neighboring service areas such as{" "}
              <Link href="/safety-nets-kharmanghat" className="text-[#8F3822] font-semibold">Kharmanghat</Link>,{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold">Secunderabad</Link>, and{" "}
              <Link href="/safety-nets-begumpet" className="text-[#8F3822] font-semibold">Begumpet</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
