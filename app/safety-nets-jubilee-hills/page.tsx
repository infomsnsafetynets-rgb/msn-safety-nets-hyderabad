import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Jubilee Hills specific phase/enclave names before citing any sub-zones
export const metadata = buildMetadata({
  title: `Safety Nets in Jubilee Hills, ${SITE.city}`,
  description: `SS316 balcony & window invisible grills, children & pet safety nets, and pigeon control netting for villas and homes in Jubilee Hills, ${SITE.city}.`,
  path: "/safety-nets-jubilee-hills",
  keywords: [
    "safety nets jubilee hills",
    "invisible grills jubilee hills hyderabad",
    "villa balcony safety nets jubilee hills",
    "window invisible grills jubilee hills",
  ],
});

const faqs = [
  {
    question: "How do villa and duplex owners in Jubilee Hills secure double-height balconies and open staircases?",
    answer:
      "We pair SS316 balcony invisible grills on exterior sit-outs with discreet children safety nets or pet safety nets across internal duplex railings and open landings.",
  },
  {
    question: "Do invisible grills rust during Hyderabad's monsoon in open hillside homes?",
    answer:
      "No. Our invisible grills use marine-grade SS316 stainless steel cables encased in clear nylon coating, built to resist moisture and outdoor corrosion.",
  },
  {
    question: "Can pigeon nets be fitted unobtrusively on villa pergolas or upper-floor window recesses in Jubilee Hills?",
    answer:
      "Yes. Our team measures custom recesses and upper balconies on-site and fits fine, neutral-toned pigeon safety nets so birds stay out without altering villa aesthetics.",
  },
];

export default function JubileeHillsPage() {
  return (
    <LocationPageTemplate
      area="Jubilee Hills"
      slug="safety-nets-jubilee-hills"
      heroEyebrow="Jubilee Hills Villa & Residence Service Area"
      heroHeading={`Invisible Grills & Safety Nets for Jubilee Hills Homes`}
      heroSub={`Tailored SS316 balcony & window invisible grills, duplex child & pet safety nets, and discreet pigeon netting for villas and apartments in Jubilee Hills.`}
      solutionsHeading="Safety Solutions Suited for Jubilee Hills Properties"
      ctaTitle="Arrange a Private On-Site Survey in Jubilee Hills"
      ctaSubtitle="Our technicians bring SS316 cable and netting samples directly to your Jubilee Hills home for accurate measurement."
      imageSrc="/images/mns-invisible-grill-balcony-hyderabad-1.webp"
      imageAlt="Slim marine-grade SS316 invisible grill strands lined up neatly along an apartment balcony"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Custom Fitments for Independent Villas &amp; Duplexes in Jubilee Hills</h2>
            <p>
              Jubilee Hills stands apart for its spacious independent bungalows, multi-level villas, landscaped terraces, and low-rise luxury residences. Unlike uniform apartment blocks, homes here frequently feature wide wrap-around balconies, oversized glass windows, open atrium staircases, and shaded upper ledges that require customized safety measurements rather than standard one-size panels.
            </p>
            <p>
              {SITE.name} serves Jubilee Hills as a dedicated service area, fitting clean, architecturally sensitive barriers that safeguard families and pets while honoring your home&apos;s open design.
            </p>
          </div>

          <div>
            <h2>Key Solutions for Jubilee Hills Residences</h2>
            <ol>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Sleek SS316 stainless steel cable spans along wide sit-outs and upper decks, keeping garden and city views clear.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Secures large bedroom and lounge windows cleanly without heavy iron bars blocking daylight.
              </li>
              <li>
                <strong><Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link> &amp; <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Soft, high-tensile mesh along duplex stairwells, mezzanine galleries, and balcony railings.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link> &amp; <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Discreet exclusion netting for AC ledges, utility decks, and shaded overhangs.
              </li>
            </ol>
          </div>

          <div>
            <h2>Measured &amp; Quoted On-Site</h2>
            <p>
              Every villa and apartment in Jubilee Hills is inspected in person so track profiles, anchor spacing, and netting tension match your exact structure.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Book your Jubilee Hills consultation</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
