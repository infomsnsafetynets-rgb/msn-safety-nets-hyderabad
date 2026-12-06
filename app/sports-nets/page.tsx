import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Sports Nets in ${SITE.city}`,
  description: `Heavy-duty HDPE sports boundary nets and overhead enclosures for gated-community courts, schools, and rooftop turfs in Hyderabad & Secunderabad.`,
  path: "/sports-nets",
  keywords: [
    "sports nets hyderabad",
    "terrace sports enclosure net",
    "badminton basketball boundary net hyderabad",
    "gated community court safety net",
  ],
});

const faqs = [
  {
    question: "Which sports setups can use custom boundary and overhead netting?",
    answer:
      "We fit boundary and overhead sports nets for box cricket, rooftop multisport turfs, apartment badminton and volleyball courts, football practice zones, and school play areas.",
  },
  {
    question: "How do sports nets protect parked cars and nearby apartment glass?",
    answer:
      "High-tensile knotted HDPE netting absorbs ball impact along court sides and overhead spans so fast shots stay inside the play area instead of hitting neighboring balconies, vehicles, or street traffic.",
  },
  {
    question: "Can sports netting be mounted onto existing steel poles or concrete roofs?",
    answer:
      "Yes. Our crew inspects pole spacing, concrete parapet beams, and tension wire lines during the site visit before recommending mesh aperture size and twine thickness.",
  },
  {
    question: "How is a quotation prepared for a residential or school sports enclosure?",
    answer:
      "Quotes depend on measured boundary length, enclosure height, overhead ceiling coverage, twine gauge, and support framing access. We share an itemized estimate after on-site measurement.",
  },
];

export default function SportsNetsPage() {
  return (
    <ServicePageTemplate
      title="Sports Nets"
      slug="sports-nets"
      heroHeadline={`Durable Boundary & Overhead Sports Nets in ${SITE.city}`}
      heroSub={`Keep balls inside rooftop turfs, gated-society play courts, and training grounds across ${SITE.serviceRegion} with impact-ready HDPE netting.`}
      imagePath="/images/msn-sports-net-hyderabad-1.webp"
      imageAlt="Outdoor multi-sport turf enclosed with tall perimeter poles, boundary nets, and overhead canopy netting"
      relatedServices={[
        { title: "Cricket Practice Nets", slug: "cricket-practice-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Pigeon Bird Spikes", slug: "pigeon-bird-spikes" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Containing Fast Play Around Apartments, Schools &amp; Rooftops</h2>
            <p>
              Shared sports courts inside gated residential townships, terrace play areas, and academy grounds across{" "}
              <Link href="/safety-nets-kompally" className="text-[#8F3822] font-semibold hover:underline">Kompally</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#8F3822] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#8F3822] font-semibold hover:underline">Miyapur</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold hover:underline">Secunderabad</Link>{" "}
              sit close to parked vehicles, residential glass windows, and landscaped walkways. Without tall side containment and overhead cover, stray shots frequently interrupt play or damage property.
            </p>
            <p>
              {SITE.name} supplies and rigs knotted, UV-stabilized HDPE sports netting tailored to court geometry, pole spacing, and the ball size used on site.
            </p>
          </div>

          <div>
            <h2>Sports Containment Configurations We Install</h2>
            <ul>
              <li><strong>Side Ball-Stop Perimeters:</strong> Tall vertical side screens stopping footballs, volleyballs, and tennis balls from clearing boundary fences.</li>
              <li><strong>Overhead Turf &amp; Box Enclosures:</strong> Tensioned ceiling netting anchored across steel posts to keep lofted hits safely inside rooftop courts.</li>
              <li><strong>Dedicated Cricket Cages:</strong> Pair general boundary spans with reinforced{" "}
                <Link href="/cricket-practice-nets" className="text-[#8F3822] font-semibold hover:underline">cricket practice nets</Link>{" "}
                for focused batting and bowling lanes.
              </li>
              <li><strong>All-Weather UV Twine:</strong> Treated HDPE resists sagging, fungal rot, and sun brittleness across open terraces.</li>
            </ul>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Sports Turf &amp; High-Span Netting Reference
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                <div className="relative aspect-[4/3] w-full bg-gray-100">
                  <Image
                    src="/images/msn-cricket-practice-net-hyderabad-1.webp"
                    alt="Green knotted HDPE sports practice enclosure mounted over an outdoor turf court"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="px-4 py-2.5 text-xs font-bold text-[#2B2F36]">Full Turf Side &amp; Ceiling Enclosure</p>
              </div>
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xs">
                <div className="relative aspect-[4/3] w-full bg-gray-100">
                  <Image
                    src="/images/msn-sports-net-hyderabad-1.webp"
                    alt="Full outdoor turf court wrapped in tall perimeter poles and overhead sports netting"
                    fill
                    sizes="(max-width: 640px) 100vw, 420px"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="px-4 py-2.5 text-xs font-bold text-[#2B2F36]">Multi-Sport Turf Canopy &amp; Side Netting</p>
              </div>
            </div>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Free On-Site Court Measurement &amp; Twine Sample Review
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Technicians inspect existing poles, parapet walls, and steel wire tension points on site before delivering a transparent itemized quote.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Browse{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">Hyderabad coverage zones</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">request a site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
