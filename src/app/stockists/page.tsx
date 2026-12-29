import React from "react";
import { MapPin } from "lucide-react";
import { STOCKISTS } from "@/data/products";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

export const metadata = {
  title: "Stockists — candrynks",
  description: "Find cold cans of candrynks at independent shops and bottle stores near you.",
};

export default function StockistsPage() {
  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      <section className="px-[var(--gutter)] pb-14 text-center">
        <h1 className="h2-display text-[#0e0e0e]">STOCKISTS</h1>
        <p className="mt-4 petitTexte2 text-[#0e0e0e]/80 max-w-[540px] mx-auto">
          Grab a chilled single or a four-pack at our favorite independent corner
          shops, soda bars, and markets.
        </p>
      </section>

      <section className="border-t border-[#0e0e0e]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STOCKISTS.map((store) => (
            <div
              key={store.name}
              className="p-8 border-b border-r border-[#0e0e0e] flex flex-col justify-between gap-6 bg-white"
            >
              <div>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#0e0e0e] text-[12px] uppercase font-medium"
                  style={{ backgroundColor: store.flavor }}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {store.city}
                </span>
                <h2 className="mt-4 text-[22px] uppercase font-normal leading-tight">
                  {store.name}
                </h2>
                <p className="mt-2 text-[15px] text-[#0e0e0e]/75">{store.address}</p>
              </div>
              <p className="text-[13px] uppercase tracking-wider text-[#0e0e0e]/55">
                {store.hours}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[var(--gutter)] py-20 text-center">
        <h2 className="h1-editorial text-[#0e0e0e]">Want candrynks on your shelves?</h2>
        <p className="mt-3 petitTexte2 text-[#0e0e0e]/75">
          We love stocking indie grocers, cafes, skate shops, and bottle boutiques.
        </p>
        <div className="mt-7">
          <OffsetButton href="/contact" bgColor="#88c1f8" textColor="#0e0e0e">
            Become a stockist
          </OffsetButton>
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
