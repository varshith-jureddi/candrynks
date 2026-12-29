import React from "react";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

export default function NotFound() {
  return (
    <div className="bg-[#fef7e6] min-h-screen pt-36 flex flex-col justify-between">
      <section className="px-[var(--gutter)] py-20 text-center max-w-[700px] mx-auto">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#f6b1cf] border border-[#0e0e0e] text-[13px] uppercase tracking-wider font-medium mb-6">
          404 &bull; Out of Fizz
        </span>
        <h1 className="h2-display text-[#0e0e0e]">Oops, wrong aisle.</h1>
        <p className="mt-5 petitTexte2 text-[#0e0e0e]/75">
          That page popped and disappeared. Head back to the fridge to grab a
          cold can instead.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <OffsetButton href="/" bgColor="#ffd372" textColor="#0e0e0e">
            Back home
          </OffsetButton>
          <OffsetButton href="/shop" bgColor="#f15b40">
            Shop all flavors
          </OffsetButton>
        </div>
      </section>
      <FooterGame />
    </div>
  );
}
