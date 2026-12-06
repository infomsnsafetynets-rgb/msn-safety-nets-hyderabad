import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Cloth Hangers in ${SITE.city}`,
  description: `Ceiling-mounted stainless steel pulley cloth drying hangers for apartments in Kharmanghat, Hyderabad & Secunderabad. Space-saving fitment.`,
  path: "/cloth-hangers",
  keywords: [
    "cloth hangers hyderabad",
    "ceiling cloth drying hanger kharmanghat",
    "pulley cloth dryer secunderabad",
    "balcony cloth hanger installation",
  ],
});

const faqs = [
  {
    question: "How do ceiling-mounted pulley cloth hangers save apartment balcony space?",
    answer:
      "Each drying rod lowers independently to waist height on dual nylon or steel pulley cords for hanging wet laundry, then hoists cleanly flush against your balcony soffit so the floor remains clear for seating or planters.",
  },
  {
    question: "Do stainless steel cloth hanger rods rust during Hyderabad monsoons?",
    answer:
      "We fit corrosion-resistant stainless steel pipes paired with ceiling brackets and coated pulley cords designed to stay smooth through humid monsoon weeks and constant wet garment contact.",
  },
  {
    question: "Can cloth hangers be paired with pigeon safety nets on the same utility balcony?",
    answer:
      "Yes. Technicians position ceiling pulley brackets clear of top border hooks so pigeon netting seals off the outer opening while every drying rod glides smoothly underneath.",
  },
  {
    question: "How long does installing a pulley cloth hanger set take?",
    answer:
      "Typical four-rod or six-rod ceiling hanger assemblies take roughly one to two hours to mark evenly, anchor into solid ceiling concrete, level the rods, and test individual cleat locks.",
  },
];

export default function ClothHangersPage() {
  return (
    <ServicePageTemplate
      title="Cloth Hangers"
      slug="cloth-hangers"
      heroHeadline={`Ceiling Pulley Cloth Hangers Across ${SITE.city}`}
      heroSub={`Clear wet drying stands off your veranda tiles across ${SITE.serviceRegion} using easy-hoist stainless steel ceiling rods sized for modern flats.`}
      imagePath="/images/msn-cloth-hanger-hyderabad-3.webp"
      imageAlt="Homeowner operating a ceiling-mounted stainless steel pulley cloth hanger with drying clothes"
      imagePosition="object-[center_25%]"
      relatedServices={[
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Maximize Utility &amp; Living Balconies Without Standing Racks</h2>
            <p>
              Folding floor dryers eat up tight utility verandas in residential layouts around{" "}
              <Link href="/safety-nets-kharmanghat" className="text-[#8F3822] font-semibold hover:underline">Kharmanghat</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#8F3822] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#8F3822] font-semibold hover:underline">Kondapur</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold hover:underline">Secunderabad</Link>, crowding doorways and collecting outdoor dust. Moving laundry upward keeps walkways completely open while lifting damp clothes straight into warm cross-breeze near ceiling level.
            </p>
            <p>
              {SITE.name} fits heavy-duty ceiling cloth drying hangers anchored directly into solid concrete soffits, matching rod length and pipe count cleanly to your balcony bay width.
            </p>
          </div>

          <div>
            <h2>Hardware Features Built for Daily Laundry Cycles</h2>
            <ul>
              <li><strong>Individual Rod Hoisting:</strong> Pull one bar down for shirts and towels while keeping heavy bedsheets raised neatly overhead.</li>
              <li><strong>Anti-Rust Stainless Piping:</strong> Moisture-resistant tubular rods avoid orange stains on white shirts and damp pillow covers.</li>
              <li><strong>Compact Wall Cleat Lock:</strong> Wall-mounted tie brackets keep hoist cords taut cleanly against the side pier—out of toddlers&apos; reach.</li>
              <li><strong>Clean Utility Pairing:</strong> Works seamlessly inside{" "}
                <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold hover:underline">pigeon safety net</Link>{" "}
                enclosures so clothes dry dust-free without bird droppings.
              </li>
            </ul>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Installed Cloth Hanger &amp; Balcony Views
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/msn-cloth-hanger-hyderabad-2.webp",
                  label: "Open Balcony Six-Rod Setup",
                  alt: "Six-rod stainless steel ceiling pulley cloth drying hanger installed neatly overhead",
                },
                {
                  src: "/images/msn-cloth-hanger-hyderabad-1.webp",
                  label: "Compact Veranda Pulley Set",
                  alt: "Ceiling-mounted stainless steel pulley cloth hanger fitted inside a covered veranda",
                },
                {
                  src: "/images/msn-cloth-hanger-hyderabad-4.webp",
                  label: "Twin-Bay Ceiling Setup",
                  alt: "Dual parallel stainless steel ceiling cloth hangers fitted side by side",
                },
                {
                  src: "/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp",
                  label: "Paired With Invisible Grills",
                  alt: "Ceiling pulley cloth hanger installed alongside SS316 balcony invisible grills",
                },
              ].map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                  <div className="relative aspect-[4/3] w-full bg-gray-100">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="px-4 py-2.5 text-xs font-bold text-[#2B2F36]">{photo.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Free Ceiling Span Check &amp; Rod Count Advice
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Technicians inspect soffit beam depth, overhead light fixtures, and window swing clearance before fitting four-rod or six-rod sets on site.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Explore{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">all service localities</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">schedule your site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
