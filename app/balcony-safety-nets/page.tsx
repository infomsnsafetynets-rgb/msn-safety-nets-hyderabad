import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Balcony Safety Nets in ${SITE.city}`,
  description: `Secure apartment balconies against falls in Hyderabad & Secunderabad. Free site survey, UV-treated nylon & HDPE samples, clean installation.`,
  path: "/balcony-safety-nets",
  keywords: [
    "balcony safety nets hyderabad",
    "high rise balcony net secunderabad",
    "balcony barrier mesh hyderabad",
    "msn safety nets balcony",
  ],
});

const faqs = [
  {
    question: "How long does fitting a balcony safety net usually take?",
    answer:
      "Most single-bay apartment balconies are measured, drilled, tensioned, and handed over in two to three hours. Larger wrap-around terraces or duplex verandas usually complete within half a day.",
  },
  {
    question: "Do gated community RWAs allow balcony safety nets?",
    answer:
      "Neutral pearl-white and thin transparent nylon nets comply with typical Hyderabad apartment association elevation norms because they anchor cleanly inside parapet edges without altering building paint.",
  },
  {
    question: "How do I clean balcony safety netting over time?",
    answer:
      "Dust settles lightly on outdoor meshes during summer months; rinsing gently with plain garden-hose water or wiping accessible sections with mild soap restores clarity within minutes.",
  },
  {
    question: `How is billing calculated for balcony netting in ${SITE.city}?`,
    answer: `Charges reflect your exact measured open elevation in square feet plus selected twine gauge and border rope profile. Request a complimentary site inspection on ${SITE.phoneDisplay} before deciding.`,
  },
];

export default function BalconySafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Balcony Safety Nets"
      slug="balcony-safety-nets"
      heroHeadline={`Architectural Balcony Safety Nets Across ${SITE.city}`}
      heroSub={`Close parapet gaps and full balcony heights cleanly across ${SITE.serviceRegion}—preserving cross-breeze, natural daylight, and gated-society aesthetics.`}
      imagePath="/images/msn-balcony-safety-net-hyderabad-6.webp"
      imageAlt="Exterior view of floor-to-ceiling white balcony safety netting tensioned across an apartment rail"
      relatedServices={[
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Cloth Hangers", slug: "cloth-hangers" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Protecting Elevated Balconies Without Enclosing Your View</h2>
            <p>
              Upper-floor towers in{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#8F3822] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-madhapur" className="text-[#8F3822] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#8F3822] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#8F3822] font-semibold hover:underline">Kukatpally</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold hover:underline">Secunderabad</Link>{" "}
              frequently pair waist-high glass railings or slim metal bars with wide breeze corridors. While open verandas keep living rooms bright, families with toddlers, energetic pets, or outdoor seating setups need a dependable floor-to-soffit perimeter barrier.
            </p>
            <p>
              {SITE.name} tensions custom-sized copolymer safety meshes directly into solid slab ceilings and side concrete reveals, sealing vulnerable gaps while leaving sunlight and evening cross-winds completely untouched.
            </p>
          </div>

          <div>
            <h2>Where Balcony Netting Helps Every Day</h2>
            <ul>
              <li><strong>Toddler &amp; Child Fall Prevention:</strong> Eliminates climbable footholds along horizontal railing rails and conceals gap widths safely.</li>
              <li><strong>Safe Fresh-Air Pet Lounging:</strong> Gives indoor dogs and cats sunlit balcony time without risking slips over parapet walls.</li>
              <li><strong>Laundry &amp; Planter Containment:</strong> Stops gusts during monsoon squalls from knocking drying racks, planters, or toys onto pedestrian walkways below.</li>
              <li><strong>Clean Facade Harmony:</strong> Low-glare strands blend quietly against exterior concrete and sky backgrounds.</li>
            </ul>
          </div>

          <div>
            <h2>Choosing Between Monofilament Nylon &amp; Twisted HDPE</h2>
            <p>
              Our field technician brings sample coils of both materials during your free survey so you can judge optical clarity against your balcony daylight:
            </p>
            <h3>1. Low-Visibility Nylon Monofilament</h3>
            <p>
              Fine single-strand copolymer mesh favored by skyline-facing towers where minimal visual footprint from inside the living room is top priority.
            </p>
            <h3>2. Braided Knotted HDPE Twine</h3>
            <p>
              UV-inhibited high-density polyethylene engineered for sun-baked west-facing verandas, corner wind exposure, and long multi-bay spans.
            </p>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Recent Balcony Safety Net Views
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  src: "/images/msn-balcony-safety-net-hyderabad-7.webp",
                  label: "Clear Interior Sightline",
                  alt: "View from inside an apartment balcony enclosed with tensioned safety mesh",
                },
                {
                  src: "/images/msn-balcony-safety-net-hyderabad-8.webp",
                  label: "Knotted Corridor Netting",
                  alt: "Bright daylight knotted white safety netting anchored along a balcony railing",
                },
                {
                  src: "/images/msn-balcony-safety-net-hyderabad-1.webp",
                  label: "Full-Height Perimeter Screen",
                  alt: "High-tensile balcony safety net rigged neatly from parapet rail to ceiling soffit",
                },
              ].map((photo) => (
                <div key={photo.src} className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                  <div className="relative aspect-[4/3] w-full bg-gray-100">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 280px"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                  <p className="px-3.5 py-2.5 text-xs font-bold text-[#2B2F36]">{photo.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Free Site Survey &amp; Transparent Square-Foot Estimate
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Exact perimeter measurements, stainless steel anchor spacing, and border rope sizing are reviewed on site so there is never guesswork billing.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Explore{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">all Hyderabad service areas</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">book your inspection slot</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
