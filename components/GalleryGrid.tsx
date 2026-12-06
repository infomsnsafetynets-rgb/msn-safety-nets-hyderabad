"use client";
import Image from "next/image";
import { useState } from "react";

export interface GalleryPhotoItem {
  id: number;
  title: string;
  cat: string;
  path: string;
  alt: string;
}

export default function GalleryGrid({ items }: { items: GalleryPhotoItem[] }) {
  const [activeTab, setActiveTab] = useState<string>("All");

  const tabs = ["All", ...Array.from(new Set(items.map((item) => item.cat)))];
  const visibleItems =
    activeTab === "All" ? items : items.filter((item) => item.cat === activeTab);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {tabs.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                active
                  ? "bg-[#B5472D] text-white border-[#B5472D] shadow-sm"
                  : "bg-white text-[#2B2F36] border-gray-200 hover:border-[#B5472D]/40 hover:bg-[#F4E8D8]/40"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#B5472D]/35"
          >
            <div className="relative aspect-[4/3] w-full bg-gray-100">
              <Image
                src={item.path}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                loading="lazy"
              />
            </div>
            <div className="border-t border-gray-100 px-5 py-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#8F3822] bg-[#F4E8D8] px-2.5 py-0.5 rounded-full mb-1.5">
                {item.cat}
              </span>
              <p className="text-sm font-extrabold text-[#2B2F36]">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
