"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Send, CheckCircle2, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#153424] text-[#F7F4EB] border-t border-[#C49A5A]/30 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F7F4EB]/15">

          {/* Brand Info & Mission (Col 1-4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center group">
              <div className="px-3.5 py-2 rounded-2xl bg-[#F7F4EB] border border-[#C49A5A]/50 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <Image
                  src="/assets/brand/vedaroot-logo.png"
                  alt="VedaRoot — Nature for a Healthier You"
                  width={200}
                  height={67}
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#F7F4EB]/80 font-sans leading-relaxed">
              Dedicated to single-origin, traditionally shade-dried Ayurvedic botanical powders. Honoring generational earth wisdom without heat processing, artificial carriers, or synthetic compromise.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#C49A5A]">
              <Sparkles className="w-4 h-4" />
              <span className="font-medium">100% Whole Botanical Matter</span>
            </div>
          </div>

          {/* Quick Links: Botanicals (Col 5-6) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#C49A5A]">
              The Botanicals
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F7F4EB]/80 font-sans">
              <li>
                <a href="#botanicals" className="hover:text-[#C49A5A] transition-colors">
                  Moringa Leaf Powder
                </a>
              </li>
              <li>
                <a href="#botanicals" className="hover:text-[#C49A5A] transition-colors">
                  Tulsi Leaf Powder
                </a>
              </li>
              <li>
                <a href="#botanicals" className="hover:text-[#C49A5A] transition-colors">
                  Amla Fruit Powder
                </a>
              </li>
              <li>
                <a href="#botanicals" className="hover:text-[#C49A5A] transition-colors">
                  Neem Leaf Powder
                </a>
              </li>
              <li>
                <a href="#botanicals" className="hover:text-[#C49A5A] transition-colors">
                  Seasonal Harvest Lots
                </a>
              </li>
            </ul>
          </div>

          {/* Sourcing & Standards (Col 7-8) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#C49A5A]">
              Sourcing &amp; Craft
            </h4>
            <ul className="space-y-2.5 text-xs text-[#F7F4EB]/80 font-sans">
              <li>
                <a href="#story" className="hover:text-[#C49A5A] transition-colors">
                  Native Biome Sanctuaries
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-[#C49A5A] transition-colors">
                  Ambient Shade-Drying
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-[#C49A5A] transition-colors">
                  Cold Stone Micro-Milling
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-[#C49A5A] transition-colors">
                  Dark Amber Glass Shield
                </a>
              </li>
              <li>
                <a href="#quality" className="hover:text-[#C49A5A] transition-colors">
                  Zero Additive Protocol
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Botanical Journal (Col 9-12) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#C49A5A]">
              The Botanical Journal
            </h4>
            <p className="text-xs text-[#F7F4EB]/80 leading-relaxed font-sans">
              Receive seasonal harvest announcements, traditional Ayurvedic botanical monographs, and mindful herbal ritual guides.
            </p>

            {isSubmitted ? (
              <div className="p-3.5 rounded-2xl bg-[#214B35] border border-[#C49A5A]/50 flex items-center gap-2.5 text-xs text-[#F7F4EB]">
                <CheckCircle2 className="w-4 h-4 text-[#C49A5A] shrink-0" />
                <span>Thank you. You are enrolled in seasonal harvest notices.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 rounded-full bg-white/10 border border-[#DDD6C6]/30 text-xs text-[#F7F4EB] placeholder-[#F7F4EB]/50 focus:outline-none focus:border-[#C49A5A] transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 sm:px-5 py-2.5 rounded-full bg-[#C49A5A] text-[#153424] text-xs font-sans font-bold tracking-wider uppercase hover:bg-[#D9B377] transition-all flex items-center gap-1.5 shrink-0"
                  aria-label="Subscribe to Botanical Journal"
                >
                  <span>Join</span>
                  <Send className="w-3 h-3" />
                </button>
              </form>
            )}

            <div className="pt-2 flex items-center gap-2 text-[11px] text-[#F7F4EB]/60">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C49A5A]" />
              <span>We honor privacy. No spam, only botanical correspondence.</span>
            </div>
          </div>

        </div>

        {/* Responsible Botanical Disclaimer */}
        <div className="py-8 border-b border-[#F7F4EB]/10 text-[11px] text-[#F7F4EB]/65 leading-relaxed font-sans space-y-2">
          <p>
            <strong className="text-[#C49A5A] font-semibold">Botanical Disclaimer:</strong> VedaRoot herbal powders (Moringa, Tulsi, Amla, and Neem) are offered as pure dietary botanical preparations. Traditional references to classical Ayurvedic texts (such as Charaka Samhita and Bhavaprakasha) are shared for educational and historical appreciation. Statements have not been evaluated by food and drug regulatory administrations. These products are not intended to diagnose, treat, cure, or prevent any illness or medical condition. Always consult a qualified healthcare professional or Ayurvedic practitioner before incorporating new herbs into your daily regimen.
          </p>
        </div>

        {/* Copyright & Sub-links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F4EB]/60 font-sans">
          <p>
            &copy; 2026 VedaRoot Botanicals. All rights reserved. &bull;{" "}
            <span className="text-[#C49A5A]">Nature for a Healthier You</span>
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <span className="hover:text-[#F7F4EB] transition-colors cursor-pointer">
              Sourcing Transparency
            </span>
            <span className="hover:text-[#F7F4EB] transition-colors cursor-pointer">
              Botanical Privacy Policy
            </span>
            <span className="hover:text-[#F7F4EB] transition-colors cursor-pointer">
              Terms of Traditional Stewardship
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
