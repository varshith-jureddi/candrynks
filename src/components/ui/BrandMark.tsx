import React from "react";

interface BrandMarkProps {
  className?: string;
  color?: string;
}

export function BrandMark({ className = "h-8 w-auto", color = "currentColor" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 264 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="CANDRYNKS"
    >
      <text
        x="0"
        y="46"
        fill={color}
        fontFamily="var(--font-sans), 'Plus Jakarta Sans', sans-serif"
        fontSize="49"
        fontWeight="900"
        letterSpacing="-0.065em"
        textLength="258"
        lengthAdjust="spacingAndGlyphs"
      >
        CANDRYNKS
      </text>
    </svg>
  );
}

export function SparkleStar({
  className = "w-8 h-8",
  color = "#0e0e0e",
  filled = false,
  strokeWidth = 1.6,
}: {
  className?: string;
  color?: string;
  filled?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill={filled ? color : "none"}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 2C20.8 11.5 28.5 19.2 38 20C28.5 20.8 20.8 28.5 20 38C19.2 28.5 11.5 20.8 2 20C11.5 19.2 19.2 11.5 20 2Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CandyStamp({
  text = "REAL FRUIT • CANDY SODA • ",
  color = "#f15b40",
  className = "w-28 h-28",
}: {
  text?: string;
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <path
          id="candyStampPath"
          d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
        />
      </defs>
      <circle cx="70" cy="70" r="65" fill="#fef7e6" stroke={color} strokeWidth="2.5" />
      <circle cx="70" cy="70" r="36" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
      <path
        d="M52 72C58 58 82 58 88 72C82 86 58 86 52 72Z"
        fill={color}
      />
      <circle cx="70" cy="72" r="5" fill="#fef7e6" />
      <text
        fill={color}
        fontSize="11.2"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="var(--font-sans), sans-serif"
      >
        <textPath href="#candyStampPath" startOffset="0%">
          {text + text}
        </textPath>
      </text>
    </svg>
  );
}
