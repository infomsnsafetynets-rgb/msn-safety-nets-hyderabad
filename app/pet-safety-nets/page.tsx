import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Pet & Cat Safety Nets in ${SITE.city}`,
  description: `Zero-gap cat and dog balcony containment nets in Hyderabad & Secunderabad. Tight perimeter lacing and tough UV-treated mesh for safe fresh air.`,
  path: "/pet-safety-nets",
  keywords: [
    "pet safety nets hyderabad",
    "cat balcony net secunderabad",
    "dog apartment balcony net",
    "cat proof balcony hyderabad",
  ],
});

const faqs = [
  {
    question: "How does a cat safety net prevent squeezing through corners?",
    answer:
      "Cats probe upper corners and bottom floor sills first. We anchor stainless hooks closely along every vertical wall, floor concrete edge, and ceiling soffit, threading reinforced perimeter cord tightly so zero gaps remain.",
  },
  {
    question: "Can indoor cats scratch or chew easily through pet safety mesh?",
    answer:
      "While no polymer cord is completely immune to dedicated chewing if unmonitored, choosing heavier gauge knotted HDPE or reinforced braided twine gives far greater bite and claw resistance than thin anti-bird net.",
  },
  {
    question: "How long does fitting take for a cat-safe balcony enclosure?",
    answer:
      "Because perimeter hook spacing is denser for cat containment, a standard single balcony typically wraps up in three to four hours with thorough corner tension testing before handover.",
  },
  {
    question: "What maintenance keeps pet enclosure nets clean?",
    answer:
      "Sweep loose fur gently with a soft brush and wipe or hose off surface dust periodically; inspect bottom floor anchors whenever pressure-washing your balcony tiles.",
  },
];

export default function PetSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Pet Safety Nets"
      slug="pet-safety-nets"
      heroHeadline={`Cat & Dog Balcony Protection Nets in ${SITE.city}`}
      heroSub={`Close-spaced anchor networks engineered for curious cats and small-to-medium dogs in upper-floor flats across ${SITE.serviceRegion}.`}
      imagePath="/images/mns-pet-safety-net-hyderabad-1.webp"
      imageAlt="Reinforced braided pet safety net securing a high-rise balcony perimeter edge-to-edge"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Safe Sunlight &amp; Breeze for Apartment Cats &amp; Dogs</h2>
            <p>
              High-rise apartments in{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#8F3822] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-kokapet" className="text-[#8F3822] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#8F3822] font-semibold hover:underline">Madhapur</Link>, and{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#8F3822] font-semibold hover:underline">Banjara Hills</Link>{" "}
              can turn hazardous in seconds when a pigeon swoops past an open patio door or a curious cat leaps onto a slick glass ledge.
            </p>
            <p>
              {SITE.name} builds continuous pet containment screens sealed tight around AC drain pipes, side pilasters, and overhead slabs—giving pets safe fresh air without locking bedroom sliders shut all day.
            </p>
          </div>

          <div>
            <h2>What Sets Pet Containment Apart From Standard Mesh</h2>
            <ul>
              <li><strong>Dense Floor &amp; Sill Sealing:</strong> Bottom seams lock down below parapet gaps so paws cannot push underneath.</li>
              <li><strong>Heavier Knotted Twine Selection:</strong> Stronger UV-stabilized strands resist climbing claws and playful pawing better than lightweight bird netting.</li>
              <li><strong>Utility &amp; Window Enclosures:</strong> Extend seamless pet mesh across sliding French doors, utility lobbies, and upper louvers too.</li>
            </ul>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Discuss Pet-Specific Mesh Thickness On Site
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Kittens and agile cats often require tighter diamond apertures than sturdy outdoor dog barriers. See actual twine thicknesses during our free survey.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Check{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">Hyderabad coverage corridors</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">schedule a survey</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
