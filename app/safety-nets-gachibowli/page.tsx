import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm exact Gachibowli society/cluster names & PIN codes with client if needed later
export const metadata = buildMetadata({
  title: `Safety Nets in Gachibowli, ${SITE.city}`,
  description: `High-rise balcony safety nets, child & pet nets, pigeon netting, and SS316 invisible grills across Gachibowli, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-gachibowli",
  keywords: [
    "safety nets gachibowli",
    "balcony safety nets gachibowli hyderabad",
    "invisible grills gachibowli",
    "pigeon nets gachibowli",
  ],
});

const faqs = [
  {
    question: "Which safety barrier works best for tall high-rise towers in Gachibowli?",
    answer:
      "Many upper-floor apartments in Gachibowli choose SS316 balcony invisible grills to keep wide skyline views clear, or UV-stabilized nylon balcony safety nets when families want soft, full-height fall protection for toddlers and pets.",
  },
  {
    question: "Can sliding balcony doors and tall windows in Gachibowli be secured together?",
    answer:
      "Yes. Our team measures both balconies and wide bedroom or living-room sliding windows during the same site visit, pairing balcony netting or balcony invisible grills with compact window invisible grills.",
  },
  {
    question: "How do I schedule an on-site measurement in Gachibowli?",
    answer: `Call or WhatsApp ${SITE.name} at ${SITE.phoneDisplay}. Our technicians visit Gachibowli residences directly for measurements, material samples, and an itemized quote.`,
  },
];

export default function GachibowliPage() {
  return (
    <LocationPageTemplate
      area="Gachibowli"
      slug="safety-nets-gachibowli"
      heroEyebrow="West Hyderabad High-Rise Service Area"
      heroHeading={`Balcony Safety Nets & Invisible Grills in Gachibowli, ${SITE.city}`}
      heroSub={`Tailored high-rise balcony safety nets, SS316 invisible grills, pet nets, and pigeon control mesh installed across Gachibowli apartments and gated towers.`}
      solutionsHeading="Popular Safety Installations in Gachibowli"
      ctaTitle="Need High-Rise Balcony Protection in Gachibowli?"
      ctaSubtitle="Book a free on-site measurement with our team—we bring nylon, HDPE, and SS316 cable samples straight to your Gachibowli apartment."
      imageSrc="/images/mns-balcony-safety-net-hyderabad-1.webp"
      imageAlt="High-tensile translucent safety mesh rigged tightly from balcony railing to concrete ceiling"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>High-Rise Apartment Safety Challenges in Gachibowli</h2>
            <p>
              Gachibowli&apos;s residential skyline is dominated by multi-storey gated towers, duplex penthouses, and expansive glass-fronted apartments built around major IT corridors. Because many homes sit ten floors or higher above open courtyards, balconies and broad sliding windows experience strong cross-breezes and open drop-offs. Leaving sliding balcony doors open for ventilation becomes a real concern for parents with young children or indoor pets.
            </p>
            <p>
              As a dedicated service area for {SITE.name}, Gachibowli receives on-site measurements and customized fitments that respect modern facade rules while eliminating dangerous gaps around railings, parapet walls, and utility ledges.
            </p>
          </div>

          <div>
            <h2>Recommended Solutions for Gachibowli Residences</h2>
            <ul>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>:</strong> Slim marine-grade SS316 stainless steel cables tensioned neatly along aluminum tracks, preserving panoramic views without bulky iron bars.
              </li>
              <li>
                <strong><Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link> &amp; <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>:</strong> UV-stabilized nylon and HDPE meshes anchored firmly into concrete slabs and pillars for toddler safety.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Tightly laced full-height enclosures that stop curious cats and small dogs from climbing balcony ledges.
              </li>
              <li>
                <strong><Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link> &amp; <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Clean protection for wide bedroom windows and outdoor AC ledges where pigeons frequently roost.
              </li>
            </ul>
          </div>

          <div>
            <h2>From On-Site Survey to Handover in Gachibowli</h2>
            <p>
              Every apartment layout in Gachibowli varies—some balconies wrap around corners while others have recessed utility niches. Rather than guessing measurements over the phone, our technician visits your flat to inspect concrete or granite surfaces, confirm whether horizontal or vertical invisible grill tracks or fine-mesh netting suits your layout best, and provide a clear itemized quote before work starts.
            </p>
          </div>
        </div>
      }
    />
  );
}
