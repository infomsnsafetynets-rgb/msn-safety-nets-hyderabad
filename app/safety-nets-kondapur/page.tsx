import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm Kondapur residential society details before referencing specific complexes
export const metadata = buildMetadata({
  title: `Safety Nets in Kondapur, ${SITE.city}`,
  description: `Child safety nets, pet safety nets, balcony safety netting, pigeon nets, and SS316 invisible grills across Kondapur, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-kondapur",
  keywords: [
    "safety nets kondapur",
    "children safety nets kondapur hyderabad",
    "invisible grills kondapur",
    "balcony safety nets kondapur",
  ],
});

const faqs = [
  {
    question: "How do families in Kondapur protect both balconies and indoor duplex stairs?",
    answer:
      "We combine full-height balcony safety nets or SS316 balcony invisible grills outdoors with vertical children safety netting along internal staircase railings and upper landings.",
  },
  {
    question: "Can pigeon nets be added without blocking sunlight in north- or east-facing Kondapur flats?",
    answer:
      "Yes. Fine nylon pigeon netting and slim invisible grill cables let natural sunlight pass straight through while keeping balconies clean and protected.",
  },
  {
    question: "How can I arrange a quote in Kondapur?",
    answer: `Call or WhatsApp ${SITE.phoneDisplay}. Our team visits apartments and independent homes across Kondapur for free measurements.`,
  },
];

export default function KondapurPage() {
  return (
    <LocationPageTemplate
      area="Kondapur"
      slug="safety-nets-kondapur"
      heroEyebrow="Kondapur Family Community Service Area"
      heroHeading={`Children, Pet & Balcony Safety Nets in Kondapur`}
      heroSub={`Family-focused balcony safety nets, staircase child protection mesh, pigeon nets, and SS316 invisible grills across Kondapur, ${SITE.city}.`}
      solutionsHeading="Safety Solutions Tailored for Kondapur Homes"
      ctaTitle="Protect Your Family Balcony in Kondapur"
      ctaSubtitle={`Reach ${SITE.name} for a free on-site measurement in Kondapur and compare net and SS316 invisible grill samples in person.`}
      imageSrc="/images/msn-children-safety-net-hyderabad-1.webp"
      imageAlt="Tightly fastened protective child safety netting spanning horizontal balcony rail bars"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Family-Focused Apartment Living in Kondapur</h2>
            <p>
              Kondapur has grown into one of West Hyderabad&apos;s busiest residential hubs for young families, featuring multi-storey gated communities alongside mid-rise standalone apartment buildings. Wide sit-out balconies, open parapet railings, and duplex units with internal staircases make child and pet fall prevention a primary concern for parents.
            </p>
            <p>
              {SITE.name} serves Kondapur with custom-measured barriers that turn open ledges into safe everyday play and relaxation spaces without making rooms feel dark or enclosed.
            </p>
          </div>

          <div>
            <h2>Choosing Between Safety Nets &amp; Invisible Grills in Kondapur</h2>
            <p>
              Homeowners in Kondapur often ask whether to install polymer netting or stainless steel cables. Our technician explains both options during your site survey:
            </p>
            <ul>
              <li>
                <strong><Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link> &amp; <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>:</strong> Flexible, soft-touch UV-stabilized nylon or HDPE mesh suited for toddlers around balcony railings and internal stairs.
              </li>
              <li>
                <strong><Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>:</strong> Tightly anchored enclosures keeping cats and small dogs safely inside elevated apartments.
              </li>
              <li>
                <strong><Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link> &amp; <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>:</strong> Long-lasting SS316 stainless steel cables for homeowners seeking minimal visual obstruction and rust resistance.
              </li>
              <li>
                <strong><Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>:</strong> Humane perimeter netting for utility balconies and AC outdoor ledges.
              </li>
            </ul>
          </div>

          <div>
            <h2>Transparent Quotes After Exact Measurement</h2>
            <p>
              Whether you are securing a single utility window or multiple full-width balconies in Kondapur, our team calculates quotes strictly from your measured dimensions and chosen material grade—no guesswork.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Book your Kondapur site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
