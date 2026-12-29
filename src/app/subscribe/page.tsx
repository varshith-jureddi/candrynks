import React from "react";
import { ProductSlider } from "@/components/home/ProductSlider";
import { FooterGame } from "@/components/layout/FooterGame";
import { OffsetButton } from "@/components/ui/Buttons";

export const metadata = {
  title: "Subscription — candrynks",
  description:
    "Sign up for automatic candrynks delivery and save 10% on every 24-pack. Pause, swap flavors, or cancel anytime.",
};

const STEPS = [
  {
    num: "1",
    title: "Choose your flavor",
    copy: "Pick Sour Apple, Peach Ring, Cotton Candy, Blue Raspberry, or mix it up with the Candy Box.",
    bg: "#acd084",
    accent: "#195e1c",
  },
  {
    num: "2",
    title: "Pause or cancel anytime",
    copy: "Swap flavors, skip a month, or pause your drop in two clicks inside your account—zero awkward emails.",
    bg: "#f6b1cf",
    accent: "#e72f63",
  },
  {
    num: "3",
    title: "Save 10% forever",
    copy: "Every recurring 24-pack drops from $69.99 to $62.99 with free shipping straight to your fridge.",
    bg: "#88c1f8",
    accent: "#2b3d73",
  },
];

export default function SubscribePage() {
  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      {/* Rounded Hero */}
      <section className="px-[var(--gutter)] pb-14 md:pb-20">
        <div className="max-w-[1260px] mx-auto rounded-[28px] bg-[#ffd372] border border-[#0e0e0e] px-6 py-16 md:py-24 text-center relative overflow-hidden">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e] text-[13px] uppercase tracking-wider font-medium mb-6">
            Automatic Candy Delivery
          </span>
          <h1 className="h2-display text-[#0e0e0e]">
            NEVER RUN OUT
            <br />
            OF FIZZ.
          </h1>
          <p className="mt-6 petitTexte2 text-[#0e0e0e]/85 max-w-[520px] mx-auto">
            Sign up for automatic 24-pack delivery and save 10% on every order.
            We don&rsquo;t deliver in space yet, but who knows...
          </p>
          <div className="mt-8">
            <OffsetButton
              href="#choose-flavor"
              bgColor="#f15b40"
              shadowColor="#2b3d73"
            >
              Pick your flavor
            </OffsetButton>
          </div>
        </div>
      </section>

      {/* 3-Step Curved Arc */}
      <section className="px-[var(--gutter)] py-12 md:py-20">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`rounded-[22px] border border-[#0e0e0e] bg-white p-8 flex flex-col gap-4 ${
                i === 1 ? "md:mt-12" : i === 2 ? "md:mt-0" : "md:mt-4"
              }`}
            >
              <div
                className="w-14 h-14 rounded-full border border-[#0e0e0e] flex items-center justify-center text-[24px] font-medium text-white"
                style={{ backgroundColor: step.accent }}
              >
                {step.num}
              </div>
              <h2 className="text-[24px] uppercase font-normal leading-tight">
                {step.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#0e0e0e]/80">
                {step.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div id="choose-flavor">
        <ProductSlider
          title="Choose your flavor & subscribe!"
          ctaLabel="View all flavors"
          ctaHref="/shop"
        />
      </div>

      {/* Wide Mini-Fridge Banner */}
      <section className="border-b border-[#0e0e0e] overflow-hidden">
        <div className="aspect-[16/9] max-h-[600px] w-full overflow-hidden">
          <img
            src="/assets/images/banner-fridge.jpg"
            alt="Mini fridge fully stocked with candrynks"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <FooterGame />
    </div>
  );
}
