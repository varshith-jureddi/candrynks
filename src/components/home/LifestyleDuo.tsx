"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LifestyleDuo() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftImgRef = useRef<HTMLImageElement>(null);
  const rightImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (leftImgRef.current) {
        gsap.fromTo(
          leftImgRef.current,
          { y: -100 },
          {
            y: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
      if (rightImgRef.current) {
        gsap.fromTo(
          rightImgRef.current,
          { y: -100 },
          {
            y: 0,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="c-imagesDuo imgDuo relative w-full grid grid-cols-1 md:grid-cols-2 border-t border-b border-[#0e0e0e] bg-[#fef7e6] overflow-hidden"
    >
      {/* Left panel */}
      <div className="relative h-[68vh] md:h-[100vh] overflow-hidden border-b md:border-b-0 md:border-r border-[#0e0e0e]">
        <img
          ref={leftImgRef}
          src="/assets/images/duo-left.jpg"
          alt="candrynks Peach Ring and Sour Apple cans chilling in a soapy white kitchen dish rack"
          className="parallax w-full h-[calc(100%+100px)] object-cover object-center will-change-transform"
        />
      </div>

      {/* Right panel */}
      <div className="relative h-[68vh] md:h-[100vh] overflow-hidden">
        <img
          ref={rightImgRef}
          src="/assets/images/duo-right.jpg"
          alt="Hands using a pastel pink Cotton Candy candrynks can as a rolling pin on cookie dough"
          className="parallax w-full h-[calc(100%+100px)] object-cover object-center will-change-transform"
        />
      </div>
    </section>
  );
}
