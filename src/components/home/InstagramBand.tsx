"use client";

import React, { useEffect, useRef } from "react";
import { Instagram } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircleButton } from "@/components/ui/Buttons";

gsap.registerPlugin(ScrollTrigger);

export function InstagramBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to(".ig-photo-up-left", {
        y: -36,
        rotation: 12,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".ig-photo-down-right", {
        y: 36,
        rotation: -20,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".ig-photo-up-bottom", {
        y: -32,
        rotation: -16,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.to(".ig-photo-down-bottom", {
        y: 34,
        rotation: 17,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#ffd372] py-28 md:py-44 border-t border-[#0e0e0e] overflow-hidden"
    >
      {/* 4 Tilted Corner Parallax Lifestyle Photos */}
      <div className="pointer-events-none hidden sm:block">
        <div className="pushInsta ig-photo-up-left absolute top-10 md:-top-6 left-[4%] md:left-[7%] w-[160px] md:w-[235px] aspect-square rounded-[24px] overflow-hidden border border-[#0e0e0e]/15 rotate-[4deg] shadow-sm will-change-transform">
          <img
            src="/assets/images/ig-1.jpg"
            alt="candrynks Peach Ring can by a sunny porcelain sink"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pushInsta ig-photo-down-right absolute top-12 md:-top-8 right-[4%] md:right-[7%] w-[165px] md:w-[245px] aspect-[1.08] rounded-[24px] overflow-hidden border border-[#0e0e0e]/15 -rotate-[12deg] shadow-sm will-change-transform">
          <img
            src="/assets/images/ig-2.jpg"
            alt="Three candrynks cans flatlay in warm afternoon sunlight"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pushInsta ig-photo-up-bottom absolute bottom-8 md:-bottom-10 left-[12%] md:left-[18%] w-[160px] md:w-[235px] aspect-square rounded-[24px] overflow-hidden border border-[#0e0e0e]/15 -rotate-[8deg] shadow-sm will-change-transform">
          <img
            src="/assets/images/ig-4.jpg"
            alt="Hands popping open a chilled candrynks can"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="pushInsta ig-photo-down-bottom absolute bottom-12 md:bottom-6 right-[5%] md:right-[8%] w-[160px] md:w-[225px] aspect-square rounded-[24px] overflow-hidden border border-[#0e0e0e]/15 rotate-[9deg] shadow-sm will-change-transform">
          <img
            src="/assets/images/ig-3.jpg"
            alt="Blue Raspberry candrynks can beside a vintage sewing machine"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Centered Handle, Heading & Coral IG CTA */}
      <div className="relative z-10 px-[var(--gutter)] max-w-[920px] mx-auto text-center flex flex-col items-center gap-6">
        <span className="text-[clamp(14px,1.2vw,18px)] uppercase tracking-[0.06em] font-normal text-[#0e0e0e]">
          @CANDRYNKS
        </span>
        <h2 className="text-[clamp(36px,4.9vw,74px)] font-normal uppercase leading-[1.02] tracking-[-0.025em] text-[#0e0e0e]">
          FOR A DOSE OF
          <br />
          CANDY IN YOUR FEED.
        </h2>
        <div className="mt-2">
          <CircleButton
            href="https://instagram.com"
            external
            variant="offset"
            bgColor="#f15b40"
            ariaLabel="Follow @candrynks on Instagram"
            className="!w-16 !h-16"
          >
            <Instagram className="w-7 h-7 text-white" strokeWidth={1.8} />
          </CircleButton>
        </div>

        {/* Mobile 2x2 grid so phones also see all 4 gorgeous photos */}
        <div className="sm:hidden grid grid-cols-2 gap-3 mt-6 w-full max-w-[340px]">
          {[
            { src: "/assets/images/ig-1.jpg", alt: "Peach Ring by sink", rot: "-rotate-2" },
            { src: "/assets/images/ig-2.jpg", alt: "Three cans flatlay", rot: "rotate-2" },
            { src: "/assets/images/ig-3.jpg", alt: "Blue Raspberry at desk", rot: "rotate-1" },
            { src: "/assets/images/ig-4.jpg", alt: "Popping open a can", rot: "-rotate-2" },
          ].map((p) => (
            <div
              key={p.src}
              className={`aspect-square rounded-[18px] overflow-hidden border border-[#0e0e0e]/20 ${p.rot}`}
            >
              <img src={p.src} alt={p.alt} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
