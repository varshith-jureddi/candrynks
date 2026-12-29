"use client";

import React, { useId, useRef, useState } from "react";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Leaf,
  Minus,
  Plus,
  Sparkles,
  Sun,
  Waves,
} from "lucide-react";
import {
  BENEFIT_CARDS,
  OrderType,
  PackSize,
  PRODUCTS,
  Product,
} from "@/data/products";
import { CandyStamp } from "@/components/ui/BrandMark";
import { OffsetButton } from "@/components/ui/Buttons";
import { CanCanvas } from "@/components/three/CanCanvas";
import { LifestyleDuo } from "@/components/home/LifestyleDuo";
import { ProductSlider } from "@/components/home/ProductSlider";
import { FooterGame } from "@/components/layout/FooterGame";
import { useCart } from "@/store/cartStore";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const clipId = `svgMaskPDP-${useId().replace(/:/g, "")}`;
  const maskCirclesRef = useRef<(SVGCircleElement | null)[]>([]);
  const [imgIdx, setImgIdx] = useState(0);
  const [wipeIdx, setWipeIdx] = useState<number | null>(null);
  const [pack, setPack] = useState<PackSize>(12);
  const [orderType, setOrderType] = useState<OrderType>("single");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<"ingredients" | "nutrition" | null>("nutrition");

  const changeGalleryImage = (nextIdx: number) => {
    if (nextIdx === imgIdx) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setImgIdx(nextIdx);
      return;
    }
    setWipeIdx(nextIdx);
    requestAnimationFrame(() => {
      const circles = maskCirclesRef.current.filter(Boolean) as SVGCircleElement[];
      if (!circles.length) {
        setImgIdx(nextIdx);
        setWipeIdx(null);
        return;
      }
      const targetRadii = [72, 76, 80];
      gsap.killTweensOf(circles);
      circles.forEach((circle, idx) => {
        gsap.fromTo(
          circle,
          { attr: { r: 0 } },
          {
            attr: { r: targetRadii[idx] },
            duration: 0.85,
            delay: idx * 0.07,
            ease: "power3.inOut",
            onComplete:
              idx === circles.length - 1
                ? () => {
                    setImgIdx(nextIdx);
                    setWipeIdx(null);
                  }
                : undefined,
          }
        );
      });
    });
  };

  const activePrice =
    pack === 12
      ? product.price12
      : orderType === "subscription"
      ? product.price24Sub
      : product.price24;

  const related = PRODUCTS.filter((p) => p.slug !== product.slug);

  const handleAdd = () => {
    addItem(product.slug, pack, pack === 24 ? orderType : "single", qty);
  };

  return (
    <div className="bg-[#fef7e6] min-h-screen pt-24 md:pt-28">
      {/* Main Hero Product Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-t border-b border-[#0e0e0e]">
        {/* Left: Framed Image Carousel */}
        <div
          className="relative aspect-[4/4.6] lg:aspect-auto lg:h-[calc(100vh-112px)] lg:max-h-[780px] border-b lg:border-b-0 lg:border-r border-[#0e0e0e] overflow-hidden flex items-center justify-center"
          style={{ backgroundColor: product.backdrop }}
        >
          <img
            src={product.images[imgIdx]}
            alt={`${product.name} view ${imgIdx + 1}`}
            className={`w-full h-full object-cover ${
              imgIdx === 0 ? "object-[50%_82%]" : "object-center"
            }`}
          />

          {/* GSAP 3-circle <clipPath> wipe transition layer */}
          {wipeIdx !== null && (
            <svg
              className="svgMask absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 120"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={clipId}>
                  <circle
                    ref={(el) => {
                      maskCirclesRef.current[0] = el;
                    }}
                    cx="25"
                    cy="30"
                    r="0"
                  />
                  <circle
                    ref={(el) => {
                      maskCirclesRef.current[1] = el;
                    }}
                    cx="76"
                    cy="58"
                    r="0"
                  />
                  <circle
                    ref={(el) => {
                      maskCirclesRef.current[2] = el;
                    }}
                    cx="40"
                    cy="98"
                    r="0"
                  />
                </clipPath>
              </defs>
              <image
                href={product.images[wipeIdx]}
                width="100"
                height="120"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#${clipId})`}
              />
            </svg>
          )}

          {/* Prev / Next Carousel Arrows */}
          <button
            type="button"
            onClick={() =>
              changeGalleryImage((imgIdx - 1 + product.images.length) % product.images.length)
            }
            aria-label="Previous image"
            className="btnRond bounce absolute left-4 md:left-7 top-1/2 -translate-y-1/2 z-10 !w-12 !h-12 md:!w-14 md:!h-14"
          >
            <ArrowLeft className="w-5 h-5" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => changeGalleryImage((imgIdx + 1) % product.images.length)}
            aria-label="Next image"
            className="btnRond bounce absolute right-4 md:right-7 top-1/2 -translate-y-1/2 z-10 !w-12 !h-12 md:!w-14 md:!h-14"
          >
            <ArrowRight className="w-5 h-5" strokeWidth={1.6} />
          </button>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            {product.images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => changeGalleryImage(i)}
                aria-label={`View image ${i + 1}`}
                className={`h-2.5 rounded-full border border-[#0e0e0e] transition-all cursor-pointer ${
                  i === imgIdx ? "w-6 bg-[#0e0e0e]" : "w-2.5 bg-white/80"
                }`}
              />
            ))}
          </div>

          {/* Overlapping rotating Candy Stamp */}
          <div className="pointer-events-none hidden sm:block absolute right-4 bottom-4 z-10">
            <CandyStamp
              text={product.badgeText}
              color={product.accent}
              className="w-28 h-28 md:w-32 md:h-32 animate-spin-slow"
            />
          </div>
        </div>

        {/* Right: Title, Pack & Sub Controls, Add to Cart, Badges, Accordions */}
        <div className="px-[var(--gutter)] py-10 md:py-14 lg:px-14 flex flex-col justify-center">
          <div className="max-w-[520px] mx-auto w-full">
            <h1 className="titreProduit text-center text-[#0e0e0e]">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center justify-center gap-6 text-[18px] md:text-[21px] text-[#0e0e0e]">
              <span className="font-medium">${activePrice.toFixed(2)}</span>
              <span className="text-[#0e0e0e]/75">{product.subtitle}</span>
            </div>

            <p className="mt-6 text-center text-[15px] md:text-[17px] leading-[1.45] text-[#0e0e0e]/85">
              {product.description}
            </p>

            {/* Pack Size Selector Pills */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setPack(12);
                  setOrderType("single");
                }}
                className={`py-3 px-4 rounded-full border border-[#0e0e0e] text-[14px] md:text-[15px] font-medium transition-all cursor-pointer ${
                  pack === 12
                    ? "text-white"
                    : "bg-white text-[#0e0e0e] hover:bg-[#f5f1e4]"
                }`}
                style={pack === 12 ? { backgroundColor: product.accent } : undefined}
              >
                12 &times; 355ml &mdash; ${product.price12.toFixed(2)}
              </button>
              <button
                type="button"
                onClick={() => setPack(24)}
                className={`py-3 px-4 rounded-full border border-[#0e0e0e] text-[14px] md:text-[15px] font-medium transition-all cursor-pointer ${
                  pack === 24
                    ? "text-white"
                    : "bg-white text-[#0e0e0e] hover:bg-[#f5f1e4]"
                }`}
                style={pack === 24 ? { backgroundColor: product.accent } : undefined}
              >
                24 &times; 355ml &mdash; ${product.price24.toFixed(2)}
              </button>
            </div>

            {/* Single Order vs Subscribe & Save 10% Toggle (unlocked on 24-pack) */}
            {pack === 24 && (
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setOrderType("single")}
                  className={`p-3.5 rounded-[14px] border border-[#0e0e0e] text-left transition-colors cursor-pointer ${
                    orderType === "single" ? "bg-white ring-2 ring-[#0e0e0e]" : "bg-[#fef7e6]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[14px] font-medium">
                    <span>Single order</span>
                    <span>${product.price24.toFixed(2)}</span>
                  </div>
                  <p className="text-[12px] text-[#0e0e0e]/60 mt-0.5">
                    One-time chilled drop
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setOrderType("subscription")}
                  className={`p-3.5 rounded-[14px] border border-[#0e0e0e] text-left transition-colors cursor-pointer ${
                    orderType === "subscription"
                      ? "bg-[#acd084]/45 ring-2 ring-[#195e1c]"
                      : "bg-[#fef7e6]"
                  }`}
                >
                  <div className="flex items-center justify-between text-[14px] font-medium">
                    <span>Subscribe &amp; save 10%</span>
                    <span className="text-[#195e1c]">${product.price24Sub.toFixed(2)}</span>
                  </div>
                  <p className="text-[12px] text-[#0e0e0e]/65 mt-0.5">
                    Every 4 weeks &bull; cancel anytime
                  </p>
                </button>
              </div>
            )}

            {/* Combined Pill Quantity Selector & Add to Cart */}
            <div className="mt-5 flex flex-col gap-3.5">
              <div className="flex items-center rounded-full border border-[#0e0e0e] bg-transparent h-12 overflow-hidden">
                <span className="flex-1 px-5 text-[14px] uppercase tracking-wide text-[#0e0e0e]/75">
                  {pack} &times; 355ml &bull;{" "}
                  {pack === 24 && orderType === "subscription" ? "Monthly" : "Once"}
                </span>
                <div className="flex items-center border-l border-[#0e0e0e] h-full">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-12 h-full flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-[15px] font-medium">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-12 h-full flex items-center justify-center hover:bg-white cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <OffsetButton
                onClick={handleAdd}
                bgColor={product.backdrop}
                textColor="#0e0e0e"
                borderColor="#0e0e0e"
                shadowColor="#0e0e0e"
                fullWidth
              >
                Add to cart &mdash; ${(activePrice * qty).toFixed(2)}
              </OffsetButton>
            </div>

            {/* 4 Compact Benefit Icons Row (matching final_step_62) */}
            <div className="mt-8 grid grid-cols-4 gap-2 text-center">
              {[
                { label: "CANDY TASTE", Icon: Waves },
                { label: "REAL SUGAR", Icon: Sparkles },
                { label: "ZERO DYES", Icon: Sun },
                { label: "VEGAN", Icon: Leaf },
              ].map(({ label, Icon }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <Icon className="w-7 h-7 text-[#0e0e0e]" strokeWidth={1.8} />
                  <span className="text-[10px] md:text-[11px] uppercase font-medium leading-tight tracking-wide">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Ingredients & Daily Value Nutrition Accordion */}
            <div className="mt-8 border-t border-[#0e0e0e] divide-y divide-[#0e0e0e]">
              {/* Ingredients */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "ingredients" ? null : "ingredients")
                  }
                  className="w-full py-4 flex items-center justify-between text-[15px] uppercase font-medium tracking-wide cursor-pointer"
                  aria-expanded={openAccordion === "ingredients"}
                >
                  <span>Ingredients &amp; Tasting Notes</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openAccordion === "ingredients" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "ingredients" && (
                  <div className="pb-5 text-[14px] leading-relaxed text-[#0e0e0e]/85 space-y-3">
                    <p>{product.ingredients}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="px-3 py-1 rounded-full border border-[#0e0e0e] text-[12px] uppercase tracking-wide"
                          style={{ backgroundColor: product.backdrop }}
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Nutrition Facts */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "nutrition" ? null : "nutrition")
                  }
                  className="w-full py-4 flex items-center justify-between text-[15px] uppercase font-medium tracking-wide cursor-pointer"
                  aria-expanded={openAccordion === "nutrition"}
                >
                  <span>Daily Value &amp; Nutrition (355ml)</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      openAccordion === "nutrition" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "nutrition" && (
                  <div className="pb-5">
                    <div className="rounded-[14px] bg-white border border-[#0e0e0e] p-4 text-[13px]">
                      <div className="flex justify-between pb-2 mb-2 border-b-2 border-[#0e0e0e] font-bold uppercase">
                        <span>Per 1 Can (355 ml)</span>
                        <span>% Daily Value*</span>
                      </div>
                      {product.nutrition.map((row) => (
                        <div
                          key={row.label}
                          className={`flex justify-between py-1 border-b border-[#0e0e0e]/15 last:border-b-0 ${
                            row.bold ? "font-semibold" : ""
                          } ${row.indent ? "pl-4" : ""}`}
                        >
                          <span>
                            {row.label} <span className="font-normal">{row.amount}</span>
                          </span>
                          <span>{row.dv || ""}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D WebGL Can Showcase */}
      <section
        className="relative py-20 md:py-24 px-[var(--gutter)] border-b border-[#0e0e0e] overflow-hidden"
        style={{ backgroundColor: `${product.backdrop}55` }}
      >
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-[13px] uppercase tracking-[0.14em] font-medium text-[#0e0e0e]/70">
              Spin the can &bull; 360&deg; WebGL
            </span>
            <h2 className="mt-3 h1-editorial text-[#0e0e0e]">
              {product.tagline}
            </h2>
            <p className="mt-5 text-[16px] md:text-[18px] leading-[1.5] text-[#0e0e0e]/85">
              {product.longDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-[13px] font-medium uppercase">
              <span className="px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e]">
                {product.calories} Calories
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e]">
                {product.sugarG}g Sugar
              </span>
              <span className="px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e]">
                Caffeine-Free
              </span>
            </div>
          </div>

          <div className="w-full h-[400px] md:h-[500px] flex items-center justify-center">
            <CanCanvas product={product} className="w-full h-full" />
          </div>
        </div>
      </section>

      {/* 4-Card Benefits Strip */}
      <section className="py-16 md:py-24 px-[var(--gutter)] bg-[#fef7e6]">
        <div className="max-w-[1320px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFIT_CARDS.map((card) => (
            <div key={card.id} className="flex flex-col">
              <div
                className="px-5 py-3 rounded-[0.75em] text-center text-white text-[14px] uppercase tracking-wide"
                style={{ backgroundColor: card.color }}
              >
                {card.title}
              </div>
              <div className="bg-white rounded-[0.9em] border border-[#0e0e0e]/10 p-6 flex-1 text-center text-[15px] leading-relaxed">
                {card.copy}
              </div>
            </div>
          ))}
        </div>
      </section>

      <LifestyleDuo />
      <ProductSlider title="You'll also crave" products={related} />
      <FooterGame />
    </div>
  );
}
