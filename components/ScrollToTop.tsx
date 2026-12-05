"use client";
import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowButton(window.scrollY > 280);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={jumpUp}
      aria-label="Return to top"
      className={`group fixed bottom-16 left-4 md:bottom-6 md:left-6 z-40 w-11 h-11 md:w-12 md:h-12 rounded-full text-white flex items-center justify-center transition-all duration-300 shadow-[0_4px_18px_rgba(181,71,45,0.35)] hover:scale-110 active:scale-95 cursor-pointer border border-white/30 ${
        showButton ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-6 pointer-events-none"
      }`}
      style={{
        background: "linear-gradient(135deg, #B5472D, #8F3822)",
      }}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
      </svg>
    </button>
  );
}
