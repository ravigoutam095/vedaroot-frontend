"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, X, ChevronRight, ChevronLeft } from "lucide-react";

const ANNOUNCEMENTS = [
  "Pure Single-Origin Botanicals • Traditionally Shade-Dried in Native Biomes",
  "The Four Revered Herbal Powders: Moringa, Tulsi, Amla & Neem",
  "Zero Additives, Fillers, or Preservatives • Direct Earth Wisdom",
];

export default function AnnouncementBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Botanical announcement"
      className="relative z-50 bg-[#153424] text-[#F7F4EB] text-xs py-2 px-4 border-b border-[#C49A5A]/30 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        {/* Navigation arrows for manual control on desktop */}
        <button
          onClick={() =>
            setCurrentIndex(
              (prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length
            )
          }
          className="hidden sm:inline-flex p-0.5 text-[#C49A5A] hover:text-[#F7F4EB] transition-colors"
          aria-label="Previous announcement"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {/* Center message */}
        <div className="flex-1 flex items-center justify-center gap-2 overflow-hidden text-center">
          <Sparkles className="w-3.5 h-3.5 text-[#C49A5A] shrink-0 animate-pulse" />
          <p
            key={currentIndex}
            className="font-medium tracking-wide transition-opacity duration-500 truncate"
          >
            {ANNOUNCEMENTS[currentIndex]}
          </p>
        </div>

        {/* Navigation arrow + close button */}
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)
            }
            className="hidden sm:inline-flex p-0.5 text-[#C49A5A] hover:text-[#F7F4EB] transition-colors"
            aria-label="Next announcement"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="p-1 text-[#F7F4EB]/60 hover:text-[#F7F4EB] transition-colors rounded-sm focus:outline-none focus:ring-1 focus:ring-[#C49A5A]"
            aria-label="Close announcement bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
}
