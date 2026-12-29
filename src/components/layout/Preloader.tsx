"use client";

import React, { useEffect, useState } from "react";
import { LottiePlayer } from "@/components/ui/LottiePlayer";
import { SparkleStar } from "@/components/ui/BrandMark";

export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "fading" | "off">("visible");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("off");
      return;
    }

    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    let offTimer: ReturnType<typeof setTimeout> | undefined;
    let started = false;

    const dismiss = () => {
      if (started) return;
      started = true;
      fadeTimer = setTimeout(() => setPhase("fading"), 250);
      offTimer = setTimeout(() => setPhase("off"), 700);
    };

    // Hide once assets finish loading, with a short cap so repeat loads feel snappy
    if (document.readyState === "complete") {
      dismiss();
    } else {
      window.addEventListener("load", dismiss, { once: true });
    }
    const fallbackTimer = setTimeout(dismiss, 1400);

    return () => {
      window.removeEventListener("load", dismiss);
      clearTimeout(fallbackTimer);
      if (fadeTimer) clearTimeout(fadeTimer);
      if (offTimer) clearTimeout(offTimer);
    };
  }, []);

  if (phase === "off") return null;

  return (
    <section
      id="intro"
      className={`h100 f fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#fef7e6] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.23,1,0.32,1)] ${
        phase === "fading" ? "opacity-0 scale-[1.03] pointer-events-none" : "opacity-100 scale-100"
      }`}
      aria-hidden={phase === "fading"}
    >
      {/* Decorative outlined 4-point sparkles & sage-green dots */}
      <SparkleStar
        className="etoile absolute left-[12%] top-[20%] w-8 h-8 md:w-12 md:h-12 animate-twinkle"
        color="#0e0e0e"
        strokeWidth={1.3}
      />
      <SparkleStar
        className="etoile absolute right-[14%] top-[24%] w-6 h-6 md:w-10 md:h-10 animate-twinkle"
        color="#0e0e0e"
        strokeWidth={1.3}
      />
      <SparkleStar
        className="etoile absolute left-[18%] bottom-[22%] w-7 h-7 md:w-9 md:h-9 animate-twinkle"
        color="#0e0e0e"
        strokeWidth={1.3}
      />
      <SparkleStar
        className="etoile absolute right-[16%] bottom-[20%] w-9 h-9 md:w-12 md:h-12 animate-twinkle"
        color="#0e0e0e"
        strokeWidth={1.3}
      />
      <span
        className="absolute left-[26%] top-[32%] w-2.5 h-2.5 rounded-full bg-[#acd084]"
        aria-hidden="true"
      />
      <span
        className="absolute right-[28%] bottom-[30%] w-3 h-3 rounded-full bg-[#acd084]"
        aria-hidden="true"
      />
      <span
        className="absolute left-[50%] top-[16%] -translate-x-1/2 w-2 h-2 rounded-full bg-[#acd084]"
        aria-hidden="true"
      />

      <div className="relative w-28 h-28 mb-5">
        <LottiePlayer path="/assets/lottie/preloader-fizz.json" className="w-full h-full" />
      </div>

      <div className="text-center uppercase text-[#0e0e0e] leading-[0.98]">
        <div className="text-[clamp(24px,3.2vw,46px)] font-light tracking-[-0.02em]">
          Regular
        </div>
        <div className="text-[clamp(28px,3.8vw,56px)] font-bold tracking-[-0.03em]">
          Candy Sodas
        </div>
        <div className="mt-2 text-[11px] md:text-[12px] font-medium tracking-[0.24em] text-[#0e0e0e]/70">
          Candrynks • Real Fruit Fizz
        </div>
      </div>
    </section>
  );
}
