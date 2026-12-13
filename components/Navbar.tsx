"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Leaf,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useBotanicalCart } from "@/context/BotanicalCartContext";
import SearchModal from "./SearchModal";
import { BotanicalProduct } from "@/data/botanicals";
import { PRODUCT_CATEGORIES } from "@/data/categories";
import { useScrollLock } from "@/hooks/useScrollLock";

interface NavbarProps {
  onSelectProduct?: (product: BotanicalProduct) => void;
}

export default function Navbar({ onSelectProduct }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItemsCount, setIsCartOpen } = useBotanicalCart();

  // Lock body scroll and pause Lenis smoothly when mobile menu is open
  useScrollLock(mobileMenuOpen);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown or mobile menu on Escape key, or click outside dropdown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (productsDropdownOpen) {
          setProductsDropdownOpen(false);
        }
        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          setMobileProductsOpen(false);
        }
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProductsDropdownOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [productsDropdownOpen, mobileMenuOpen]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setProductsDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 200);
  };

  const navLinks = [
    { label: "Our Story", href: "/#story" },
    { label: "Quality & Sourcing", href: "/#quality" },
    { label: "Daily Rituals", href: "/#rituals" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${isScrolled
            ? "bg-[#F7F4EB]/95 backdrop-blur-md shadow-xs border-b border-[#C49A5A]/30 py-3.5"
            : "bg-[#F7F4EB] border-b border-[#DDD6C6]/60 py-5"
          }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center group focus:outline-none focus:ring-2 focus:ring-[#C49A5A] rounded-lg p-0.5 sm:p-1"
          >
            <Image
              src="/assets/brand/vedaroot-logo.png"
              alt="VedaRoot — Nature for a Healthier You"
              width={217}
              height={72}
              priority
              className="h-8.5 sm:h-11 md:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Main Navigation"
            className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-[#214B35]"
          >
            {/* Products Dropdown Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setProductsDropdownOpen((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setProductsDropdownOpen((prev) => !prev);
                  }
                }}
                className={`relative py-1 flex items-center gap-1.5 tracking-wide transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#C49A5A] rounded px-1 ${productsDropdownOpen
                    ? "text-[#C49A5A]"
                    : "text-[#214B35] hover:text-[#C49A5A]"
                  }`}
                aria-expanded={productsDropdownOpen}
                aria-haspopup="true"
                aria-controls="desktop-products-menu"
                id="products-menu-button"
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${productsDropdownOpen ? "rotate-180 text-[#C49A5A]" : ""
                    }`}
                />
              </button>

              {/* Desktop Dropdown Panel with Motion Animation */}
              <AnimatePresence>
                {productsDropdownOpen && (
                  <motion.div
                    id="desktop-products-menu"
                    role="menu"
                    aria-labelledby="products-menu-button"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    data-lenis-prevent
                    className="absolute top-full left-0 mt-2 w-72 sm:w-80 rounded-2xl bg-[#F7F4EB] border border-[#C49A5A]/35 shadow-2xl p-2 z-50 text-[#1C221E] backdrop-blur-md overscroll-contain"
                  >
                    <div className="px-3 py-2 border-b border-[#DDD6C6]/60 mb-1 flex items-center justify-between">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-widest text-[#C49A5A]">
                        Botanical Catalog
                      </span>
                      <Leaf className="w-3.5 h-3.5 text-[#C49A5A]" />
                    </div>

                    <div className="space-y-0.5">
                      {PRODUCT_CATEGORIES.map((cat, idx) => (
                        <Link
                          key={cat.id}
                          href={cat.href}
                          role="menuitem"
                          onClick={() => setProductsDropdownOpen(false)}
                          className={`group flex items-center justify-between px-3 py-2 rounded-xl transition-all ${idx === 0
                              ? "bg-white/80 hover:bg-[#214B35] text-[#214B35] hover:text-[#F7F4EB] font-bold border border-[#DDD6C6]/60 mb-1.5 shadow-2xs"
                              : "hover:bg-[#214B35]/8 text-[#214B35]"
                            }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${idx === 0
                                  ? "bg-[#C49A5A]"
                                  : "bg-[#214B35]/30 group-hover:bg-[#C49A5A]"
                                } transition-colors`}
                            />
                            <span className="text-xs font-sans font-semibold tracking-wide">
                              {cat.navLabel}
                            </span>
                          </div>

                          <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#C49A5A]" />
                        </Link>
                      ))}
                    </div>

                    <div className="mt-2 pt-2 border-t border-[#DDD6C6]/60 px-3 py-1 flex items-center gap-1.5 text-[10px] text-[#56645B]">
                      <Sparkles className="w-3 h-3 text-[#C49A5A] shrink-0" />
                      <span>Single-origin &bull; Stone-ground &bull; Amber glass</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other Nav Links */}
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 tracking-wide hover:text-[#C49A5A] transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C49A5A] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search Trigger */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#214B35] hover:text-[#C49A5A] hover:bg-[#214B35]/5 rounded-full transition-colors cursor-pointer"
              aria-label="Search botanicals"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            {/* Botanical Box / Cart Trigger */}
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-[#214B35] hover:text-[#C49A5A] hover:bg-[#214B35]/5 rounded-full transition-colors flex items-center gap-1.5 cursor-pointer"
              aria-label={`View Botanical Box with ${totalItemsCount} items`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#214B35] text-[#F7F4EB] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-[#C49A5A] animate-scale">
                  {totalItemsCount}
                </span>
              )}
            </motion.button>

            {/* CTA Button Desktop */}
            <Link
              href="/products"
              className="hidden lg:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-semibold tracking-wider uppercase hover:bg-[#153424] hover:shadow-sm transition-all"
            >
              <span>Explore Catalog</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C49A5A]" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden text-[#214B35] hover:text-[#C49A5A] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Accordion */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              data-lenis-prevent
              className="md:hidden overflow-y-auto max-h-[calc(100vh-80px)] overscroll-contain touch-pan-y bg-[#F7F4EB] border-b border-[#C49A5A]/30 px-4 sm:px-6 py-5 sm:py-6"
            >
              <nav className="flex flex-col gap-3 text-base font-serif font-medium text-[#214B35]">
                {/* Mobile Products Accordion */}
                <div className="border-b border-[#DDD6C6]/50 pb-2">
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((prev) => !prev)}
                    className="w-full py-2 flex items-center justify-between text-left hover:text-[#C49A5A] transition-colors cursor-pointer"
                    aria-expanded={mobileProductsOpen}
                  >
                    <span className="font-serif text-lg font-bold">Products</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C49A5A] transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  <AnimatePresence>
                    {mobileProductsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pl-3 pr-1 py-2 space-y-1.5 font-sans"
                      >
                        {PRODUCT_CATEGORIES.map((cat, idx) => (
                          <Link
                            key={cat.id}
                            href={cat.href}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileProductsOpen(false);
                            }}
                            className={`flex items-center justify-between py-2 px-3 rounded-lg text-xs font-semibold tracking-wide transition-colors ${idx === 0
                                ? "bg-white text-[#214B35] font-bold border border-[#DDD6C6]"
                                : "text-[#56645B] hover:text-[#214B35] hover:bg-white/60"
                              }`}
                          >
                            <span>{cat.navLabel}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#C49A5A]" />
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Other Mobile Links */}
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 border-b border-[#DDD6C6]/50 flex items-center justify-between hover:text-[#C49A5A] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#C49A5A]" />
                  </a>
                ))}

                <div className="pt-2">
                  <Link
                    href="/products"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#214B35] text-[#F7F4EB] text-xs font-sans font-semibold tracking-wider uppercase hover:bg-[#153424] transition-colors"
                  >
                    View All Products
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Navigation Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setMobileMenuOpen(false);
              setMobileProductsOpen(false);
            }}
            onTouchMove={(e) => e.preventDefault()}
            className="fixed inset-0 top-[65px] sm:top-[75px] bg-[#0D2218]/50 backdrop-blur-xs z-30 md:hidden touch-none"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => {
          if (onSelectProduct) {
            onSelectProduct(p);
          }
        }}
      />
    </>
  );
}
