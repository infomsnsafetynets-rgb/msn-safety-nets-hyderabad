"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SERVICES } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { OFFER, isOfferActive, getOfferEndDateDisplay } from "@/lib/data/offers";
import Logo from "@/components/Logo";

const PRIMARY_NAV = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
];

const SECONDARY_NAV = [
  { href: "/areas", label: "Areas" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Guides" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const [dropdownPath, setDropdownPath] = useState<string | null>(null);
  const [elevated, setElevated] = useState(false);
  const currentPath = usePathname();
  const drawerOpen = drawerPath === currentPath;
  const dropdownOpen = dropdownPath === currentPath;
  const showOfferBanner = isOfferActive();
  const expiryLabel = getOfferEndDateDisplay();

  useEffect(() => {
    const handleScroll = () => setElevated(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setDrawerPath(null);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const checkRouteActive = (targetPath: string) =>
    currentPath === targetPath ||
    (targetPath === "/blog" && currentPath.startsWith("/blog/")) ||
    (targetPath === "/areas" && currentPath.startsWith("/safety-nets-"));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        elevated
          ? "bg-white/98 shadow-[0_4px_25px_rgba(43,47,54,0.08)] border-b border-gray-100"
          : "bg-white/95 backdrop-blur-md border-b border-gray-100"
      }`}
    >
      {showOfferBanner && (
        <div className="hidden md:block bg-[#2B2F36] text-white text-xs py-2 px-3 border-b border-black/20">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#B5472D] text-white font-bold tracking-wide">
              {OFFER.title}
            </span>
            <span className="text-gray-200 font-medium">
              {OFFER.subtitle}
              {expiryLabel ? ` (until ${expiryLabel})` : ""}
            </span>
            <span className="text-gray-500 hidden sm:inline">·</span>
            <Link
              href="/contact#quote-form"
              className="text-[#F4E8D8] hover:text-white font-bold underline underline-offset-2 transition-colors"
            >
              Book Site Survey
            </Link>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
            elevated ? "h-16 md:h-18" : "h-[72px] sm:h-20 md:h-22"
          }`}
        >
          {/* Brand Logo */}
          <Logo tone="on-light" size="md" priority />

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 text-[14.5px] font-semibold text-[#2B2F36]">
            {PRIMARY_NAV.map((entry) => {
              const active = checkRouteActive(entry.href);
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className={`relative py-1.5 transition-colors duration-200 hover:text-[#B5472D] ${
                    active ? "text-[#B5472D] font-bold" : ""
                  }`}
                >
                  {entry.label}
                </Link>
              );
            })}

            {/* Solutions Dropdown */}
            <div className="relative group py-2">
              <button
                type="button"
                className="flex items-center gap-1.5 py-1.5 text-[#2B2F36] hover:text-[#B5472D] transition-colors cursor-pointer font-semibold"
                aria-haspopup="true"
              >
                <span>Solutions</span>
                <svg
                  className="w-3.5 h-3.5 text-[#8F3822] transition-transform duration-200 group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="absolute left-0 top-full pt-2 w-72 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
                <div className="bg-white rounded-2xl shadow-[0_12px_30px_rgba(43,47,54,0.14)] border border-gray-100 p-2.5 flex flex-col gap-0.5">
                  <p className="px-3 py-1.5 text-[11px] font-bold text-[#8F3822] bg-[#F4E8D8]/60 rounded-lg uppercase tracking-wider mb-1">
                    Confirmed Fitments
                  </p>
                  {SERVICES.map((solution) => (
                    <Link
                      key={solution.slug}
                      href={`/${solution.slug}`}
                      className="px-3 py-2 rounded-xl hover:bg-[#FAFAFA] text-[#2B2F36] hover:text-[#B5472D] transition-colors text-[13.5px] font-medium flex items-center justify-between"
                    >
                      <span>{solution.title}</span>
                      <span aria-hidden="true" className="text-xs text-gray-400">›</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {SECONDARY_NAV.map((entry) => {
              const active = checkRouteActive(entry.href);
              return (
                <Link
                  key={entry.href}
                  href={entry.href}
                  className={`relative py-1.5 transition-colors duration-200 hover:text-[#B5472D] ${
                    active ? "text-[#B5472D] font-bold" : ""
                  }`}
                >
                  {entry.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="flex items-center gap-2 text-[#2B2F36] hover:text-[#B5472D] transition-colors py-1.5 group"
              aria-label={`Call ${SITE.phoneDisplay}`}
            >
              <span className="w-9 h-9 rounded-full bg-[#F4E8D8] border border-[#B5472D]/20 flex items-center justify-center text-[#8F3822] group-hover:bg-[#B5472D] group-hover:text-white transition-all shadow-xs">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                  />
                </svg>
              </span>
              <span className="flex flex-col text-left">
                <span className="text-[11px] font-bold text-[#8F3822] uppercase tracking-wider">Direct Desk</span>
                <span className="text-sm font-bold text-[#2B2F36] tracking-tight">{SITE.phoneDisplay}</span>
              </span>
            </a>

            <Link
              href="/contact#quote-form"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-white font-bold text-sm tracking-wide shadow-[0_4px_14px_rgba(181,71,45,0.28)] hover:shadow-[0_6px_20px_rgba(181,71,45,0.38)] transition-all duration-200 hover:scale-[1.02] cursor-pointer"
              style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
            >
              Book Survey
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl text-white font-bold text-xs sm:text-sm shadow-xs transition-transform active:scale-95 shrink-0"
              style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
              aria-label={`Call ${SITE.phoneDisplay}`}
            >
              <span>Call</span>
            </a>

            <button
              type="button"
              onClick={() => setDrawerPath(drawerOpen ? null : currentPath)}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl bg-[#FAFAFA] hover:bg-[#F4E8D8] text-[#2B2F36] transition-colors cursor-pointer shrink-0 border border-gray-200"
              aria-label="Toggle site drawer"
              aria-expanded={drawerOpen}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={drawerOpen ? "M6 18L18 6M6 6l12 12" : "M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            drawerOpen
              ? "max-h-[85vh] overflow-y-auto opacity-100 border-t border-gray-100 shadow-xl"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <nav aria-label="Mobile menu" className="py-4 px-1 space-y-2 bg-white">
            <div className="px-2 pb-1">
              <Logo tone="on-light" size="sm" />
            </div>
            <div className="flex items-center justify-between px-3 py-2 bg-[#F4E8D8] rounded-xl text-[12px] font-semibold text-[#2B2F36]">
              <span>{showOfferBanner ? `${OFFER.title} ${OFFER.subtitle}` : SITE.serviceRegion}</span>
              <span className="text-[#8F3822] font-bold shrink-0 ml-2">Free Survey</span>
            </div>

            {PRIMARY_NAV.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-bold transition-all ${
                  checkRouteActive(entry.href)
                    ? "text-[#8F3822] bg-[#F4E8D8] border border-[#B5472D]/20"
                    : "text-[#2B2F36] hover:text-[#B5472D] hover:bg-[#FAFAFA]"
                }`}
              >
                <span>{entry.label}</span>
                <span aria-hidden="true" className="text-gray-400">›</span>
              </Link>
            ))}

            <div className="rounded-xl border border-gray-100 overflow-hidden bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() => setDropdownPath(dropdownOpen ? null : currentPath)}
                className="w-full min-h-[46px] flex items-center justify-between px-4 py-2.5 text-[15px] font-bold text-[#2B2F36] hover:text-[#B5472D] transition-colors cursor-pointer"
              >
                <span>Safety Solutions ({SERVICES.length})</span>
                <span aria-hidden="true" className="text-[#B5472D] font-bold">{dropdownOpen ? "−" : "+"}</span>
              </button>

              {dropdownOpen && (
                <div className="p-2 flex flex-col gap-1 bg-white border-t border-gray-100">
                  {SERVICES.map((solution) => (
                    <Link
                      key={solution.slug}
                      href={`/${solution.slug}`}
                      className={`min-h-[40px] flex items-center justify-between px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                        currentPath === `/${solution.slug}`
                          ? "bg-[#F4E8D8] text-[#8F3822]"
                          : "text-[#2B2F36] hover:text-[#B5472D] hover:bg-[#FAFAFA]"
                      }`}
                    >
                      <span>{solution.title}</span>
                      <span aria-hidden="true" className="text-gray-400">›</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {SECONDARY_NAV.map((entry) => (
              <Link
                key={entry.href}
                href={entry.href}
                className={`min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-xl text-[15px] font-bold transition-all ${
                  checkRouteActive(entry.href)
                    ? "text-[#8F3822] bg-[#F4E8D8] border border-[#B5472D]/20"
                    : "text-[#2B2F36] hover:text-[#B5472D] hover:bg-[#FAFAFA]"
                }`}
              >
                <span>{entry.label}</span>
                <span aria-hidden="true" className="text-gray-400">›</span>
              </Link>
            ))}

            <div className="pt-3 space-y-2.5 border-t border-gray-100">
              <Link
                href="/contact#quote-form"
                className="w-full min-h-[46px] flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white font-bold text-base shadow-md"
                style={{ background: "linear-gradient(135deg, #B5472D, #8F3822)" }}
              >
                Book Site Inspection
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#25D366] text-[#141920] font-bold text-sm"
                >
                  WhatsApp
                </a>
                <a
                  href={SITE.phoneHref}
                  className="min-h-[44px] flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#2B2F36] text-white font-bold text-sm"
                >
                  Call Helpline
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
