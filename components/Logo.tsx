import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data/site";

interface LogoProps {
  /** Use "on-dark" when placed inside Dark Charcoal sections such as the Footer */
  tone?: "on-light" | "on-dark";
  size?: "sm" | "md";
  href?: string;
}

export default function Logo({ tone = "on-light", size = "md", href = "/" }: LogoProps) {
  const width = size === "sm" ? 176 : 210;
  const height = size === "sm" ? 38 : 45;

  const mark = (
    <span
      className={
        tone === "on-dark"
          ? "inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm transition-transform group-hover:scale-[1.02]"
          : "inline-flex items-center transition-transform group-hover:scale-[1.02]"
      }
    >
      <Image
        src="/images/logo/mns-logo-PLACEHOLDER.svg"
        alt={`${SITE.name} — ${SITE.city}`}
        width={width}
        height={height}
        unoptimized
        className="h-auto w-auto max-w-[185px] sm:max-w-[210px]"
      />
    </span>
  );

  if (!href) {
    return mark;
  }

  return (
    <Link href={href} className="inline-flex items-center group focus:outline-hidden shrink-0" aria-label={`${SITE.name} home`}>
      {mark}
    </Link>
  );
}
