"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BENEFIT_CARDS } from "@/data/products";
import { LottiePlayer } from "@/components/ui/LottiePlayer";
import { useCart } from "@/store/cartStore";

gsap.registerPlugin(ScrollTrigger);

// 36° spacing on a 640px radius gives ~402px center-to-center arc distance (> 320px card width => ~82px clear gap)
const CARD_ANGLES = [12, 48, 84, 120];

function BenefitIcon({ type }: { type: "wave" | "sparkles" | "fruit" | "leaf"; color: string }) {
  if (type === "wave") {
    return <LottiePlayer path="/assets/lottie/benefit-taste.json" className="w-24 h-16 md:w-28 md:h-20" />;
  }
  if (type === "sparkles") {
    return <LottiePlayer path="/assets/lottie/benefit-balance.json" className="w-20 h-20 md:w-24 md:h-24" />;
  }
  if (type === "fruit") {
    return <LottiePlayer path="/assets/lottie/benefit-clean.json" className="w-20 h-20 md:w-24 md:h-24" />;
  }
  return <LottiePlayer path="/assets/lottie/benefit-vegan.json" className="w-20 h-20 md:w-24 md:h-24" />;
}

export function BenefitWheel() {
  const sectionRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const { setHeaderTheme } = useCart();

  useEffect(() => {
    const el = sectionRef.current;
    const wheel = wheelRef.current;
    if (!el || !wheel) return;

    const themeTrigger = ScrollTrigger.create({
      trigger: el,
      start: "top 160px",
      end: "bottom top",
      onEnter: () => setHeaderTheme("dark"),
      onEnterBack: () => setHeaderTheme("dark"),
      onLeaveBack: () => setHeaderTheme("light"),
    });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const ctx = gsap.context(() => {
        gsap.set(wheel, { xPercent: -50, yPercent: -50, rotation: 0 });

        gsap.fromTo(
          wheel,
          { xPercent: -50, yPercent: -50, rotation: 0 },
          {
            xPercent: -50,
            yPercent: -50,
            rotation: -132,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 2.2)}`,
              pin: true,
              scrub: 0.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }, el);

      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => ctx.revert();
    });

    return () => {
      themeTrigger.kill();
      mm.revert();
    };
  }, [setHeaderTheme]);

  return (
    <section
      ref={sectionRef}
      className="sectionCercle relative bg-[#fef7e6] overflow-hidden pt-14 pb-8 md:pt-16 md:pb-8 min-h-[100svh] flex flex-col justify-between"
    >
      {/* Stage 0 Intro Headline */}
      <div className="relative z-10 px-[var(--gutter)] max-w-[1100px] mx-auto text-center">
        <h2 className="h2-display text-[#0e0e0e]">
          CANDRYNKS? SODA LIKE CANDY?
          <br />
          WHAT&rsquo;S THE DEAL?
        </h2>
        <p className="mt-2 petitTexte text-[#0e0e0e]/75">
          (REAL FRUIT FLAVORS, ZERO BORING SIPS)
        </p>
      </div>

      {/* Desktop: True Rotating Circular Wheel (.innerCercleCartes) */}
      <div className="hidden md:block relative w-full flex-1 min-h-[500px] overflow-hidden mt-4 pb-8">
        <div
          ref={wheelRef}
          className="innerCercleCartes absolute left-1/2 top-[845px] w-[1640px] h-[1640px] will-change-transform"
        >
          {BENEFIT_CARDS.map((card, i) => {
            const angle = CARD_ANGLES[i] ?? i * 36;
            return (
              <div
                key={card.id}
                className="etapeBenefice absolute left-1/2 top-1/2 -ml-[148px] -mt-[162px] lg:-ml-[160px] lg:-mt-[172px]"
                style={{
                  transform: `rotate(${angle}deg) translateY(-640px)`,
                }}
              >
                <article className="w-[295px] lg:w-[320px] rounded-[18px] overflow-hidden border border-[#0e0e0e]/12 bg-white shadow-sm flex flex-col">
                  {/* Saturated .haut Header — straight bottom edge meeting body */}
                  <div
                    className="px-5 py-3 text-center text-white text-[clamp(15px,1.1vw,18px)] font-normal uppercase tracking-wide"
                    style={{ backgroundColor: card.color }}
                  >
                    {card.title}
                  </div>

                  {/* White .bas Card Body */}
                  <div className="bg-white aspect-[1.05] p-5 lg:p-6 flex flex-col items-center justify-between text-center">
                    <p className="text-[14px] lg:text-[15.5px] leading-[1.35] text-[#0e0e0e] max-w-[26ch]">
                      {card.copy}
                    </p>
                    <div className="flex items-center justify-center my-auto pt-2">
                      <BenefitIcon type={card.icon} color={card.color} />
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Clean Horizontal Snap Cards */}
      <div className="md:hidden relative mt-10 w-full overflow-x-auto no-scrollbar px-[var(--gutter)]">
        <div className="flex gap-5 w-max pb-4 snap-x snap-mandatory">
          {BENEFIT_CARDS.map((card, i) => (
            <article
              key={card.id}
              className="snap-center w-[290px] sm:w-[320px] shrink-0 rounded-[18px] overflow-hidden border border-[#0e0e0e]/12 bg-white shadow-sm flex flex-col"
              style={{ transform: `rotate(${i % 2 === 0 ? -2.5 : 2.5}deg)` }}
            >
              <div
                className="px-5 py-3.5 text-center text-white text-[16px] font-normal uppercase tracking-wide"
                style={{ backgroundColor: card.color }}
              >
                {card.title}
              </div>
              <div className="bg-white aspect-[0.95] p-6 flex flex-col items-center justify-between text-center">
                <p className="petitTexte2 text-[#0e0e0e] max-w-[26ch]">{card.copy}</p>
                <div className="flex items-center justify-center my-auto pt-3">
                  <BenefitIcon type={card.icon} color={card.color} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
