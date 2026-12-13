"use client";

import { useEffect } from "react";

// Global reference counter and previous styles cache to handle nested/multiple overlays cleanly
let activeLocks = 0;
let previousBodyOverflow = "";
let previousHtmlOverflow = "";
let previousBodyPaddingRight = "";

export function isScrollLocked(): boolean {
  return activeLocks > 0;
}

export function lockScroll(): void {
  if (typeof window === "undefined") return;

  if (activeLocks === 0) {
    // 1. Calculate scrollbar width to prevent desktop layout jump
    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    // 2. Cache previous inline styles
    previousBodyOverflow = document.body.style.overflow;
    previousHtmlOverflow = document.documentElement.style.overflow;
    previousBodyPaddingRight = document.body.style.paddingRight;

    // 3. Lock document scrolling
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    // 4. Stop Lenis smooth virtual scroll
    const lenis = (
      window as unknown as {
        __lenis?: { stop: () => void; start: () => void };
      }
    ).__lenis;
    if (lenis && typeof lenis.stop === "function") {
      lenis.stop();
    }
  }

  activeLocks++;
}

export function unlockScroll(): void {
  if (typeof window === "undefined") return;

  activeLocks = Math.max(0, activeLocks - 1);

  if (activeLocks === 0) {
    // 1. Restore document scrolling
    document.documentElement.style.overflow = previousHtmlOverflow;
    document.body.style.overflow = previousBodyOverflow;
    document.body.style.paddingRight = previousBodyPaddingRight;

    // 2. Resume Lenis smooth virtual scroll
    const lenis = (
      window as unknown as {
        __lenis?: { stop: () => void; start: () => void };
      }
    ).__lenis;
    if (lenis && typeof lenis.start === "function") {
      lenis.start();
    }
  }
}

/**
 * Shared hook to lock background page scrolling when an overlay (modal, drawer, sidebar, popup) is open.
 * Automatically restores background scrolling on close or unmount.
 *
 * @param isLocked Whether the overlay is currently open
 */
export function useScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    lockScroll();

    return () => {
      unlockScroll();
    };
  }, [isLocked]);
}
