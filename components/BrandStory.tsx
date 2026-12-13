"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Leaf, Sparkles, Compass, Sun, HeartHandshake } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";

export default function BrandStory() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={containerRef}
      id="story"
      className="py-20 lg:py-28 bg-[#FBF9F4] border-t border-[#DDD6C6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Top Title with Scroll Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center space-y-4 mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#214B35]/8 border border-[#214B35]/15 text-[#214B35] text-xs font-sans font-semibold tracking-wider uppercase">
            <Compass className="w-3.5 h-3.5 text-[#C49A5A]" />
            <span>Our Sourcing &amp; Stewardship</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#214B35] font-normal tracking-tight">
            Rooted in Soil, Honored in Tradition
          </h2>

          <p className="font-serif text-lg sm:text-xl text-[#C49A5A] italic">
            Nature for a Healthier You
          </p>

          <p className="text-sm sm:text-base text-[#56645B] font-sans leading-relaxed">
            We believe that true botanical potency cannot be rushed by industrial shortcuts. The deepest life-force of a plant resides in the soil it drank from and the patience of those who gathered it.
          </p>
        </motion.div>

        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Visual Storytelling with Parallax */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C49A5A]/30 bg-[#F2EDE0]">
              <motion.div style={{ y: imageParallaxY }} className="relative aspect-[4/3] w-full scale-105">
                <Image
                  src="/images/brand-story.jpg"
                  alt="Generational botanical custodians hand-gathering fresh medicinal leaves in morning sunlight"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>

              {/* Editorial Caption Bar */}
              <div className="relative z-10 p-5 bg-[#214B35] text-[#F7F4EB] flex items-center justify-between border-t border-[#C49A5A]/30">
                <div className="space-y-0.5">
                  <p className="font-serif text-sm font-medium">
                    Native Botanical Sanctuary
                  </p>
                  <p className="text-xs text-[#F7F4EB]/70 font-sans">
                    Bundelkhand &amp; Southern Foothills &bull; Traditional Hand Harvest
                  </p>
                </div>
                <Leaf className="w-5 h-5 text-[#C49A5A]" />
              </div>
            </div>

            {/* Editorial Quote Card */}
            <blockquote className="p-6 rounded-2xl bg-white border border-[#DDD6C6] shadow-xs relative">
              <div className="text-3xl font-serif text-[#C49A5A] absolute top-3 left-4 leading-none select-none">
                &ldquo;
              </div>
              <p className="font-serif text-base text-[#214B35] italic pl-6 leading-relaxed">
                In classical Ayurveda, herbs were never seen as dead chemical compounds to be industrially extracted, but as living intelligence nurtured by earth, dew, and sunrise. Our task is simply to safeguard what nature has already perfected.
              </p>
              <footer className="mt-3 text-right text-xs uppercase tracking-wider text-[#C49A5A] font-semibold font-sans">
                &mdash; The VedaRoot Manifesto
              </footer>
            </blockquote>
          </motion.div>

          {/* Right Column: Editorial Narrative & Principles with Staggered Reveal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C49A5A] font-semibold font-sans">
                Generational Heritage
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#214B35] leading-snug">
                Where Ancient Herbal Botany Meets Uncompromising Modern Honesty
              </h3>
              <p className="text-sm sm:text-base text-[#56645B] font-sans leading-relaxed">
                Modern commerce often strips botanicals of their essence through rapid flash-heat drying, harsh industrial pulverization, and the quiet addition of silicone binders to speed up bottling machines.
              </p>
              <p className="text-sm sm:text-base text-[#56645B] font-sans leading-relaxed">
                VedaRoot was founded on an opposing premise: slow, intentional herbal stewardship. We partner directly with multigenerational farming communities living adjacent to native forest reserves.
              </p>
            </div>

            {/* Three Foundational Pillars */}
            <div className="space-y-5 pt-2">
              <motion.div
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex gap-4 items-start p-4 rounded-2xl bg-white/70 border border-[#DDD6C6] transition-colors hover:border-[#C49A5A]/50"
              >
                <div className="w-10 h-10 rounded-xl bg-[#214B35] text-[#C49A5A] flex items-center justify-center shrink-0">
                  <Sun className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#214B35]">
                    The Rhythm of Sunrise
                  </h4>
                  <p className="text-xs text-[#56645B] mt-1 leading-relaxed">
                    Foliage like Tulsi and Moringa are hand-picked in early dawn while dew still clings to leaf surfaces and volatile aromatic terpenes remain trapped within the plant epidermis.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex gap-4 items-start p-4 rounded-2xl bg-white/70 border border-[#DDD6C6] transition-colors hover:border-[#C49A5A]/50"
              >
                <div className="w-10 h-10 rounded-xl bg-[#214B35] text-[#C49A5A] flex items-center justify-center shrink-0">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#214B35]">
                    Ambient Shade-Curing
                  </h4>
                  <p className="text-xs text-[#56645B] mt-1 leading-relaxed">
                    Direct intense sunlight degrades delicate chlorophyll. Our harvests rest in shaded, cross-ventilated raised platforms where gentle ambient breezes dry the leaves naturally over days.
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 6, transition: { duration: 0.2 } }}
                className="flex gap-4 items-start p-4 rounded-2xl bg-white/70 border border-[#DDD6C6] transition-colors hover:border-[#C49A5A]/50"
              >
                <div className="w-10 h-10 rounded-xl bg-[#214B35] text-[#C49A5A] flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#214B35]">
                    Fair Botanical Stewardship
                  </h4>
                  <p className="text-xs text-[#56645B] mt-1 leading-relaxed">
                    We maintain transparent agreements with indigenous harvest families, honoring their traditional wisdom, ecological stewardship, and sustainable harvesting quotas that preserve native flora.
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Bottom link to quality */}
            <div className="pt-2">
              <a
                href="#quality"
                className="inline-flex items-center gap-2 text-xs font-sans font-bold tracking-widest uppercase text-[#214B35] hover:text-[#C49A5A] transition-colors group"
              >
                <span>Explore Our Five Quality Protocols</span>
                <Sparkles className="w-4 h-4 text-[#C49A5A] group-hover:rotate-12 transition-transform" />
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
