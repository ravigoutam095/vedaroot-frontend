"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, Leaf } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[580px] lg:min-h-[680px] flex items-center bg-[#F7F4EB]">
      {/* Full-width Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/Home-background.jpg"
          alt="VedaRoot Herbal Apothecary Botanical Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[75%_center] sm:object-[68%_center] md:object-[60%_center] lg:object-right"
        />
        {/* Subtle ivory gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F7F4EB] via-[#F7F4EB]/90 sm:via-[#F7F4EB]/80 md:via-[#F7F4EB]/70 via-50% to-transparent pointer-events-none" />
        {/* Soft wash on extra small screens for high contrast */}
        <div className="absolute inset-0 bg-[#F7F4EB]/50 sm:bg-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl lg:max-w-3xl">

          {/* Editorial Headline & Actions with Staggered Entrance */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Top botanical badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex max-w-full items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-[11px] sm:text-xs font-sans font-semibold tracking-wider uppercase backdrop-blur-xs"
            >
              <Leaf className="w-3.5 h-3.5 text-[#C49A5A] shrink-0" />
              <span className="truncate">Ancient Wisdom • Single-Origin Botanicals</span>
            </motion.div>

            {/* Brand Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-2.5 sm:space-y-3"
            >
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#214B35] font-normal leading-[1.14] tracking-tight">
                Nature for a{" "}
                <span className="italic font-serif font-medium text-[#C49A5A]">
                  Healthier You
                </span>
              </h1>
              <p className="font-serif text-lg sm:text-2xl text-[#214B35]/85 italic">
                Single-origin herbal powders, harvested in harmony with the earth.
              </p>
            </motion.div>

            {/* Editorial Body Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-base sm:text-lg text-[#56645B] font-sans leading-relaxed max-w-2xl"
            >
              From the sun-dappled foliage of sacred Tulsi groves to the mineral-dense canopies of wild Moringa, VedaRoot stewards pure botanical vitality. Traditionally shade-dried, stone-ground, and offered in unadulterated purity.
            </motion.p>

            {/* Purity Traits Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-2 border-y border-[#DDD6C6]/80 max-w-xl"
            >
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C49A5A]">
                  Terroir
                </span>
                <p className="font-serif text-sm font-semibold text-[#214B35]">
                  100% Single-Origin
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C49A5A]">
                  Process
                </span>
                <p className="font-serif text-sm font-semibold text-[#214B35]">
                  Shade-Dried &lt;38°C
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C49A5A]">
                  Milling
                </span>
                <p className="font-serif text-sm font-semibold text-[#214B35]">
                  Cold Stone-Ground
                </p>
              </div>
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C49A5A]">
                  Composition
                </span>
                <p className="font-serif text-sm font-semibold text-[#214B35]">
                  0% Additives
                </p>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2"
            >
              <a
                href="#botanicals"
                className="inline-flex items-center justify-center gap-2.5 sm:gap-3 px-5 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs sm:text-sm font-sans font-semibold tracking-wider uppercase hover:bg-[#153424] hover:shadow-lg transition-all duration-300 group text-center"
              >
                <span>Explore The Four Botanicals</span>
                <ArrowRight className="w-4 h-4 text-[#C49A5A] group-hover:translate-x-1 transition-transform shrink-0" />
              </a>

              <a
                href="#story"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3.5 sm:py-4 rounded-full border border-[#214B35]/30 bg-[#F7F4EB]/60 backdrop-blur-xs text-[#214B35] text-xs sm:text-sm font-sans font-semibold tracking-wider uppercase hover:bg-[#214B35]/10 transition-all duration-300 text-center"
              >
                <span>Our Heritage Story</span>
              </a>
            </motion.div>

            {/* Provenance note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-2 text-xs text-[#56645B] pt-1"
            >
              <Sparkles className="w-4 h-4 text-[#C49A5A] shrink-0" />
              <span>
                Fresh seasonal batches hand-sorted &bull; Dark amber glass protected
              </span>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
