"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { X } from "lucide-react";
import { useCart } from "@/store/cartStore";

export function CreditsModal() {
  const { isCreditsOpen, closeCredits } = useCart();
  const backdropRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const fondRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const overlay = overlayRef.current;
    const fond = fondRef.current;
    const inner = innerRef.current;
    if (!backdrop || !overlay || !fond || !inner) return;

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        backdrop.classList.remove("on");
        backdrop.style.pointerEvents = "none";
        overlay.style.visibility = "hidden";
      },
    });

    tl.to(overlay, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(fond, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(inner, { autoAlpha: 1, duration: 0.5, ease: "power4.inOut" }, "-=0.2");

    tlRef.current = tl;
    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, []);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const tl = tlRef.current;
    if (!backdrop || !tl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isCreditsOpen) {
      backdrop.classList.add("on");
      backdrop.style.pointerEvents = "auto";
      if (prefersReduced) {
        tl.progress(1);
      } else {
        tl.timeScale(1).play();
      }
    } else if (tl.progress() > 0) {
      if (prefersReduced) {
        tl.progress(0);
        backdrop.classList.remove("on");
        backdrop.style.pointerEvents = "none";
      } else {
        tl.timeScale(1.5).reverse();
      }
    }
  }, [isCreditsOpen]);

  return (
    <div
      ref={backdropRef}
      className="fondTransparent fixed inset-0 z-[70] pointer-events-none"
      onClick={closeCredits}
      role="dialog"
      aria-modal={isCreditsOpen}
      aria-hidden={!isCreditsOpen}
      aria-label="Site credits"
    >
      <div
        ref={overlayRef}
        className="overlay rose fixed inset-0"
        style={{ opacity: 0, visibility: "hidden" }}
      />

      <div
        className="credits f fixed bottom-[5px] right-[5px] z-[71] w-[calc(100vw-10px)] max-w-[492px] h-[495px] max-h-[calc(100vh-10px)] rounded-[25px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={fondRef}
          className="fondC absolute inset-0 rounded-[25px] border border-[#0e0e0e]"
        />

        <div
          ref={innerRef}
          className="innerCredits relative z-10 h-full p-8 flex flex-col justify-between"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          <div className="flex items-start justify-between gap-4">
            <h2 className="text-[clamp(24px,2.2vw,34px)] uppercase font-normal leading-none">
              Credits
            </h2>
            <button
              type="button"
              onClick={closeCredits}
              className="closeCartCredits btnRond4 bounce !w-11 !h-11 !border-[#0e0e0e]/20 !bg-[#f1f1f1]"
              aria-label="Close credits"
            >
              <X className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>

          <div className="space-y-5 text-[15px] leading-relaxed text-[#0e0e0e]/85">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#0e0e0e]/55 mb-1">
                Brand &amp; Storefront
              </div>
              <div className="font-medium text-[#0e0e0e]">candrynks Demo Studio</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#0e0e0e]/55 mb-1">
                Motion &amp; 3D Engineering
              </div>
              <div className="font-medium text-[#0e0e0e]">
                GSAP, ScrollTrigger, Lenis, Three.js, Lottie &amp; Swiper
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#0e0e0e]/55 mb-1">
                Typography
              </div>
              <div className="font-medium text-[#0e0e0e]">Plus Jakarta Sans</div>
            </div>
          </div>

          <p className="text-[12px] text-[#0e0e0e]/55">
            &copy; {new Date().getFullYear()} candrynks. Crafted with extra fizz.
          </p>
        </div>
      </div>
    </div>
  );
}
