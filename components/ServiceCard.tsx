import Link from "next/link";
import Image from "next/image";
import { getWarrantyLabel } from "@/lib/data/claims";

interface ServiceCardProps {
  title: string;
  description: string;
  slug: string;
  category?: string;
  imagePath?: string;
  imageAlt?: string;
  imagePosition?: string;
  featured?: boolean;
}

export default function ServiceCard({
  title,
  description,
  slug,
  category,
  imagePath,
  imageAlt,
  imagePosition = "object-center",
  featured,
}: ServiceCardProps) {
  const warrantyLabel = getWarrantyLabel();

  return (
    <div
      className={`group flex flex-col justify-between rounded-2xl overflow-hidden bg-white border border-gray-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
        featured ? "ring-2 ring-[#B5472D]/35" : ""
      }`}
    >
      <div>
        <Link href={`/${slug}`} className="block relative w-full aspect-[16/10] bg-[#FAFAFA] overflow-hidden">
          {imagePath ? (
            <Image
              src={imagePath}
              alt={imageAlt || title}
              fill
              className={`object-cover ${imagePosition} group-hover:scale-105 transition-transform duration-500`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              loading="lazy"
            />
          ) : null}
          {category && (
            <span className="absolute top-3 left-3 bg-[#2B2F36]/85 text-[#F4E8D8] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full z-10">
              {category}
            </span>
          )}
          {featured && (
            <span
              className="absolute top-3 right-3 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md z-10"
              style={{
                background: "linear-gradient(135deg, #B5472D, #8F3822)",
              }}
            >
              Most Requested
            </span>
          )}
        </Link>

        <div className="p-5 pb-3">
          <Link href={`/${slug}`} className="block">
            <h3 className="font-heading font-bold text-[#2B2F36] text-lg mb-2 group-hover:text-[#B5472D] transition-colors">
              {title}
            </h3>
          </Link>
          <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3 mt-2 border-t border-gray-100 flex items-center justify-between gap-2">
        <Link
          href={`/${slug}`}
          className="inline-flex items-center gap-1.5 text-[#8F3822] hover:text-[#B5472D] text-sm font-bold"
        >
          View Details
          <span aria-hidden="true">→</span>
        </Link>

        <Link
          href="/terms-and-conditions#warranty-terms"
          className="text-[11px] font-bold text-[#8F3822] bg-[#F4E8D8] hover:bg-[#B5472D] hover:text-white px-2.5 py-1 rounded-full transition-colors"
        >
          {warrantyLabel}
        </Link>
      </div>
    </div>
  );
}
