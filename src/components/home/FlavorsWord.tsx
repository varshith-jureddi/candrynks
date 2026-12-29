"use client";

import React from "react";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { ParallaxStar } from "@/components/ui/ParallaxStar";

const LETTER_COLORS = [
  "#0e0e0e",
  "#0e0e0e",
  "#0e0e0e",
  "#f6be3d",
  "#72b4f5",
  "#ec8bb5",
  "#2b3d73",
];

export function FlavorsWord() {
  return (
    <section
      id="flavors"
      className="c-wordParagraph negativ relative bg-[#fef7e6] pt-16 md:pt-24 pb-10 md:pb-16 overflow-hidden"
    >
      {/* Display Word FLAVORS with staggered rainbow-to-candy letter pop */}
      <div className="relative px-[1.5vw] flex items-center justify-center select-none">
        <RainbowHeading
          text="FLAVORS"
          as="h2"
          letterColors={LETTER_COLORS}
          className="grosTitreSpe w-full flex items-center justify-between leading-none"
          ariaLabel="Flavors"
        />

        {/* Elastic entrance + scroll-scrubbed wireframe stars (.parallaxEtoile) */}
        <ParallaxStar
          className="absolute left-[24%] top-[46%] w-7 h-7 md:w-11 md:h-11"
          color="#0e0e0e"
          strokeWidth={1.3}
          yDistance={-42}
          rotation={45}
          delay={0.05}
        />
        <ParallaxStar
          className="absolute left-[34%] top-[24%] w-6 h-6 md:w-10 md:h-10"
          color="#0e0e0e"
          strokeWidth={1.3}
          yDistance={-28}
          rotation={-35}
          delay={0.12}
        />
        <ParallaxStar
          className="absolute left-[36%] bottom-[8%] w-5 h-5 md:w-8 md:h-8"
          color="#0e0e0e"
          strokeWidth={1.3}
          yDistance={-52}
          rotation={55}
          delay={0.18}
        />
        <ParallaxStar
          className="absolute left-[57%] top-[30%] w-7 h-7 md:w-11 md:h-11"
          color="#0e0e0e"
          strokeWidth={1.3}
          yDistance={-36}
          rotation={40}
          delay={0.24}
        />
      </div>

      {/* Uppercase teaser copy left-aligned */}
      <div className="px-[var(--gutter)] mt-6 md:mt-10 max-w-[540px]">
        <p className="petitTexte text-[#0e0e0e] leading-[1.22]">
          FRESH, FRUITY, SPARKLING, BEAUTIFUL COLOURS,
          <br />
          AWAKEN YOUR TASTE BUDS.
        </p>
      </div>
    </section>
  );
}
