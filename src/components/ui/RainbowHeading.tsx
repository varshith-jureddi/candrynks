"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const RAINBOW_COLORS = ["#f15b40", "#ffd372", "#acd084", "#88c1f8", "#f6b1cf", "#e72f63"];

interface RainbowHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "div";
  className?: string;
  /** Optional per-letter final colors; defaults to finalColor for every character */
  letterColors?: string[];
  finalColor?: string;
  /** Trigger on scroll (default true); set false for above-the-fold mount entrance */
  triggerOnScroll?: boolean;
  ariaLabel?: string;
}

export function RainbowHeading({
  text,
  as: Tag = "h2",
  className = "",
  letterColors,
  finalColor = "#0e0e0e",
  triggerOnScroll = true,
  ariaLabel,
}: RainbowHeadingProps) {
  const headingRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const letters = el.querySelectorAll<HTMLSpanElement>(".lettre");
    if (!letters.length) return;

    if (prefersReduced) {
      letters.forEach((span, idx) => {
        span.style.transform = "scale(1)";
        span.style.color = letterColors?.[idx] ?? finalColor;
        span.style.opacity = "1";
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: triggerOnScroll
          ? {
              trigger: el,
              start: "top 85%",
              once: true,
            }
          : undefined,
      });

      letters.forEach((span, idx) => {
        const targetColor = letterColors?.[idx] ?? finalColor;
        const flashColor = RAINBOW_COLORS[idx % RAINBOW_COLORS.length];

        tl.fromTo(
          span,
          { scale: 0.8, opacity: 0.25, color: flashColor },
          {
            scale: 1,
            opacity: 1,
            color: targetColor,
            duration: 0.55,
            ease: "elastic.out(0.8, 0.4)",
          },
          idx * 0.045
        );
      });
    }, el);

    return () => ctx.revert();
  }, [text, finalColor, letterColors, triggerOnScroll]);

  const chars = Array.from(text);

  return (
    <Tag
      ref={headingRef as React.RefObject<never>}
      className={`rainbow rainbowIntro ${className}`}
      aria-label={ariaLabel ?? text}
    >
      {chars.map((char, idx) => (
        <span
          key={`${char}-${idx}`}
          className="lettre"
          style={{ color: letterColors?.[idx] ?? finalColor }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </Tag>
  );
}
