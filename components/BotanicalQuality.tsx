"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Compass,
  SunDim,
  Layers,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  Leaf,
  Droplets,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { QUALITY_PILLARS, FEATURED_PRODUCTS, BotanicalProduct } from "@/data/botanicals";

interface BotanicalQualityProps {
  onOpenModal: (product: BotanicalProduct) => void;
}

const pillarContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const pillarItemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function BotanicalQuality({
  onOpenModal,
}: BotanicalQualityProps) {
  const [selectedHerbIndex, setSelectedHerbIndex] = useState(0);
  const activeProduct = FEATURED_PRODUCTS[selectedHerbIndex];

  const getPillarIcon = (name: string) => {
    switch (name) {
      case "Compass":
        return <Compass className="w-6 h-6 text-[#C49A5A]" />;
      case "SunDim":
        return <SunDim className="w-6 h-6 text-[#C49A5A]" />;
      case "Layers":
        return <Layers className="w-6 h-6 text-[#C49A5A]" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-6 h-6 text-[#C49A5A]" />;
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#C49A5A]" />;
      case "FileCheck2":
        return <FileCheck2 className="w-6 h-6 text-[#C49A5A]" />;
      default:
        return <Leaf className="w-6 h-6 text-[#C49A5A]" />;
    }
  };

  return (
    <section
      id="quality"
      className="py-20 lg:py-28 bg-[#F7F4EB] border-t border-[#DDD6C6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header with Scroll-Triggered Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-xs font-sans font-semibold tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C49A5A]" />
            <span>Verifiable Botanical Quality</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#214B35] font-normal tracking-tight">
            Uncompromising Botanical Integrity
          </h2>

          <p className="font-serif text-lg sm:text-xl text-[#214B35]/80 italic">
            Preserving the biological intelligence of pure plant matter.
          </p>

          <p className="text-sm sm:text-base text-[#56645B] font-sans leading-relaxed">
            Every step in our supply chain is designed around one guiding principle: leave nature alone. We do not use chemical sterilizers, heat tunnels, or synthetic flow agents.
          </p>
        </motion.div>

        {/* Six Quality Pillars Grid with Staggered Scroll Reveal */}
        <motion.div
          variants={pillarContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20"
        >
          {QUALITY_PILLARS.map((pillar) => (
            <motion.div
              key={pillar.id}
              variants={pillarItemVariants}
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-[#DDD6C6] hover:border-[#C49A5A]/60 shadow-xs hover:shadow-lg transition-colors duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#214B35]/5 border border-[#214B35]/10 flex items-center justify-center group-hover:bg-[#214B35] group-hover:text-[#F7F4EB] transition-colors">
                  {getPillarIcon(pillar.iconName)}
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
                    {pillar.subtitle}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-[#214B35]">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#56645B] font-sans leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#DDD6C6]/60 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#214B35] font-sans">
                  Standard:
                </span>
                <span className="text-xs font-semibold text-[#C49A5A] bg-[#C49A5A]/10 px-3 py-1 rounded-full">
                  {pillar.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Botanical Ingredients Deep-Dive Explorer with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-gradient-to-br from-[#214B35] to-[#153424] text-[#F7F4EB] p-4 sm:p-8 lg:p-12 border border-[#C49A5A]/30 shadow-2xl"
        >
          <div className="max-w-2xl mb-8 space-y-2">
            <span className="text-xs font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
              Botanical Ingredient Inspector
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium">
              Explore the Plant Anatomy &amp; Harvest Parameters
            </h3>
            <p className="text-xs sm:text-sm text-[#F7F4EB]/80 font-sans">
              Select an herb below to examine its botanical taxonomy, regional terroir, and preparation ritual.
            </p>
          </div>

          {/* Herb Tabs */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-8 border-b border-[#F7F4EB]/15 pb-4">
            {FEATURED_PRODUCTS.map((product, idx) => {
              const isSelected = selectedHerbIndex === idx;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedHerbIndex(idx)}
                  className={`px-4 sm:px-6 py-2.5 rounded-full text-xs font-sans font-semibold tracking-wider transition-all cursor-pointer ${isSelected
                      ? "bg-[#C49A5A] text-[#153424] shadow-md scale-105 ring-2 ring-[#FFF3DC]/40"
                      : "bg-white/10 text-[#F7F4EB]/80 hover:bg-white/20 hover:text-[#F7F4EB]"
                    }`}
                  aria-selected={isSelected}
                  role="tab"
                >
                  {product.name}
                </button>
              );
            })}
          </div>

          {/* Active Herb Deep-Dive Panel with AnimatePresence */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProduct.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Visual Jar Preview */}
              <div className="lg:col-span-4">
                <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white/10 backdrop-blur-md border border-[#C49A5A]/40 shadow-inner group p-4 flex items-center justify-center">
                  <Image
                    src={activeProduct.image}
                    alt={activeProduct.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-contain p-3 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#0D2218]/80 backdrop-blur-md border border-[#C49A5A]/30 text-center">
                    <span className="text-[10px] uppercase tracking-widest text-[#C49A5A] font-semibold block">
                      Lot Number
                    </span>
                    <span className="font-serif text-xs font-medium text-[#F7F4EB]">
                      {activeProduct.batchNo} &bull; {activeProduct.netWeight}
                    </span>
                  </div>
                </div>
              </div>

              {/* Botanical Parameters Details */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#C49A5A] font-semibold uppercase tracking-wider">
                    <span>{activeProduct.sanskritName}</span>
                    <span>&bull;</span>
                    <span className="italic font-serif normal-case text-[#F7F4EB]/80">
                      {activeProduct.botanicalName}
                    </span>
                  </div>
                  <h4 className="font-serif text-3xl font-medium mt-1">
                    {activeProduct.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F7F4EB]/80 italic font-serif mt-1">
                    {activeProduct.tagline}
                  </p>
                </div>

                {/* Data Table Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#C49A5A] block font-semibold">
                      Native Terroir &amp; Biome
                    </span>
                    <p className="font-medium text-[#F7F4EB]">{activeProduct.origin}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#C49A5A] block font-semibold">
                      Optimal Harvest Period
                    </span>
                    <p className="font-medium text-[#F7F4EB]">{activeProduct.harvestSeason}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#C49A5A] block font-semibold">
                      Plant Anatomy Utilized
                    </span>
                    <p className="font-medium text-[#F7F4EB]">{activeProduct.plantPart}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-[10px] uppercase tracking-wider text-[#C49A5A] block font-semibold">
                      Drying &amp; Milling Protocol
                    </span>
                    <p className="font-medium text-[#F7F4EB]">{activeProduct.dryingMethod}</p>
                  </div>
                </div>

                {/* Preparation callout */}
                <div className="p-4 rounded-xl bg-black/20 border border-[#C49A5A]/30 flex items-start gap-3">
                  <Droplets className="w-5 h-5 text-[#C49A5A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-[#C49A5A] font-semibold block">
                      Recommended Botanical Ritual
                    </span>
                    <p className="text-xs text-[#F7F4EB]/90 mt-0.5 leading-relaxed font-sans">
                      {activeProduct.traditionalPreparation}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal(activeProduct)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-[#C49A5A] text-[#153424] text-xs font-sans font-bold tracking-wider sm:tracking-widest uppercase hover:bg-[#D9B377] transition-all shadow-md cursor-pointer text-center"
                  >
                    <span>Read Complete Monograph</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </motion.div>
          </AnimatePresence>

        </motion.div>

      </div>
    </section>
  );
}
