"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OffsetButton } from "@/components/ui/Buttons";

gsap.registerPlugin(ScrollTrigger);

export function SubscribePromo() {
  const sectionRef = useRef<HTMLElement>(null);
  const rocketRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const rocket = rocketRef.current;
    if (!el || !rocket) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        rocket,
        { x: -30, y: 40, rotation: -6 },
        {
          x: 24,
          y: -28,
          rotation: 4,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        ".subscribe-line-left",
        { xPercent: -4 },
        {
          xPercent: 4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
      gsap.fromTo(
        ".subscribe-line-right",
        { xPercent: 4 },
        {
          xPercent: -4,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#fef7e6] pt-20 pb-28 md:pt-28 md:pb-36 overflow-hidden"
    >
      {/* Tilted Editorial Headline */}
      <div className="px-[var(--gutter)] relative max-w-[1380px] mx-auto select-none">
        <div className="flex flex-col items-center">
          <div className="subscribe-line-left w-full text-left md:pl-[4%]">
            <span className="inline-block text-[clamp(44px,8.5vw,132px)] font-normal uppercase leading-[0.9] tracking-[-0.03em] text-[#0e0e0e] -rotate-6 origin-bottom-left">
              YOU WOULD
            </span>
          </div>
          <div className="subscribe-line-right w-full text-right md:pr-[4%] -mt-2 md:-mt-6 flex items-center justify-end gap-4 relative">
            <span className="inline-block text-[clamp(44px,8.5vw,132px)] font-normal uppercase leading-[0.9] tracking-[-0.03em] text-[#0e0e0e] -rotate-6">
              DRINK IT
            </span>
          </div>
          <div className="w-full text-center mt-2 md:mt-0 relative">
            <span className="inline-block text-[clamp(44px,8.5vw,132px)] font-normal uppercase leading-[0.9] tracking-[-0.03em] text-[#0e0e0e] rotate-3">
              EVERY DAY?
            </span>

            {/* Chunky Pink Scalloped Flower Sticker positioned neatly in cream pocket */}
            <div className="hidden sm:flex items-center justify-center w-32 h-32 md:w-40 md:h-40 absolute right-[3%] md:right-[6%] -top-2 md:top-6 rotate-6 animate-float-slow">
              <img
                src="/assets/illustrations/subscribe-sticker.svg"
                alt="We have what you need"
                className="w-full h-full drop-shadow-sm select-none"
              />
            </div>
          </div>
        </div>

        {/* Center copy & coral CTA */}
        <div className="mt-10 md:mt-14 text-center flex flex-col items-center gap-6 relative z-10">
          <p className="petitTexte2 max-w-[340px] text-[#0e0e0e]">
            Sign up for automatic delivery* and save 10%.
          </p>
          <OffsetButton
            href="/subscribe"
            bgColor="#f15b40"
            textColor="#ffffff"
            borderColor="#0e0e0e"
            shadowColor="#2b3d73"
          >
            Subscribe
          </OffsetButton>
          <p className="text-[13px] text-[#0e0e0e]/65 mt-2">
            * We don&rsquo;t deliver in space yet, but who knows...
          </p>
        </div>

        {/* Animated Rocket launching from bottom-left */}
        <div
          ref={rocketRef}
          className="pointer-events-none absolute -left-8 md:left-[1%] -bottom-16 md:-bottom-20 w-[190px] sm:w-[230px] md:w-[300px] z-0"
          aria-hidden="true"
        >
          <img
            src="/assets/illustrations/subscribe-rocket.svg"
            alt=""
            className="w-full h-auto block select-none"
          />
        </div>
      </div>
    </section>
  );
}
