"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { X } from "lucide-react";
import { useCart } from "@/store/cartStore";

export function AnnouncementBar() {
  const { announcementDismissed, dismissAnnouncement } = useCart();
  const barRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = barRef.current;
    if (!el || announcementDismissed || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const isHome = pathname === "/";
    gsap.fromTo(
      el,
      { yPercent: -100 },
      {
        yPercent: 0,
        duration: 0.4,
        ease: "power3.out",
        delay: isHome ? 1.1 : 0.15,
      }
    );
  }, [announcementDismissed, pathname]);

  if (announcementDismissed) return null;

  return (
    <div
      ref={barRef}
      className="bandeau fixed top-0 left-0 right-0 z-50 h-9 bg-[#2b3d73] text-white flex items-center justify-center px-10 bandeau-text cursor-pointer"
      role="region"
      aria-label="Shipping announcement"
    >
      <span className="truncate">
        FREE SHIPPING ON ORDERS $35+ &mdash; CANDY IN A CAN
      </span>
      <button
        type="button"
        onClick={dismissAnnouncement}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-4 h-4" strokeWidth={1.6} />
      </button>
    </div>
  );
}
