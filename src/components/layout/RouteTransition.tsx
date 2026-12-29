"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import type Lenis from "lenis";

const EXCLUDED_SELECTORS = ".lienChangeLangue, .to-recover-password, .force-refresh";

export function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const circleRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef(false);
  const targetPathRef = useRef<string | null>(null);
  const toHomeRef = useRef(false);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isHomeTarget, setIsHomeTarget] = useState(false);

  // Reveal curtain once Next.js finishes navigating to the target route
  useEffect(() => {
    if (!isTransitioningRef.current || !targetPathRef.current) return;

    const circle = circleRef.current;
    const curtain = curtainRef.current;
    if (!circle || !curtain) return;

    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    // Jump scroll to top via Lenis immediately (per spec)
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }

    const revealDuration = toHomeRef.current ? 0.55 : 0.75;

    const tl = gsap.timeline({
      onComplete: () => {
        circle.classList.remove("on");
        curtain.classList.remove("devant");
        gsap.set(circle, { scale: 0, autoAlpha: 0 });
        gsap.set(curtain, { autoAlpha: 0 });
        isTransitioningRef.current = false;
        targetPathRef.current = null;
      },
    });

    tl.to(
      curtain,
      {
        autoAlpha: 0,
        duration: 0.25,
        ease: "power2.out",
      },
      0
    ).to(
      circle,
      {
        scale: 0,
        duration: revealDuration,
        ease: "power3.inOut",
      },
      0.05
    );
  }, [pathname]);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) return;

      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.target === "_blank") return;
      if (anchor.hasAttribute("download")) return;
      if (anchor.matches(EXCLUDED_SELECTORS)) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      // Same pathname (or hash jump on same route) -> let browser/Next handle directly
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      if (isTransitioningRef.current) {
        e.preventDefault();
        return;
      }

      const circle = circleRef.current;
      const curtain = curtainRef.current;
      if (!circle || !curtain) return;

      e.preventDefault();

      const goingHome = url.pathname === "/";
      const color = goingHome ? "#acd084" : "#ffd372";
      toHomeRef.current = goingHome;
      setIsHomeTarget(goingHome);
      isTransitioningRef.current = true;
      targetPathRef.current = url.pathname + url.search + url.hash;

      // Compute radius from exact click coordinates to farthest viewport corner
      const cx = e.clientX || window.innerWidth / 2;
      const cy = e.clientY || window.innerHeight / 2;
      const maxX = Math.max(cx, window.innerWidth - cx);
      const maxY = Math.max(cy, window.innerHeight - cy);
      const diameter = Math.ceil(Math.hypot(maxX, maxY) * 2.15);

      circle.classList.add("on");
      curtain.classList.add("devant");

      gsap.killTweensOf([circle, curtain]);
      gsap.set(circle, {
        width: diameter,
        height: diameter,
        left: cx - diameter / 2,
        top: cy - diameter / 2,
        backgroundColor: color,
        scale: 0,
        autoAlpha: 1,
      });
      gsap.set(curtain, {
        backgroundColor: color,
        autoAlpha: 0,
      });

      const tl = gsap.timeline({
        onComplete: () => {
          router.push(targetPathRef.current!);
        },
      });

      tl.to(circle, {
        scale: 1,
        duration: 0.72,
        ease: "power3.inOut",
      }).to(
        curtain,
        {
          autoAlpha: 1,
          duration: 0.2,
          ease: "power2.in",
        },
        "-=0.18"
      );

      // Safety cleanup so the overlay can never get stuck
      safetyTimerRef.current = setTimeout(() => {
        if (!isTransitioningRef.current) return;
        circle.classList.remove("on");
        curtain.classList.remove("devant");
        gsap.set(circle, { scale: 0, autoAlpha: 0 });
        gsap.set(curtain, { autoAlpha: 0 });
        isTransitioningRef.current = false;
        targetPathRef.current = null;
      }, 3000);
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
    };
  }, [router]);

  return (
    <div className={isHomeTarget ? "toHomePage" : undefined} aria-hidden="true">
      <div
        id="firstCercle"
        ref={circleRef}
        className="fixed rounded-full pointer-events-none z-[110]"
        style={{ opacity: 0, visibility: "hidden", transform: "scale(0)" }}
      />
      <div
        id="transition"
        ref={curtainRef}
        className="f fixed inset-0 z-[111] flex items-center justify-center pointer-events-none"
        style={{ opacity: 0, visibility: "hidden" }}
      />
    </div>
  );
}
