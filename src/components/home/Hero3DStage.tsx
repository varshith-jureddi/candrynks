"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO_FLAVORS } from "@/data/products";
import { CanCanvas } from "@/components/three/CanCanvas";
import { OffsetButton } from "@/components/ui/Buttons";
import { useCart } from "@/store/cartStore";

gsap.registerPlugin(ScrollTrigger);

interface MotifItem {
  src: string;
  className: string;
  animClass: string;
  rot?: string;
  delay?: string;
}

// Strictly ONLY flavor-related can motifs + 1 big specialized character per flavor.
// ZERO generic stars, ZERO random off-flavor mascots!
const FLAVOR_MOTIFS: Record<string, MotifItem[]> = {
  "sour-apple": [
    // Left flank: Big specialized Sour Apple character + leaf & gummy ring
    { src: "/assets/illustrations/hero/sour-apple/character.svg", className: "left-[1%] lg:left-[4%] top-[24%] w-[180px] sm:w-[235px] lg:w-[295px]", animClass: "motif-float", rot: "-4deg" },
    { src: "/assets/illustrations/hero/sour-apple/gummy-ring.svg", className: "left-[16%] lg:left-[21%] top-[63%] w-[95px] sm:w-[120px] lg:w-[148px]", animClass: "motif-spin", rot: "0deg", delay: "-1.2s" },
    { src: "/assets/illustrations/hero/sour-apple/leaf.svg", className: "left-[18%] lg:left-[22%] top-[14%] w-[78px] sm:w-[98px] lg:w-[116px]", animClass: "motif-sway", rot: "-22deg" },
    // Right flank: Apple half, apple wedge, green gummy ring, leaves
    { src: "/assets/illustrations/hero/sour-apple/apple-half.svg", className: "right-[3%] lg:right-[6%] top-[22%] w-[135px] sm:w-[170px] lg:w-[215px]", animClass: "motif-float-alt", rot: "10deg" },
    { src: "/assets/illustrations/hero/sour-apple/apple-wedge.svg", className: "right-[14%] lg:right-[19%] top-[59%] w-[125px] sm:w-[160px] lg:w-[198px]", animClass: "motif-sway", rot: "-14deg", delay: "-0.8s" },
    { src: "/assets/illustrations/hero/sour-apple/gummy-ring.svg", className: "right-[3%] lg:right-[6%] top-[56%] w-[92px] sm:w-[115px] lg:w-[138px]", animClass: "motif-float", rot: "20deg", delay: "-1.5s" },
    { src: "/assets/illustrations/hero/sour-apple/leaf.svg", className: "right-[19%] lg:right-[23%] top-[16%] w-[74px] sm:w-[94px] lg:w-[110px]", animClass: "motif-sway", rot: "136deg", delay: "-2s" },
  ],
  "peach-ring": [
    // Left flank: Big specialized Peach Ring character + wedge & ring
    { src: "/assets/illustrations/hero/peach-ring/character.svg", className: "left-[1%] lg:left-[4%] top-[23%] w-[180px] sm:w-[235px] lg:w-[295px]", animClass: "motif-float", rot: "-4deg" },
    { src: "/assets/illustrations/hero/peach-ring/peach-wedge.svg", className: "left-[17%] lg:left-[21%] top-[64%] w-[112px] sm:w-[140px] lg:w-[172px]", animClass: "motif-sway", rot: "-16deg", delay: "-1s" },
    { src: "/assets/illustrations/hero/peach-ring/peach-ring.svg", className: "left-[18%] lg:left-[22%] top-[13%] w-[88px] sm:w-[110px] lg:w-[132px]", animClass: "motif-spin", rot: "0deg" },
    // Right flank: Coral/gold peach rings & juicy peach wedges ONLY
    { src: "/assets/illustrations/hero/peach-ring/peach-ring.svg", className: "right-[3%] lg:right-[6%] top-[22%] w-[135px] sm:w-[170px] lg:w-[215px]", animClass: "motif-spin", rot: "12deg", delay: "-1.4s" },
    { src: "/assets/illustrations/hero/peach-ring/peach-wedge.svg", className: "right-[13%] lg:right-[18%] top-[59%] w-[125px] sm:w-[160px] lg:w-[200px]", animClass: "motif-float-alt", rot: "18deg" },
    { src: "/assets/illustrations/hero/peach-ring/peach-ring.svg", className: "right-[3%] lg:right-[6%] top-[58%] w-[96px] sm:w-[118px] lg:w-[144px]", animClass: "motif-float", rot: "-22deg", delay: "-0.7s" },
    { src: "/assets/illustrations/hero/peach-ring/peach-wedge.svg", className: "right-[17%] lg:right-[22%] top-[15%] w-[92px] sm:w-[114px] lg:w-[138px]", animClass: "motif-sway", rot: "28deg", delay: "-1.8s" },
  ],
  "cotton-candy": [
    // Left flank: Big specialized Cotton Candy cloud character + cone & berry
    { src: "/assets/illustrations/hero/cotton-candy/character.svg", className: "left-[1%] lg:left-[3%] top-[23%] w-[190px] sm:w-[245px] lg:w-[310px]", animClass: "motif-float", rot: "-3deg" },
    { src: "/assets/illustrations/hero/cotton-candy/berry.svg", className: "left-[17%] lg:left-[22%] top-[64%] w-[86px] sm:w-[108px] lg:w-[132px]", animClass: "motif-sway", rot: "-12deg", delay: "-1s" },
    { src: "/assets/illustrations/hero/cotton-candy/cloud.svg", className: "left-[16%] lg:left-[21%] top-[14%] w-[108px] sm:w-[132px] lg:w-[158px]", animClass: "motif-drift", rot: "-4deg" },
    // Right flank: Fluffy cotton candy cones, clouds & striped pink berry ONLY
    { src: "/assets/illustrations/hero/cotton-candy/cloud.svg", className: "right-[2%] lg:right-[5%] top-[21%] w-[145px] sm:w-[185px] lg:w-[228px]", animClass: "motif-drift", rot: "5deg", delay: "-1.5s" },
    { src: "/assets/illustrations/hero/cotton-candy/cone.svg", className: "right-[14%] lg:right-[19%] top-[53%] w-[118px] sm:w-[150px] lg:w-[186px]", animClass: "motif-sway", rot: "14deg" },
    { src: "/assets/illustrations/hero/cotton-candy/berry.svg", className: "right-[3%] lg:right-[6%] top-[56%] w-[84px] sm:w-[106px] lg:w-[132px]", animClass: "motif-float-alt", rot: "14deg", delay: "-0.8s" },
    { src: "/assets/illustrations/hero/cotton-candy/cone.svg", className: "right-[18%] lg:right-[23%] top-[13%] w-[86px] sm:w-[106px] lg:w-[128px]", animClass: "motif-float", rot: "-16deg", delay: "-1.9s" },
  ],
  "blue-raspberry": [
    // Left flank: Big specialized cool Blue Raspberry character + sour belt & bolt
    { src: "/assets/illustrations/hero/blue-raspberry/character.svg", className: "left-[1%] lg:left-[4%] top-[23%] w-[180px] sm:w-[235px] lg:w-[295px]", animClass: "motif-float", rot: "-4deg" },
    { src: "/assets/illustrations/hero/blue-raspberry/sour-belt.svg", className: "left-[14%] lg:left-[19%] top-[63%] w-[135px] sm:w-[172px] lg:w-[215px]", animClass: "motif-sway", rot: "14deg", delay: "-1.2s" },
    { src: "/assets/illustrations/hero/blue-raspberry/bolt.svg", className: "left-[19%] lg:left-[23%] top-[14%] w-[52px] sm:w-[66px] lg:w-[80px]", animClass: "motif-twinkle" },
    // Right flank: Navy blue raspberries, twisted sour-belt ribbons & bolts ONLY
    { src: "/assets/illustrations/hero/blue-raspberry/sour-belt.svg", className: "right-[2%] lg:right-[5%] top-[22%] w-[142px] sm:w-[185px] lg:w-[230px]", animClass: "motif-sway", rot: "-16deg" },
    { src: "/assets/illustrations/hero/blue-raspberry/berry.svg", className: "right-[14%] lg:right-[19%] top-[57%] w-[112px] sm:w-[144px] lg:w-[178px]", animClass: "motif-float-alt", rot: "12deg" },
    { src: "/assets/illustrations/hero/blue-raspberry/bolt.svg", className: "right-[5%] lg:right-[8%] top-[52%] w-[52px] sm:w-[66px] lg:w-[78px]", animClass: "motif-twinkle", delay: "-1.1s" },
    { src: "/assets/illustrations/hero/blue-raspberry/berry.svg", className: "right-[19%] lg:right-[23%] top-[14%] w-[82px] sm:w-[104px] lg:w-[126px]", animClass: "motif-float", rot: "-12deg", delay: "-1.7s" },
  ],
};

function HeroQuadrantWheel({
  activeIdx,
  wheelRotationDeg,
  scrollParallaxRef,
}: {
  activeIdx: number;
  wheelRotationDeg: number;
  scrollParallaxRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Scroll parallax wrapper — mutated directly via ref, zero React re-renders */}
      <div
        ref={scrollParallaxRef}
        className="absolute inset-0 will-change-transform"
      >
        {/* Mana-style 4-quadrant rotating circular wheel (.innerCercle): rotates 90° per flavor! */}
        <div
          className="innerCercle absolute left-1/2 top-1/2 w-[max(100vw,1200px)] h-[max(100vw,1200px)] will-change-transform"
          style={{
            transform: `translate(-50%, -50%) rotate(${wheelRotationDeg}deg)`,
            transition: "transform 0.78s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {HERO_FLAVORS.map((flavor, idx) => {
            const motifs = FLAVOR_MOTIFS[flavor.slug] ?? [];
            const quadDeg = idx * 90;
            const isActive = idx === activeIdx;
            return (
              <div
                key={flavor.slug}
                className="absolute left-1/2 top-1/2 w-[100vw] max-w-[1480px] h-[100svh] min-h-[620px]"
                style={{
                  transform: `translate(-50%, -50%) rotate(${quadDeg}deg) scale(${isActive ? 1 : 0.9})`,
                  opacity: isActive ? 1 : 0,
                  transition: "opacity 0.48s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {motifs.map((m, mi) => (
                  <div
                    key={`${flavor.slug}-${mi}`}
                    className={`absolute ${m.className}`}
                  >
                    <img
                      src={m.src}
                      alt=""
                      className={`w-full h-auto block select-none ${m.animClass}`}
                      style={
                        {
                          "--r": m.rot ?? "0deg",
                          animationDelay: m.delay,
                        } as React.CSSProperties
                      }
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Hero3DStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollParallaxRef = useRef<HTMLDivElement>(null);
  const scrollRotationRef = useRef(0);
  const [stepCount, setStepCount] = useState(0);
  const [switchDir, setSwitchDir] = useState(1);
  const [switchTick, setSwitchTick] = useState(0);
  const { setHeaderTheme } = useCart();

  const activeIdx =
    ((stepCount % HERO_FLAVORS.length) + HERO_FLAVORS.length) %
    HERO_FLAVORS.length;
  const activeFlavor = HERO_FLAVORS[activeIdx];
  const wheelRotationDeg = -stepCount * 90;

  const handlePrev = () => {
    setSwitchDir(-1);
    setSwitchTick((t) => t + 1);
    setStepCount((s) => s - 1);
  };
  const handleNext = () => {
    setSwitchDir(1);
    setSwitchTick((t) => t + 1);
    setStepCount((s) => s + 1);
  };
  const handleDotClick = (targetIdx: number) => {
    if (targetIdx === activeIdx) return;
    let delta = targetIdx - activeIdx;
    if (delta > 2) delta -= 4;
    if (delta < -2) delta += 4;
    setSwitchDir(delta >= 0 ? 1 : -1);
    setSwitchTick((t) => t + 1);
    setStepCount((s) => s + delta);
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    setHeaderTheme("light");
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: "bottom 140px",
        onEnter: () => setHeaderTheme("light"),
        onEnterBack: () => setHeaderTheme("light"),
        onLeave: () => setHeaderTheme("dark"),
        onUpdate: (self) => {
          setHeaderTheme(self.progress >= 0.96 ? "dark" : "light");
          if (!prefersReduced) {
            scrollRotationRef.current = self.progress * Math.PI * 2.15;
            if (scrollParallaxRef.current) {
              const yShift = -self.progress * 85;
              const scale = 1 - self.progress * 0.08;
              scrollParallaxRef.current.style.transform = `translate3d(0, ${yShift}px, 0) scale(${scale})`;
            }
          }
        },
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, [setHeaderTheme]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[210vh] md:h-[260vh]"
      style={{
        backgroundColor: activeFlavor.backdrop,
        transition: "background-color 0.35s ease 0.2s",
      }}
    >
      {/* Sticky full-viewport hero showcase */}
      <div className="sticky top-0 left-0 w-full h-[100svh] flex flex-col items-center justify-center overflow-hidden">
        <HeroQuadrantWheel
          activeIdx={activeIdx}
          wheelRotationDeg={wheelRotationDeg}
          scrollParallaxRef={scrollParallaxRef}
        />

        {/* Center 3D WebGL Can */}
        <div className="relative z-10 flex flex-col items-center justify-center">
          <div className="w-[320px] h-[390px] sm:w-[400px] sm:h-[460px] md:w-[500px] md:h-[540px] lg:w-[584px] lg:h-[584px] flex items-center justify-center">
            <CanCanvas
              product={activeFlavor}
              scrollRotationRef={scrollRotationRef}
              switchDirection={switchDir}
              switchTick={switchTick}
              enableHeroChoreography
              className="w-full h-full"
            />
          </div>
          <span className="sr-only">
            Drag to rotate the 3D {activeFlavor.name} can
          </span>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-8 md:bottom-11 left-0 right-0 z-20 flex items-center justify-center gap-6 sm:gap-12 md:gap-24 px-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous flavor"
            className="btnRond shadow-none"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.6} />
          </button>

          <div className="flex flex-col items-center gap-3">
            <OffsetButton
              href={`/products/${activeFlavor.slug}`}
              bgColor={activeFlavor.accent}
              textColor={activeFlavor.accentText}
              borderColor="#0e0e0e"
              shadowColor="#0e0e0e"
              className="min-w-[180px] sm:min-w-[230px]"
            >
              {activeFlavor.name}
            </OffsetButton>

            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Choose flavor"
            >
              {HERO_FLAVORS.map((flavor, idx) => (
                <button
                  key={flavor.slug}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  aria-label={flavor.name}
                  onClick={() => handleDotClick(idx)}
                  className={`h-2.5 rounded-full border border-[#0e0e0e] cursor-pointer transition-[width,background-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    idx === activeIdx
                      ? "w-7 bg-[#0e0e0e]"
                      : "w-2.5 bg-white/80 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next flavor"
            className="btnRond shadow-none"
          >
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6" strokeWidth={1.6} />
          </button>
        </div>

        {/* Subtle curved cream lip */}
        <div
          className="pointer-events-none absolute -bottom-px left-0 right-0 h-8 md:h-12"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <path d="M0 80 Q720 0 1440 80 Z" fill="#fef7e6" />
          </svg>
        </div>
      </div>
    </section>
  );
}
