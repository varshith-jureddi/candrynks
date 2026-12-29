"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SparkleStar } from "@/components/ui/BrandMark";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxStarProps {
  className?: string;
  color?: string;
  filled?: boolean;
  strokeWidth?: number;
  /** Vertical scrub distance in pixels (default -40) */
  yDistance?: number;
  /** Scrub rotation in degrees (default 35) */
  rotation?: number;
  /** Entrance delay in seconds */
  delay?: number;
}

export function ParallaxStar({
  className = "w-8 h-8",
  color = "#0e0e0e",
  filled = false,
  strokeWidth = 1.4,
  yDistance = -40,
  rotation = 35,
  delay = 0,
}: ParallaxStarProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const star = starRef.current;
    if (!wrap || !star) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        star,
        { scale: 0, rotation: -20 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.9,
          delay,
          ease: "elastic.out(0.8, 0.35)",
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.to(wrap, {
        y: yDistance,
        rotation,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: wrap,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, wrap);

    return () => ctx.revert();
  }, [yDistance, rotation, delay]);

  return (
    <div ref={wrapRef} className={`parallaxEtoile pointer-events-none ${className}`}>
      <div ref={starRef} className="etoile w-full h-full">
        <SparkleStar
          className="w-full h-full"
          color={color}
          filled={filled}
          strokeWidth={strokeWidth}
        />
      </div>
    </div>
  );
}
