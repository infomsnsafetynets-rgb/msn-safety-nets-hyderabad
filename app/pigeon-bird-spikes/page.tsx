import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/data/site";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata = buildMetadata({
  title: `Pigeon Bird Spikes in ${SITE.city}`,
  description: `UV-stabilized polycarbonate and stainless pigeon bird spikes for parapet walls, AC canopies, window ledges, and beams in Hyderabad & Secunderabad.`,
  path: "/pigeon-bird-spikes",
  keywords: [
    "pigeon bird spikes hyderabad",
    "anti bird spikes secunderabad",
    "parapet bird spikes hyderabad",
    "ac canopy bird deterrent spikes",
  ],
});

const faqs = [
  {
    question: "Do pigeon bird spikes harm pigeons or other birds?",
    answer:
      "No. Blunt-tipped polycarbonate and rounded stainless spikes simply make narrow ledges uncomfortable for landing, prompting pigeons to fly elsewhere without injury.",
  },
  {
    question: "Where do bird spikes work better than bird safety nets?",
    answer:
      "Spikes are ideal along narrow exposed parapets, compound walls, signage boards, exterior AC outdoor tops, and sunshades where full vertical netting cannot be anchored across an open span.",
  },
  {
    question: "How are bird spikes mounted onto parapet walls and metal AC canopies?",
    answer:
      "Technicians clean the ledge surface first and fasten spike strips using weather-grade outdoor adhesive, cable ties, or masonry screws depending on whether the substrate is concrete, granite, or sheet metal.",
  },
  {
    question: "Can bird spikes withstand Hyderabad summer heat and monsoon rain?",
    answer:
      "Yes. UV-inhibited polycarbonate strips resist yellowing and cracking under harsh afternoon sun while remaining rust-free through heavy monsoon showers.",
  },
];

export default function PigeonBirdSpikesPage() {
  return (
    <ServicePageTemplate
      title="Pigeon Bird Spikes"
      slug="pigeon-bird-spikes"
      heroHeadline={`Anti-Roosting Pigeon Bird Spikes in ${SITE.city}`}
      heroSub={`Stop pigeons from perching along parapet ledges, AC tops, window chajjas, and signboards across ${SITE.serviceRegion} without blocking open views.`}
      imagePath="/images/msn-bird-spikes-hyderabad-1.webp"
      imageAlt="Weather-resistant polycarbonate pigeon bird spikes fitted along a concrete parapet wall"
      relatedServices={[
        { title: "Pigeon Safety Nets", slug: "pigeon-safety-nets" },
        { title: "Balcony Safety Nets", slug: "balcony-safety-nets" },
        { title: "Cloth Hangers", slug: "cloth-hangers" },
        { title: "Window Invisible Grills", slug: "window-invisible-grills" },
      ]}
      faqs={faqs}
      mainContent={
        <div className="space-y-8">
          <div>
            <h2>Keeping Narrow Ledges &amp; Rooftop Parapets Free of Droppings</h2>
            <p>
              While open apartment balconies and utility shafts are best enclosed with{" "}
              <Link href="/pigeon-safety-nets" className="text-[#8F3822] font-semibold hover:underline">pigeon safety nets</Link>,
              many residential buildings across{" "}
              <Link href="/safety-nets-banjara-hills" className="text-[#8F3822] font-semibold hover:underline">Banjara Hills</Link>,{" "}
              <Link href="/safety-nets-jubilee-hills" className="text-[#8F3822] font-semibold hover:underline">Jubilee Hills</Link>,{" "}
              <Link href="/safety-nets-begumpet" className="text-[#8F3822] font-semibold hover:underline">Begumpet</Link>, and{" "}
              <Link href="/safety-nets-uppal" className="text-[#8F3822] font-semibold hover:underline">Uppal</Link>{" "}
              also have exposed exterior cornices, terrace wall tops, solar water heater frames, and outdoor AC unit housings where birds roost daily.
            </p>
            <p>
              {SITE.name} installs low-profile polycarbonate and stainless bird deterrent strips cut accurately to ledge width so pigeons lose their landing grip without altering building elevation.
            </p>
          </div>

          <div>
            <h2>Ideal Surfaces for Bird Spike Strip Placement</h2>
            <ul>
              <li><strong>Terrace Parapets &amp; Compound Walls:</strong> Prevents flocks from lining up along upper perimeter edges overlooking driveways and sit-outs.</li>
              <li><strong>Window Chajjas &amp; Exterior Projections:</strong> Stops roosting above sliding glass frames where feathers and droppings wash down during rain.</li>
              <li><strong>Split-AC Compressor Tops &amp; Pipe Trays:</strong> Secures flat metal housings cleanly without obstructing fan intake or coil airflow.</li>
              <li><strong>Commercial Signage &amp; Porch Beams:</strong> Protects entry canopies, lettered boards, and covered car-parking steel beams.</li>
            </ul>
          </div>

          <div className="not-prose">
            <h2 className="font-heading text-2xl font-extrabold text-[#2B2F36] mb-4">
              Installed Bird Spike Applications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  src: "/images/msn-bird-spikes-hyderabad-1.webp",
                  label: "Terrace Parapet & AC Ledge Row",
                  alt: "Multi-row polycarbonate bird spikes aligned along a residential parapet wall beside an AC unit",
                },
                {
                  src: "/images/msn-bird-spikes-hyderabad-2.webp",
                  label: "Balcony Rail & Ledge Deterrent",
                  alt: "Close-up of polycarbonate anti-bird spikes keeping pigeons off exterior ledges",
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
              Combine Ledge Spikes with Balcony Netting on One Visit
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-3">
              During your free home survey, our technician measures open ledges in running feet and checks whether spikes, netting, or both suit your facade best.
            </p>
            <p className="text-xs font-semibold text-[#2B2F36]">
              Explore{" "}
              <Link href="/areas" className="text-[#8F3822] hover:underline">all Hyderabad service areas</Link>{" "}
              or{" "}
              <Link href="/contact#quote-form" className="text-[#8F3822] hover:underline">book a site visit</Link>.
            </p>
          </div>
        </div>
      }
    />
  );
}
