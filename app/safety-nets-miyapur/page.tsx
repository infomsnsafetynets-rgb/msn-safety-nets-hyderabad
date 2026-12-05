import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import LocationPageTemplate from "@/components/LocationPageTemplate";

// [VERIFY] Confirm specific Miyapur gated enclave names with client before mentioning any by name
export const metadata = buildMetadata({
  title: `Safety Nets in Miyapur, ${SITE.city}`,
  description: `Balcony safety nets, children & pet safety nets, pigeon nets, and SS316 invisible grills across Miyapur, ${SITE.city} by ${SITE.name}.`,
  path: "/safety-nets-miyapur",
  keywords: [
    "safety nets miyapur",
    "balcony safety nets miyapur hyderabad",
    "children safety nets miyapur",
    "invisible grills miyapur",
  ],
});

const faqs = [
  {
    question: "Why do large apartment communities in Miyapur prefer full-height balcony netting?",
    answer:
      "Multi-storey flats in Miyapur often feature open balconies overlooking podiums or internal roads. Full-height balcony safety nets protect children and pets while simultaneously blocking pigeon entry.",
  },
  {
    question: "Can you install invisible grills on bedrooms facing open grounds in Miyapur?",
    answer:
      "Yes. SS316 window invisible grills keep open breeze and daylight intact on upper floors while preventing accidental falls through sliding windows.",
  },
  {
    question: "How does pricing work if I have multiple balconies in my Miyapur flat?",
    answer:
      "Our team measures every balcony and window you want covered during one free visit and shares an itemized square-foot quote covering materials and installation.",
  },
];

export default function MiyapurPage() {
  return (
    <LocationPageTemplate
      area="Miyapur"
      slug="safety-nets-miyapur"
      heroEyebrow="Miyapur Gated Community Service Area"
      heroHeading={`Safety Nets & Invisible Grills in Miyapur, ${SITE.city}`}
      heroSub={`Complete balcony fall-protection netting, children & pet safety nets, pigeon control, and SS316 invisible grills for Miyapur apartment homes.`}
      solutionsHeading="Safety Barriers for Miyapur Apartments"
      ctaTitle="Ready to Childproof Your Miyapur Balcony?"
      ctaSubtitle="Call or WhatsApp our team for a free measurement anywhere in Miyapur—with zero hidden charges."
      imageSrc="/images/mns-balcony-safety-net-hyderabad-2.webp"
      imageAlt="Upper-floor concrete balcony enclosed seamlessly with tensioned polymer safety mesh"
      faqs={faqs}
      content={
        <div className="space-y-8">
          <div>
            <h2>Growing High-Rise &amp; Family Neighborhoods in Miyapur</h2>
            <p>
              Miyapur has expanded rapidly with multi-block gated apartment communities, high-rise residential towers, and family-oriented flats along Northwest Hyderabad&apos;s residential corridors. With open views across neighboring layouts and busy balconies used for gardening, play, and drying laundry, households regularly need reliable perimeter safety that does not compromise ventilation.
            </p>
            <p>
              {SITE.name} covers Miyapur as a regular service area, supplying UV-stabilized netting and marine-grade SS316 invisible grills fitted cleanly to match your balcony layout.
            </p>
          </div>

          <div>
            <h2>Combined Protection for Multi-Balcony Flats</h2>
            <p>
              Many two- and three-bedroom flats in Miyapur have one main sit-out balcony plus a smaller utility balcony and wide bedroom windows. Our team can tailor different solutions for each area in a single visit:
            </p>
            <ul>
              <li>
                <strong>Main Sit-Out Balcony:</strong> Choose sleek{" "}
                <Link href="/balcony-invisible-grills" className="text-[#8F3822] font-semibold">Balcony Invisible Grills</Link>{" "}
                for unobstructed views or low-visibility{" "}
                <Link href="/balcony-safety-nets" className="text-[#8F3822] font-semibold">Balcony Safety Nets</Link>.
              </li>
              <li>
                <strong>Utility Balcony &amp; AC Ledges:</strong> Fit{" "}
                <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold">Pigeon Safety Nets</Link>{" "}
                to keep birds, feathers, and droppings out.
              </li>
              <li>
                <strong>Stairways, Kids&apos; Rooms &amp; Pet Areas:</strong> Add{" "}
                <Link href="/children-safety-nets" className="text-[#8F3822] font-semibold">Children Safety Nets</Link>,{" "}
                <Link href="/pet-safety-nets" className="text-[#8F3822] font-semibold">Pet Safety Nets</Link>, or{" "}
                <Link href="/window-invisible-grills" className="text-[#8F3822] font-semibold">Window Invisible Grills</Link>.
              </li>
            </ul>
          </div>

          <div>
            <h2>Careful Installation &amp; Final Check</h2>
            <p>
              After neat drilling and uniform tensioning, our technicians inspect every anchor point and border rope with you before completing the job.{" "}
              <Link href="/contact" className="text-[#8F3822] font-semibold">Book your free Miyapur survey</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
