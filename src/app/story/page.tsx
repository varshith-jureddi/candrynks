import React from "react";
import { BENEFIT_CARDS } from "@/data/products";
import { OffsetButton } from "@/components/ui/Buttons";
import { FooterGame } from "@/components/layout/FooterGame";

export const metadata = {
  title: "Our Story — candrynks",
  description:
    "How candrynks turns classic candy-shop nostalgia into crisp everyday sparkling sodas with real fruit extracts and zero artificial dyes.",
};

export default function StoryPage() {
  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      {/* Rounded Editorial Hero */}
      <section className="px-[var(--gutter)] pb-14">
        <div className="max-w-[1260px] mx-auto rounded-[28px] bg-[#acd084] border border-[#0e0e0e] px-6 py-16 md:py-24 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e] text-[13px] uppercase tracking-wider font-medium mb-6">
            Candy Soda Story
          </span>
          <h1 className="h2-display text-[#0e0e0e]">
            REGULAR SODAS
            <br />
            THAT ARE LIKE
            <br />
            CANDIES.
          </h1>
          <p className="mt-6 petitTexte2 text-[#0e0e0e]/85 max-w-[600px] mx-auto">
            Legend has it the best afternoon begins at the corner candy aisle—we
            just figured out how to chill it down to 3&deg;C and add crisp fizz.
          </p>
        </div>
      </section>

      {/* Narrative Block */}
      <section className="px-[var(--gutter)] py-12 md:py-20">
        <div className="max-w-[920px] mx-auto space-y-8 text-[clamp(18px,1.7vw,26px)] leading-[1.45] text-[#0e0e0e]">
          <p>
            Somewhere along the way, soda split into two boring camps: heavy
            syrup bombs packed with artificial dyes, or sad chalky &ldquo;healthy&rdquo;
            cans trying way too hard to hide fake sweeteners.
          </p>
          <p>
            We built <strong>candrynks</strong> right in the sweet spot. Every
            355ml can starts with triple-filtered sparkling water, organic cane
            sugar, real fruit juice concentrates, and the exact tart-sweet candy
            notes you actually grew up craving&mdash;Sour Apple rings, Peach Rings,
            boardwalk Cotton Candy, and Blue Raspberry sour belts.
          </p>
        </div>

        {/* 4 Benefit Cards */}
        <div className="max-w-[1260px] mx-auto mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFIT_CARDS.map((card) => (
            <div key={card.id} className="flex flex-col">
              <div
                className="px-5 py-3.5 rounded-[0.75em] text-center text-white text-[14px] uppercase tracking-wide"
                style={{ backgroundColor: card.color }}
              >
                {card.title}
              </div>
              <div className="bg-white rounded-[0.9em] border border-[#0e0e0e]/15 p-6 flex-1 text-center text-[15px] leading-relaxed">
                {card.copy}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Framed Full-Width Fridge Photo */}
      <section className="border-t border-b border-[#0e0e0e] overflow-hidden">
        <div className="aspect-[16/9] max-h-[620px] w-full">
          <img
            src="/assets/images/banner-fridge.jpg"
            alt="Fully stocked candrynks mini fridge"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Clean Color Explanation + CTA */}
      <section className="px-[var(--gutter)] py-20 text-center">
        <div className="max-w-[780px] mx-auto space-y-6">
          <h2 className="h1-editorial text-[#0e0e0e]">
            Big Color. Real Plants. Zero Fake Dyes.
          </h2>
          <p className="petitTexte2 text-[#0e0e0e]/80">
            Blue spirulina, black carrot, beet juice, and safflower give every
            can its bright personality—with zero Red 40, Yellow 5, or Blue 1.
            Still curious? Check out our FAQ.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <OffsetButton href="/faq" bgColor="#ffd372" textColor="#0e0e0e">
              Read the FAQ
            </OffsetButton>
            <OffsetButton href="/shop" bgColor="#f15b40">
              Shop all flavors
            </OffsetButton>
          </div>
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
