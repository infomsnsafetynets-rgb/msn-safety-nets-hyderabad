import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Banjara Hills road numbers or sub-enclave names before referencing specifics
export const metadata = buildMetadata({
  title: `Safety Nets in Banjara Hills, ${SITE.city}`,
  description: `Discreet SS316 balcony & window invisible grills, balcony safety nets, pet nets, and pigeon netting in Banjara Hills, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-banjara-hills",
  keywords: [
    "safety nets banjara hills",
    "invisible grills banjara hills hyderabad",
    "balcony invisible grills banjara hills",
    "pigeon nets banjara hills",
  ],
});

const faqs = [
  {
    question: "Why do Banjara Hills residences prefer SS316 invisible grills over iron grilles?",
    answer:
      "Banjara Hills homes and boutique apartments feature architectural facades, stone cladding, and lush tree-line views. Slim nylon-coated SS316 invisible grills preserve those aesthetics without rust stains or heavy bars.",
  },
  {
    question: "Can window invisible grills be installed cleanly on wooden or UPVC window frames in Banjara Hills?",
    answer:
      "Yes. Our team inspects the window frame material—concrete reveal, stone, aluminum, UPVC, or hardwood—and selects matching mounting anchors during the site visit.",
  },
  {
    question: "Do you also offer low-visibility pigeon nets for Banjara Hills balconies?",
    answer:
      "Yes. Fine monofilament pigeon safety nets block birds from entering balconies and AC ledges while remaining discreet from street level.",
  },
];

export default function BanjaraHillsPage() {
  return (
    <LocationPageTemplate
      area="Banjara Hills"
      slug="safety-nets-banjara-hills"
      heroEyebrow="Banjara Hills Architectural Protection Service Area"
      heroHeading={`Invisible Grills & Discreet Safety Nets in Banjara Hills`}
      heroSub={`Low-visibility SS316 balcony and window invisible grills alongside fine safety netting tailored for upscale apartments and bungalows in Banjara Hills.`}
      solutionsHeading="Aesthetic Safety Options for Banjara Hills Homes"
      ctaTitle="Preserve Your Views & Property Aesthetics in Banjara Hills"
      ctaSubtitle="Arrange a discreet on-site consultation in Banjara Hills with SS316 cable and low-visibility netting samples."
      imageSrc="/images/mns-invisible-grill-balcony-hyderabad-2.webp"
      imageAlt="Compact aluminum perimeter tracks holding vertical SS316 invisible grill cables across a balcony"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Low-Visibility Safety for Refined Residences in Banjara Hills</h2>
            <p>
              Banjara Hills is known for tree-lined residential lanes, custom-designed independent homes, and spacious luxury apartments where exterior aesthetics, natural stone finishes, and unobstructed greenery views matter deeply. Heavy mild steel grilles quickly detract from modern facades, while open balconies and wide casement windows still require dependable child, pet, and bird protection.
            </p>
            <p>
              {SITE.name} serves Banjara Hills with neat, unobtrusive installations engineered to blend quietly into architectural elevations.
            </p>
          </div>

          <div>
            <h2>Preferred Solutions for Banjara Hills Properties</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Marine-grade SS316 cables tensioned inside slim aluminum channels keep balcony views open while protecting children and pets.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Tailored for tall bedroom and living-room windows without blocking cross-breezes or exterior elevation lines.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> Fine monofilament nylon netting for open duplex terraces, balconies, and indoor stair railings.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link> &amp; <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Protects terrace gardens and balcony ledges from bird mess while keeping pets secure.
              </li>
            </ul>
          </div>

          <div>
            <h2>Careful Workmanship on Granite, Wood &amp; Finished Walls</h2>
            <p>
              Because Banjara Hills properties often feature finished granite coping, textured exteriors, or custom window reveals, our technicians inspect every mounting surface on-site before quoting or drilling.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Request your Banjara Hills site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
