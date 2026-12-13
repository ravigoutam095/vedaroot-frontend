"use client";

import React, { useState } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import BotanicalQuality from "@/components/BotanicalQuality";
import Footer from "@/components/Footer";
import BotanicalModal from "@/components/BotanicalModal";
import CartDrawer from "@/components/CartDrawer";
import { BotanicalProduct, FEATURED_PRODUCTS } from "@/data/botanicals";
import { Sparkles, Sun, Moon, Sunrise, Coffee } from "lucide-react";
import { motion } from "motion/react";

const ritualsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const ritualCardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Home() {
  const [selectedProduct, setSelectedProduct] =
    useState<BotanicalProduct | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EB] text-[#1C221E] selection:bg-[#214B35] selection:text-[#F7F4EB]">

      {/* 1. Responsive Announcement Bar */}
      <AnnouncementBar />

      {/* 1. Responsive Navigation Bar */}
      <Navbar onSelectProduct={(p) => setSelectedProduct(p)} />

      <main className="flex-1">
        {/* 2. Premium Hero with Headline, CTAs, Imagery, and 3D Leaf Scene */}
        <Hero />

        {/* 3. Four Featured Product Cards: Moringa, Tulsi, Amla, Neem */}
        <FeaturedProducts onOpenModal={(p) => setSelectedProduct(p)} />

        {/* 4. Editorial Brand-Story Section */}
        <BrandStory />

        {/* 5. Botanical Ingredients & Product-Quality Section */}
        <BotanicalQuality onOpenModal={(p) => setSelectedProduct(p)} />

        {/* Mindful Daily Botanical Rituals Section with Scroll-Triggered Reveal */}
        <section
          id="rituals"
          className="py-20 lg:py-24 bg-[#F2EDE0] border-t border-[#DDD6C6]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto text-center space-y-3 mb-14"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#214B35]/8 text-[#214B35] text-xs font-semibold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#C49A5A]" />
                <span>Traditional Daily Rhythm</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#214B35] font-normal">
                Mindful Herbal Sequences
              </h2>
              <p className="text-sm text-[#56645B] max-w-xl mx-auto font-sans leading-relaxed">
                How classical Ayurvedic traditions integrate these four botanicals throughout the daily circadian cycle.
              </p>
            </motion.div>

            <motion.div
              variants={ritualsContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >

              {/* Morning: Moringa */}
              <motion.div
                variants={ritualCardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-6 rounded-3xl bg-white border border-[#DDD6C6] space-y-4 shadow-xs hover:border-[#C49A5A]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
                    Dawn &bull; 06:00
                  </span>
                  <Sunrise className="w-4 h-4 text-[#214B35]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#214B35]">
                    Moringa Vitality
                  </h3>
                  <p className="text-xs text-[#56645B] italic font-serif mt-0.5">
                    Awakening the Agni (Digestive Fire)
                  </p>
                </div>
                <p className="text-xs text-[#56645B] leading-relaxed">
                  Whisk 1/2 tsp into warm lemon water or green botanical smoothies upon rising to greet the day with grounded vitality.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(FEATURED_PRODUCTS[0])}
                  className="text-xs font-semibold text-[#214B35] hover:text-[#C49A5A] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>View Moringa Protocol</span>
                  <span>&rarr;</span>
                </button>
              </motion.div>

              {/* Mid-Morning: Tulsi */}
              <motion.div
                variants={ritualCardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-6 rounded-3xl bg-white border border-[#DDD6C6] space-y-4 shadow-xs hover:border-[#C49A5A]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
                    Mid-Morning &bull; 10:00
                  </span>
                  <Sun className="w-4 h-4 text-[#214B35]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#214B35]">
                    Tulsi Centering
                  </h3>
                  <p className="text-xs text-[#56645B] italic font-serif mt-0.5">
                    Prana Clarity &amp; Breath Balance
                  </p>
                </div>
                <p className="text-xs text-[#56645B] leading-relaxed">
                  Infuse in warm spring water for a meditative morning pause. Warm clove aromatics foster calm focus amidst workday duties.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(FEATURED_PRODUCTS[1])}
                  className="text-xs font-semibold text-[#214B35] hover:text-[#C49A5A] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>View Tulsi Protocol</span>
                  <span>&rarr;</span>
                </button>
              </motion.div>

              {/* Midday / Post-Meal: Amla */}
              <motion.div
                variants={ritualCardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-6 rounded-3xl bg-white border border-[#DDD6C6] space-y-4 shadow-xs hover:border-[#C49A5A]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
                    Afternoon &bull; 14:00
                  </span>
                  <Coffee className="w-4 h-4 text-[#214B35]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#214B35]">
                    Amla Rasayana
                  </h3>
                  <p className="text-xs text-[#56645B] italic font-serif mt-0.5">
                    Five-Taste Harmonizer
                  </p>
                </div>
                <p className="text-xs text-[#56645B] leading-relaxed">
                  Stir 1/2 tsp into raw wildflower honey or room-temperature spring water to enjoy its brisk tartness and deep nourishing finish.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(FEATURED_PRODUCTS[2])}
                  className="text-xs font-semibold text-[#214B35] hover:text-[#C49A5A] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>View Amla Protocol</span>
                  <span>&rarr;</span>
                </button>
              </motion.div>

              {/* Evening: Neem */}
              <motion.div
                variants={ritualCardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="p-6 rounded-3xl bg-white border border-[#DDD6C6] space-y-4 shadow-xs hover:border-[#C49A5A]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#C49A5A] font-semibold">
                    Twilight &bull; 19:00
                  </span>
                  <Moon className="w-4 h-4 text-[#214B35]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#214B35]">
                    Neem Purifying
                  </h3>
                  <p className="text-xs text-[#56645B] italic font-serif mt-0.5">
                    Cooling Pitta Release
                  </p>
                </div>
                <p className="text-xs text-[#56645B] leading-relaxed">
                  Traditionally taken in modest 1/4 tsp micro-servings or mixed with organic floral hydrolats for evening topical facial rituals.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(FEATURED_PRODUCTS[3])}
                  className="text-xs font-semibold text-[#214B35] hover:text-[#C49A5A] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>View Neem Protocol</span>
                  <span>&rarr;</span>
                </button>
              </motion.div>

            </motion.div>

          </div>
        </section>
      </main>

      {/* 6. Polished Footer */}
      <Footer />

      {/* Interactive Botanical Modal */}
      <BotanicalModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      {/* Botanical Reserve Slide-out Drawer */}
      <CartDrawer />

    </div>
  );
}
