import React from "react";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { ParallaxStar } from "@/components/ui/ParallaxStar";
import { FooterGame } from "@/components/layout/FooterGame";

export const metadata = {
  title: "Refund Policy — candrynks",
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-[#fef7e6] min-h-screen pt-32 md:pt-40">
      <section className="c-PageContent logoNeg px-[var(--gutter)] pb-24 max-w-[820px] mx-auto space-y-6 relative">
        <ParallaxStar
          className="hidden sm:block absolute -left-16 top-0 w-9 h-9"
          color="#0e0e0e"
          yDistance={-30}
          rotation={35}
        />
        <ParallaxStar
          className="hidden sm:block absolute -right-12 top-6 w-7 h-7"
          color="#88c1f8"
          filled
          yDistance={-36}
          rotation={-30}
          delay={0.12}
        />
        <RainbowHeading
          text="Refund Policy"
          as="h1"
          triggerOnScroll={false}
          className="h2-display text-[#0e0e0e]"
        />
        <p className="text-[14px] uppercase tracking-wider text-[#0e0e0e]/60">
          Happiness guarantee
        </p>
        <div className="space-y-4 text-[16px] leading-relaxed text-[#0e0e0e]/85">
          <p>
            Because candrynks is a perishable beverage, we can&rsquo;t accept
            physical returns of opened cases&mdash;but if a can arrives dented,
            leaking, or just not what you ordered, send us a photo within 14 days
            of delivery and we&rsquo;ll replace or refund it immediately.
          </p>
          <p>
            Subscriptions can be skipped, paused, swapped, or canceled at any
            time before your next billing date with zero cancellation fees.
          </p>
        </div>
      </section>
      <FooterGame />
    </div>
  );
}
