import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/data/site";

interface LogoProps {
  /** Use "on-dark" when placed inside Dark Charcoal sections such as the Footer */
  tone?: "on-light" | "on-dark";
  size?: "sm" | "md";
  href?: string;
  priority?: boolean;
}

export default function Logo({ tone = "on-light", size = "md", href = "/", priority = false }: LogoProps) {
  const sizeClass =
    size === "sm"
      ? "h-10 w-auto max-w-[150px]"
      : "h-11 sm:h-12 lg:h-14 w-auto max-w-[155px] sm:max-w-[185px] lg:max-w-[205px]";

  const mark = (
    <span
      className={
        tone === "on-dark"
          ? "inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm transition-transform group-hover:scale-[1.02]"
          : "inline-flex items-center transition-transform group-hover:scale-[1.02]"
      }
    >
      <Image
        src="/images/logo/msn-logo.webp"
        alt={`${SITE.name} — ${SITE.city}`}
        width={780}
        height={251}
        priority={priority}
        className={`${sizeClass} object-contain`}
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
