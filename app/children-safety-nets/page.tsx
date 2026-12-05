import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Children Safety Nets in ${SITE.city}`,
  description: `Tightly tensioned child protection safety nets for balconies, duplex stairs, and bedroom windows in Hyderabad & Secunderabad. Free home check.`,
  path: "/children-safety-nets",
  keywords: [
    "children safety nets hyderabad",
    "toddler balcony protection hyderabad",
    "duplex staircase safety net",
    "child proof window netting secunderabad",
  ],
});

const faqs = [
  {
    question: "Why use dedicated children safety nets around staircases and balconies?",
    answer:
      "Even sleek glass or horizontal balcony bars invite curious toddlers to climb or drop items, and internal duplex stairs leave vertical baluster spaces. Tightly laced safety netting removes climbing leverage cleanly.",
  },
  {
    question: "Are anchor fittings and twine edges safe for curious hands?",
    answer:
      "Our child protection lines avoid brittle plastic ties and rough metal burrs; border ropes are lashed cleanly onto recessed stainless anchors so tiny hands cannot loosen corner seams.",
  },
  {
    question: "Can apartment owners keep child nets up without RWA objections?",
    answer:
      "Yes. Staircase netting stays completely indoors, and exterior neutral nets follow uniform building line guidelines preferred by Hyderabad facility committees.",
  },
  {
    question: `How do I schedule a free site survey in ${SITE.city}?`,
    answer: `Reach ${SITE.name} directly on ${SITE.phoneDisplay} or WhatsApp photos of your stairs or balcony for a complimentary site visit anywhere across ${SITE.serviceRegion}.`,
  },
];

export default function ChildrenSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Children Safety Nets"
      slug="children-safety-nets"
      heroHeadline={`Child-Safe Balcony & Staircase Netting in ${SITE.city}`}
      heroSub={`Smooth, tension-locked containment nets designed to shield toddlers across balconies, wide windows, and duplex stairwells in ${SITE.serviceRegion}.`}
      imagePath="/images/msn-children-safety-net-hyderabad-1.webp"
      imageAlt="Smooth child protection safety netting anchored neatly along residential balcony balusters"
      relatedServices={[
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Layered Fall Prevention for Growing Households</h2>
            <p>
              Toddlers move fast around patio sliders, sofa edges pushed near windows, and open mezzanine stair landings. Parents across{" "}
              <Link href="/safety-nets-kondapur" className="text-[#8F3822] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-miyapur" className="text-[#8F3822] font-semibold hover:underline">Miyapur</Link>,{" "}
              <Link href="/safety-nets-manikonda" className="text-[#8F3822] font-semibold hover:underline">Manikonda</Link>, and{" "}
              <Link href="/safety-nets-jubilee-hills" className="text-[#8F3822] font-semibold hover:underline">Jubilee Hills</Link>{" "}
              choose dedicated child netting so open windows and indoor play corridors remain sunlit without constant worry.
            </p>
            <p>
              {SITE.name} pairs reduced-aperture mesh geometry with rigid edge cordoning so kids cannot wedge feet into sagging pockets or reach around open railing sides.
            </p>
          </div>

          <div>
            <h2>Key Interior &amp; Exterior Mounting Zones</h2>
            <ul>
              <li><strong>Balcony Parapets &amp; Full Heights:</strong> Continuous slab-to-soffit screens stopping children from boosting over chairs or planter boxes.</li>
              <li><strong>Open Duplex Stairwells:</strong> Floor-to-ceiling vertical panels covering wide wood or stainless stair railings cleanly inside villas and penthouses.</li>
              <li><strong>Bedroom &amp; Playroom Windows:</strong> Discrete interior frames shielding sliding casement openings without blocking cross-breezes.</li>
            </ul>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Need Advice Between Nets &amp; Invisible Grills?
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              During your free measurement visit, compare fine child safety netting alongside{" "}
              <Link href="/balcony-invisible-grills" className="text-[#8F3822] font-bold hover:underline">SS316 invisible grills</Link>{" "}
              in person.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Browse{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">service locations</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">request an on-site quote</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
