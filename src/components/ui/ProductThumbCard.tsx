"use client";

import React, { useId, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Plus } from "lucide-react";
import { Product } from "@/data/products";

interface ProductThumbCardProps {
  product: Product;
  showPrice?: boolean;
  useIllustratedBg?: boolean;
  className?: string;
}

export function ProductThumbCard({
  product,
  showPrice = false,
  useIllustratedBg = false,
  className = "",
}: ProductThumbCardProps) {
  const reactId = useId().replace(/:/g, "");
  const clipId = `svgMaskThumb-${reactId}`;
  const circlesRef = useRef<(SVGCircleElement | null)[]>([]);
  // Resting state ALWAYS shows the original clean studio photo;
  // On hover in Recommended Products, expanding circles reveal the exact matching v2 photo with scattered label motifs!
  const baseImage = product.thumbnail;
  const hoverImage = useIllustratedBg
    ? product.hoverImage ?? product.images[1] ?? product.thumbnail
    : product.images[1] ?? product.thumbnail;

  const animateCircles = (open: boolean) => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const nodes = circlesRef.current.filter(Boolean) as SVGCircleElement[];
    if (!nodes.length) return;

    const targetRadii = [72, 76, 80];
    gsap.killTweensOf(nodes);

    if (prefersReduced) {
      nodes.forEach((node, idx) => {
        node.setAttribute("r", open ? String(targetRadii[idx]) : "0");
      });
      return;
    }

    nodes.forEach((node, idx) => {
      gsap.to(node, {
        attr: { r: open ? targetRadii[idx] : 0 },
        duration: 0.9,
        delay: idx * 0.07,
        ease: "power3.inOut",
      });
    });
  };

  return (
    <div className={`productThumb relative w-full h-full ${className}`}>
      <Link
        href={`/products/${product.slug}`}
        onMouseEnter={() => animateCircles(true)}
        onMouseLeave={() => animateCircles(false)}
        onFocus={() => animateCircles(true)}
        onBlur={() => animateCircles(false)}
        className="group relative flex flex-col justify-between aspect-[4/5] w-full overflow-hidden border-r border-[#0e0e0e]"
        style={{ backgroundColor: product.backdrop }}
      >
        {/* Base Studio Product Can Photography */}
        <div className="absolute inset-0">
          <img
            src={baseImage}
            alt={`${product.name} candrynks can`}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Hover Lifestyle Photo masked by 3 GSAP-animated circles */}
        <svg
          className="hover absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 100 125"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <clipPath id={clipId}>
              <circle
                ref={(el) => {
                  circlesRef.current[0] = el;
                }}
                cx="26"
                cy="34"
                r="0"
              />
              <circle
                ref={(el) => {
                  circlesRef.current[1] = el;
                }}
                cx="78"
                cy="62"
                r="0"
              />
              <circle
                ref={(el) => {
                  circlesRef.current[2] = el;
                }}
                cx="42"
                cy="102"
                r="0"
              />
            </clipPath>
          </defs>
          <image
            href={hoverImage}
            width="100"
            height="125"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
          />
        </svg>

        {/* Title centered at top */}
        <div className="relative z-10 px-6 pt-8 md:pt-10 text-center pointer-events-none">
          <span className="block text-[clamp(22px,2.1vw,34px)] font-normal uppercase leading-[1.05] text-[#0e0e0e] tracking-tight">
            {product.name}
          </span>
          {showPrice && (
            <span className="mt-1 inline-block text-[13px] uppercase tracking-wider text-[#0e0e0e]/75">
              {product.subtitle}
            </span>
          )}
        </div>

        {/* Bottom hover reveal: "Discover this product" pill + staggered "+" circle */}
        <div className="relative z-10 px-5 pb-5 md:px-6 md:pb-6 flex items-center justify-between gap-3 pointer-events-none">
          <div className="flex items-center gap-2">
            {showPrice && (
              <span className="px-3.5 py-1.5 rounded-full bg-white/95 border border-[#0e0e0e] text-[13px] font-medium text-[#0e0e0e]">
                From ${product.price12.toFixed(2)}
              </span>
            )}
            <span className="decouvrez px-4 py-2 rounded-full bg-white border border-[#0e0e0e] text-[13px] md:text-[14px] font-medium text-[#0e0e0e] whitespace-nowrap">
              Discover this product
            </span>
          </div>

          <span
            className="btnRond btnRondThumb shrink-0 !w-12 !h-12 md:!w-14 md:!h-14 border border-[#0e0e0e] bg-white text-[#0e0e0e]"
            aria-hidden="true"
          >
            <Plus className="w-5 h-5" strokeWidth={1.8} />
          </span>
        </div>
      </Link>
    </div>
  );
}
