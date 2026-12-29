"use client";

import React, { useState } from "react";
import { FAQ_ITEMS } from "@/data/products";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-[#ffd372] min-h-screen pt-32 md:pt-40">
      <section className="px-[var(--gutter)] pb-14 text-center">
        <RainbowHeading
          text="FAQ"
          as="h1"
          triggerOnScroll={false}
          className="h2-display text-[#0e0e0e]"
        />
        <p className="mt-4 petitTexte2 text-[#0e0e0e]/80 max-w-[520px] mx-auto">
          Everything you wanted to know about sugar, dyes, shipping, and how we
          squeeze candy magic into a 355ml can.
        </p>
      </section>

      <section className="px-[var(--gutter)] pb-20">
        <div className="max-w-[880px] mx-auto space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={item.q}
                className={`uneQuestion rounded-[7px] bg-white border border-[#0e0e0e] overflow-hidden cursor-pointer ${
                  isOpen ? "actif" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left text-[clamp(18px,1.5vw,23px)] font-normal cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  {/* Morphing + -> - SVG (hides .barrePlus per spec) */}
                  <svg
                    viewBox="0 0 20 20"
                    className="w-5 h-5 shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor" />
                    <rect
                      className="barrePlus"
                      x="9"
                      y="2"
                      width="2"
                      height="16"
                      rx="1"
                      fill="currentColor"
                    />
                  </svg>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pr-12 text-[16px] leading-relaxed text-[#0e0e0e]/80">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="petitTexte2 text-[#0e0e0e]/80 mb-5">
            Still have a burning soda question?
          </p>
          <OffsetButton href="/contact" bgColor="#f6b1cf" textColor="#0e0e0e">
            Say hello
          </OffsetButton>
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
