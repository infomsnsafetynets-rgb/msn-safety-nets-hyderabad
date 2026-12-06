import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Balcony Invisible Grills ${SITE.city}`,
  description: `Architectural SS316 marine steel balcony invisible grills fitted neatly in Hyderabad & Secunderabad. Unbroken views with child & pet protection.`,
  path: "/balcony-invisible-grills",
  keywords: [
    "balcony invisible grills hyderabad",
    "ss316 balcony cable grill secunderabad",
    "luxury apartment invisible grill hyderabad",
    "nylon coated ss316 balcony barrier",
  ],
});

const faqs = [
  {
    question: "How long does fitting SS316 balcony invisible grills take?",
    answer:
      "Aluminum perimeter track anchoring, cable stringing, tension calibration, and finish checks typically finish within four to eight hours for a regular residence balcony, depending on rail length and bends.",
  },
  {
    question: "Why do gated communities favor SS316 invisible grills over iron grilles?",
    answer:
      "Unlike bulky welded iron bars that cast heavy shadows and alter apartment facades, 2mm nylon-coated SS316 wires disappear cleanly from outside street distance and are widely accepted by Hyderabad RWAs.",
  },
  {
    question: "How do I maintain SS316 invisible grills during monsoon seasons?",
    answer:
      "Marine-grade SS316 stainless steel topped with an anti-UV clear nylon jacket does not rust or peel. Simply wipe dust off cables with a damp microfiber cloth every few weeks.",
  },
  {
    question: "Can cables be removed or cut in an emergency?",
    answer:
      "Yes. Fixed heavy iron grilles block balcony egress during fires; by contrast, tensioned SS316 wires can be severed in seconds with standard heavy-duty cutters.",
  },
];

export default function BalconyInvisibleGrillsPage() {
  return (
    <ServicePageTemplate
      title="Balcony Invisible Grills"
      slug="balcony-invisible-grills"
      heroHeadline={`Architectural SS316 Balcony Invisible Grills in ${SITE.city}`}
      heroSub={`Preserve wide lake, skyline, and courtyard views across ${SITE.serviceRegion} with slim 2mm marine-grade stainless cables anchored in rigid tracks.`}
      imagePath="/images/msn-invisible-grill-balcony-hyderabad-3.webp"
      imageAlt="Slim marine-grade SS316 vertical balcony invisible grill cables against an evening skyline"
      relatedServices={[
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Uncompromised Views Meets High-Tensile Balcony Safety</h2>
            <p>
              Panoramas overlooking{" "}
              <Link href="/safety-nets-kokapet" className="text-[#8F3822] font-semibold hover:underline">Kokapet</Link>,{" "}
              <Link href="/safety-nets-gachibowli" className="text-[#8F3822] font-semibold hover:underline">Gachibowli</Link>,{" "}
              <Link href="/safety-nets-jubilee-hills" className="text-[#8F3822] font-semibold hover:underline">Jubilee Hills</Link>, and{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#8F3822] font-semibold hover:underline">Banjara Hills</Link>{" "}
              lose their visual open feel the moment thick MS boxes are welded across balcony openings. Homeowners pay for open air and sightlines—not metallic shadows.
            </p>
            <p>
              {SITE.name} mounts anodized structural tracks flush into ceiling slabs and parapet concrete, threading continuous nylon-sheathed SS316 stainless steel wires at tight spacing so your balcony feels airy yet firmly enclosed.
            </p>
          </div>

          <div>
            <h2>Engineering Details That Matter on Site</h2>
            <ul>
              <li><strong>Vertical or Horizontal Tension Layouts:</strong> Configured to suit your railing height and child-climbing deterrence preferences, with stiffening bars fitted on extra-tall spans.</li>
              <li><strong>Marine SS316 Core &amp; Nylon Jacket:</strong> Engineered against Hyderabad monsoon dampness without flaking paint or orange rust streaks staining white parapet tiles.</li>
              <li><strong>Optional Bird-Spacing Tightening:</strong> Select closer wire gaps or combine with discreet perimeter mesh when keeping both children safe and balconies pigeon-free.</li>
            </ul>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Balcony Grill &amp; Ceiling Hanger Combinations
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/msn-invisible-grill-balcony-hyderabad-1.webp",
                  label: "Slim Track Balcony Alignment",
                  alt: "Vertical SS316 balcony invisible grill cables anchored cleanly along a parapet rail",
                },
                {
                  src: "/images/msn-balcony-grill-cloth-hanger-hyderabad-1.webp",
                  label: "Invisible Grills + Cloth Hanger",
                  alt: "Balcony fitted with SS316 invisible grill wires alongside ceiling cloth hanger rods",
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
              Hold Actual Track &amp; SS316 Cable Swatches Before Deciding
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Compare 2mm cable thickness alongside matching{" "}
              <Link href="/window-invisible-grills" className="text-[#8F3822] font-bold hover:underline">Window Invisible Grills</Link>{" "}
              on our free home survey visit.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              View{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">service localities</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">book your inspection</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
