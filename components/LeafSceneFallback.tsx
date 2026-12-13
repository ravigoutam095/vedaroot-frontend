"use client";

import React from "react";

interface LeafSceneFallbackProps {
  className?: string;
  staticOnly?: boolean;
}

export default function LeafSceneFallback({
  className = "",
  staticOnly = false,
}: LeafSceneFallbackProps) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#214B35]/10 via-[#F7F4EB] to-[#C49A5A]/15 p-6 border border-[#C49A5A]/30 backdrop-blur-sm ${className}`}
      aria-label="Botanical leaf illustration fallback"
    >
      <svg
        viewBox="0 0 300 300"
        className={`w-full max-w-[280px] h-auto drop-shadow-md transition-transform duration-700 ${
          staticOnly ? "" : "hover:scale-105"
        }`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative botanical halo */}
        <circle
          cx="150"
          cy="150"
          r="125"
          stroke="#C49A5A"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          opacity="0.4"
        />
        <circle
          cx="150"
          cy="150"
          r="105"
          stroke="#214B35"
          strokeWidth="1"
          opacity="0.25"
        />

        {/* Central Botanical Leaf */}
        <g
          transform="translate(150, 150) rotate(-15) translate(-150, -150)"
          className={staticOnly ? "" : "animate-[spin_40s_linear_infinite]"}
          style={{ transformOrigin: "150px 150px" }}
        >
          {/* Main Leaf Shadow */}
          <path
            d="M150 50 C210 110 200 200 150 250 C100 200 90 110 150 50 Z"
            fill="#214B35"
            opacity="0.15"
            transform="translate(4, 6)"
          />

          {/* Leaf Body - Left Half */}
          <path
            d="M150 50 C110 100 95 180 150 250 C150 250 150 150 150 50 Z"
            fill="#214B35"
          />

          {/* Leaf Body - Right Half (Lighter for 3D depth) */}
          <path
            d="M150 50 C190 100 205 180 150 250 C150 250 150 150 150 50 Z"
            fill="#2C6346"
          />

          {/* Central Golden Stem & Veins */}
          <path
            d="M150 50 Q150 160 150 265"
            stroke="#C49A5A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Lateral veins */}
          <path
            d="M150 110 Q125 100 115 95"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M150 110 Q175 100 185 95"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M150 145 Q120 135 110 130"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M150 145 Q180 135 190 130"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M150 180 Q125 175 118 172"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path
            d="M150 180 Q175 175 182 172"
            stroke="#C49A5A"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>

        {/* Small floating holy basil leaf top right */}
        <g transform="translate(210, 75) rotate(25) scale(0.4)">
          <path
            d="M150 50 C200 110 190 190 150 240 C110 190 100 110 150 50 Z"
            fill="#387856"
            opacity="0.9"
          />
          <path
            d="M150 50 Q150 150 150 250"
            stroke="#F7F4EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* Small floating moringa sprig bottom left */}
        <g transform="translate(60, 200) rotate(-35) scale(0.35)">
          <path
            d="M150 50 C200 110 190 190 150 240 C110 190 100 110 150 50 Z"
            fill="#C49A5A"
            opacity="0.85"
          />
          <path
            d="M150 50 Q150 150 150 250"
            stroke="#F7F4EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      </svg>

      <div className="absolute bottom-2 left-0 right-0 text-center">
        <span className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#214B35]/70 font-medium">
          VedaRoot Botanical Emblem
        </span>
      </div>
    </div>
  );
}
