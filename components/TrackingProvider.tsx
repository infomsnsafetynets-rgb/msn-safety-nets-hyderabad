"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { captureAttributionFromUrl, trackPhoneClick, trackWhatsAppClick } from "@/lib/tracking";

const MEASUREMENT_GA4 = (process.env.NEXT_PUBLIC_GA4_ID || "").trim();
const CONVERSION_ADS = (process.env.NEXT_PUBLIC_ADS_ID || "").trim();

export default function TrackingProvider() {
  const activeRoute = usePathname();

  useEffect(() => {
    captureAttributionFromUrl();
  }, [activeRoute]);

  useEffect(() => {
    const handleAnchorClick = (ev: MouseEvent) => {
      const originNode = ev.target as HTMLElement | null;
      const linkEl = originNode?.closest("a");
      if (!linkEl) return;

      const targetHref = linkEl.getAttribute("href") || "";
      const serviceSlug = linkEl.getAttribute("data-track-service") || undefined;
      const areaLabel = linkEl.getAttribute("data-track-locality") || undefined;
      const sourceTag = linkEl.getAttribute("data-track-source") || undefined;

      if (targetHref.startsWith("tel:")) {
        trackPhoneClick({
          page: window.location.pathname,
          service: serviceSlug,
          locality: areaLabel,
          source: sourceTag,
        });
      } else if (targetHref.includes("wa.me/")) {
        trackWhatsAppClick({
          page: window.location.pathname,
          service: serviceSlug,
          locality: areaLabel,
          source: sourceTag,
        });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, []);

  const loaderTag = MEASUREMENT_GA4 || CONVERSION_ADS;
  if (!loaderTag) {
    return null;
  }

  const tagIds = [MEASUREMENT_GA4, CONVERSION_ADS].filter(Boolean);
  const bootstrapCode = `
    (function(ids){
      var d = (window.dataLayer = window.dataLayer || []);
      function pushArg(){ d.push(arguments); }
      window.gtag = pushArg;
      pushArg('js', new Date());
      for (var i = 0; i < ids.length; i++) { pushArg('config', ids[i]); }
    })(${JSON.stringify(tagIds)});
  `;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(loaderTag)}`}
        strategy="afterInteractive"
      />
      <Script id="msn-analytics-bootstrap" strategy="afterInteractive">
        {bootstrapCode}
      </Script>
    </>
  );
}
