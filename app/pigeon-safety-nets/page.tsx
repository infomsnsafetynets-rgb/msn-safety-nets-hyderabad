import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Pigeon & Anti-Bird Nets ${SITE.city}`,
  description: `Keep balconies, utility shafts, and AC compressor ledges free of nesting pigeons across Hyderabad. Humane UV-stabilized barrier netting.`,
  path: "/pigeon-safety-nets",
  keywords: [
    "pigeon safety nets hyderabad",
    "anti bird netting secunderabad",
    "ac ledge pigeon control hyderabad",
    "balcony pigeon barrier mesh",
  ],
});

const faqs = [
  {
    question: "Can one visit seal off both my main balcony and outdoor AC compressor ledge?",
    answer:
      "Yes. Our technicians frequently cover living balconies, kitchen utility ducts, and narrow outdoor AC ledges in the same session, keeping compressor ventilation airflow open while shutting out roosting spaces.",
  },
  {
    question: "Does pigeon safety netting injure birds?",
    answer:
      "Never. When drum-tensioned firmly between wall anchors, smooth UV-treated anti-bird netting forms an inert vertical barrier that nudges pigeons to fly past cleanly without tangling or harm.",
  },
  {
    question: "How fast is installation completed and how do I maintain it?",
    answer:
      "Typical pigeon net jobs finish inside two to three hours. Periodic plain-water rinsing keeps outdoor dust off the filaments without affecting UV coatings.",
  },
  {
    question: "Do apartment associations allow pigeon netting in Hyderabad?",
    answer:
      "Fine black or neutral stone-colored nylon mesh is barely perceptible from street level, making it widely welcomed by residential RWAs across Hyderabad towers.",
  },
];

export default function PigeonSafetyNetsPage() {
  return (
    <ServicePageTemplate
      title="Pigeon Safety Nets"
      slug="pigeon-safety-nets"
      heroHeadline={`Humane Pigeon Control & Anti-Bird Nets in ${SITE.city}`}
      heroSub={`Keep drying areas, AC vents, and recessed window sills spotless across ${SITE.serviceRegion} using taut, weather-tested pigeon exclusion mesh.`}
      imagePath="/images/msn-pigeon-safety-net-hyderabad-1.webp"
      imageAlt="Fine low-visibility pigeon exclusion net covering a concrete utility balcony opening"
      relatedServices={[
        { title: "Cloth Hangers", slug: "cloth-hangers" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Pet Safety Nets", slug: "pet-safety-nets" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Ending Balcony Roosting &amp; AC Ledge Nesting Cleanly</h2>
            <p>
              High-density residential clusters across{" "}
              <Link href="/safety-nets-madhapur" className="text-[#8F3822] font-semibold hover:underline">Madhapur</Link>,{" "}
              <Link href="/safety-nets-kukatpally" className="text-[#8F3822] font-semibold hover:underline">Kukatpally</Link>,{" "}
              <Link href="/safety-nets-nizampet" className="text-[#8F3822] font-semibold hover:underline">Nizampet</Link>, and{" "}
              <Link href="/safety-nets-secunderabad" className="text-[#8F3822] font-semibold hover:underline">Secunderabad</Link>{" "}
              provide sheltered concrete overhangs where pigeons quickly build nests behind washing machines and outdoor split-AC condensers.
            </p>
            <p>
              Spikes alone rarely cover vertical open voids—so {SITE.name} fits tightly drum-tensioned pigeon exclusion screens tailored around pipe cutouts, exhaust fans, and drainage troughs without suffocating sunlight.
            </p>
          </div>

          <div>
            <h2>Common Nesting Pockets We Enclose</h2>
            <ul>
              <li><strong>Kitchen &amp; Laundry Utility Balconies:</strong> Protect freshly washed clothes and storage cabinets from feathers and corrosive droppings.</li>
              <li><strong>External AC Compressor Niches:</strong> Wrap condenser bays cleanly while retaining full technician service clearance or easy-unhook flaps where requested.</li>
              <li><strong>Window Chajjas &amp; Recessed Shafts:</strong> Seal awkward vertical concrete alcoves where birds shelter during summer heat and monsoons.</li>
            </ul>
          </div>

          <div className="bg-[#F4E8D8]/60 rounded-2xl p-6 border border-[#B5472D]/20 not-prose">
            <h3 className="text-lg font-extrabold text-[#2B2F36] mb-2">
              Free Site Check Around Pipes &amp; AC Reveals
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              Every apartment facade anchors slightly differently around concrete chajjas. Schedule a complimentary survey for exact measurements and mesh grade advice.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Explore{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">all service zones</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">request your free quote</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
