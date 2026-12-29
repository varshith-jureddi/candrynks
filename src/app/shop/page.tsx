import React from "react";
import { PRODUCTS } from "@/data/products";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { ParallaxStar } from "@/components/ui/ParallaxStar";
import { ProductThumbCard } from "@/components/ui/ProductThumbCard";
import { FooterGame } from "@/components/layout/FooterGame";
import { OffsetButton } from "@/components/ui/Buttons";

export const metadata = {
  title: "Shop All Flavors — candrynks",
  description:
    "Stock your fridge with Sour Apple, Peach Ring, Cotton Candy, Blue Raspberry, or the Candy Box variety pack.",
};

export default function ShopPage() {
  return (
    <div className="c-Collection negativ bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      {/* Display Header */}
      <section className="px-[var(--gutter)] pb-14 md:pb-20 text-center relative overflow-hidden">
        <div className="max-w-[1160px] mx-auto relative">
          <ParallaxStar
            className="hidden sm:block absolute left-[4%] top-[6%] w-10 h-10"
            color="#0e0e0e"
            yDistance={-38}
            rotation={40}
          />
          <ParallaxStar
            className="hidden sm:block absolute right-[6%] top-[18%] w-8 h-8"
            color="#f15b40"
            filled
            yDistance={-46}
            rotation={-35}
            delay={0.12}
          />
          <h1 className="h2-display text-[clamp(44px,7.5vw,128px)] leading-[0.94] text-[#0e0e0e]">
            <RainbowHeading text="STOCK YOUR" as="div" triggerOnScroll={false} />
            <RainbowHeading text="FRIDGE" as="div" triggerOnScroll={false} />
          </h1>
          <div className="mt-4 flex justify-center">
            <img
              src="/assets/illustrations/shop-fridge-badge.svg"
              alt="And your crush's too"
              className="w-[260px] md:w-[320px] h-auto select-none"
            />
          </div>
          <p className="mt-6 petitTexte2 text-[#0e0e0e]/80 max-w-[460px] mx-auto">
            Get your dose of nostalgic candy-soda fizz in just a few clicks. Free
            shipping on every pack over $35.
          </p>
        </div>
      </section>

      {/* 5-Card Hairline Product Grid with 3-circle <clipPath> hover wipe */}
      <section className="border-t border-[#0e0e0e]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <div key={product.slug} className="border-b border-[#0e0e0e]">
              <ProductThumbCard product={product} showPrice />
            </div>
          ))}

          {/* 6th Promo Tile filling 3-column grid evenly */}
          <div className="flex flex-col items-center justify-center text-center p-10 aspect-[4/5] border-b border-r border-[#0e0e0e] bg-[#ffd372] gap-5">
            <span className="text-[13px] uppercase tracking-[0.14em] font-medium">
              Automatic Delivery
            </span>
            <h2 className="text-[clamp(28px,2.8vw,44px)] uppercase font-normal leading-[1.02]">
              Drink it every day?
              <br />
              Save 10%.
            </h2>
            <p className="text-[15px] max-w-[260px] text-[#0e0e0e]/80">
              Subscribe on any 24-pack, swap flavors anytime, pause with two clicks.
            </p>
            <OffsetButton
              href="/subscribe"
              bgColor="#f15b40"
              shadowColor="#2b3d73"
            >
              Subscribe
            </OffsetButton>
          </div>
        </div>
      </section>

      {/* Full-width Editorial Mini-Fridge Banner */}
      <section className="relative w-full border-b border-[#0e0e0e] overflow-hidden bg-[#f4dec8]">
        <div className="aspect-[16/9] max-h-[680px] w-full overflow-hidden">
          <img
            src="/assets/images/banner-fridge.jpg"
            alt="Retro cream mini-fridge packed with Sour Apple, Peach Ring, Cotton Candy, and Blue Raspberry candrynks"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
