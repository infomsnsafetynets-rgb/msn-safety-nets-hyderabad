import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Window Invisible Grills ${SITE.city}`,
  description: `Slim SS316 window invisible grills for UPVC sliding and casement apartment windows in Hyderabad & Secunderabad. Clear daylight and zero rust.`,
  path: "/window-invisible-grills",
  keywords: [
    "window invisible grills hyderabad",
    "upvc sliding window invisible grill",
    "ss316 bedroom window grill secunderabad",
    "child safety window grill hyderabad",
  ],
});

const faqs = [
  {
    question: "Will window invisible grills interfere with UPVC sliding tracks or mosquito nets?",
    answer:
      "No. Our fitters align recessed aluminum base tracks neatly along outer reveal faces or recessed casing edges so your glass sliders, latches, and pleated mosquito meshes move unobstructed.",
  },
  {
    question: "How long does fitting take across bedroom and hall windows?",
    answer:
      "Most three-bedroom apartments require four to six hours on site to anchor frames, calibrate SS316 cable tension per window bay, and seal clean silicone edges.",
  },
  {
    question: "Are window invisible grills compliant with apartment facade norms?",
    answer:
      "Yes. Ultra-thin vertical cables vanish against glass reflections from external courtyards, helping flat owners comply with RWA aesthetic restrictions.",
  },
  {
    question: "How do I clean window panes once invisible grills are mounted?",
    answer:
      "Cables flex gently under a soft sponge or microfiber squeegee pass, and rust-proof nylon coats allow easy damp wiping during routine house cleaning.",
  },
];

export default function WindowInvisibleGrillsPage() {
  return (
    <ServicePageTemplate
      title="Window Invisible Grills"
      slug="window-invisible-grills"
      heroHeadline={`Sleek SS316 Window Invisible Grills in ${SITE.city}`}
      heroSub={`Custom-mounted window safety cables engineered for French sliders, bedroom bays, and staircase voids across ${SITE.serviceRegion}.`}
      imagePath="/images/msn-invisible-grill-window-hyderabad-1.webp"
      imageAlt="Slim SS316 nylon-sheathed invisible grill strands tensioned inside an apartment window bay"
      relatedServices={[
        { title: "Balcony Invisible Grills", slug: "balcony-invisible-grills" },
        { title: "Children Safety Nets", slug: "children-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Daylight-Friendly Child &amp; Pet Safety for Sliding Windows</h2>
            <p>
              Modern builder flats throughout{" "}
              <Link href="/safety-nets-madhapur" className="text-[#8F3822] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-kondapur" className="text-[#8F3822] font-semibold hover:underline">Kondapur</Link>,{" "}
              <Link href="/safety-nets-manikonda" className="text-[#8F3822] font-semibold hover:underline">Manikonda</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold hover:underline">Secunderabad</Link>{" "}
              feature wide low-sill glass windows without external MS bars. Leaving casements open for evening air puts beds, sofas, and play corners beside deep vertical drops.
            </p>
            <p>
              {SITE.name} delivers slim SS316 window invisible grills tensioned tightly across every open sash—retaining sleek modern glass lines while safeguarding kids and curious pets.
            </p>
          </div>

          <div>
            <h2>Why Households Choose SS316 Window Profiles</h2>
            <ul>
              <li><strong>Tailored to Window Hardware:</strong> Cleanly clears latches, casement handles, and UPVC drainage slots without fouling window shutters.</li>
              <li><strong>Zero Rust Streaks or Repainting:</strong> Marine-grade stainless cables coated in clear nylon endure rain splash cleanly.</li>
              <li><strong>Fire-Safe Quick Release:</strong> Tensioned wires allow rapid bolt-cutter egress in emergencies unlike fixed welded iron grilles.</li>
            </ul>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Combine Balcony &amp; Window Invisible Grills in One Survey
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Inspect sample frames during a complimentary visit—compare{" "}
              <Link href="/balcony-invisible-grills" className="text-[#8F3822] font-bold hover:underline">Balcony Invisible Grills</Link>{" "}
              and window cable spacing directly on your frames.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Explore{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">service locations</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">schedule a free quote</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
