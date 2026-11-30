import React from "react";

interface BrandLogoProps {
  className?: string;
}

/**
 * Logo resmi imejz furniture (monogram "if" + logotype "imejz furniture")
 * Warna konsisten: Deep Teal (#135361) & Warm Wood Gold (#B69567).
 */
export function BrandLogo({ className = "h-11 w-auto" }: BrandLogoProps) {
  const primaryColor = "#135361";
  const secondaryColor = "#B69567";

  return (
    <svg
      viewBox="0 0 228 66"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="imejz furniture"
      className={className}
    >
      {/* Monogram huruf "i" */}
      <circle cx="15.5" cy="12.5" r="5.5" fill={primaryColor} />
      <rect
        x="10.5"
        y="21.5"
        width="10"
        height="36"
        rx="1.5"
        fill={primaryColor}
      />

      {/* Monogram huruf "f" */}
      <path
        d="M32 57.5V35.5H27.2C22.6 35.5 18.8 37.8 17 41.2C17.2 33.8 21.5 29 28.5 29H32V26.2C32 18.8 36.6 14.5 44.2 14.5C46.3 14.5 48.2 14.9 49.5 15.4L47.8 23.4C46.8 23 45.7 22.8 44.6 22.8C42.1 22.8 40.8 24.1 40.8 26.8V29H48.2V35.5H40.8V57.5H32Z"
        fill={secondaryColor}
      />

      {/* Logotype "imejz" */}
      <text
        x="62"
        y="37"
        fill={primaryColor}
        fontFamily="var(--font-plus-jakarta), ui-sans-serif, system-ui, sans-serif"
        fontSize="34"
        fontWeight="800"
        letterSpacing="-0.8"
      >
        imejz
      </text>

      {/* Sub-label "furniture" */}
      <text
        x="63"
        y="56"
        fill={secondaryColor}
        fontFamily="var(--font-plus-jakarta), ui-sans-serif, system-ui, sans-serif"
        fontSize="19"
        fontWeight="500"
        letterSpacing="0.8"
      >
        furniture
      </text>
    </svg>
  );
}
