import React from "react";
import { RainbowHeading } from "@/components/ui/RainbowHeading";
import { ParallaxStar } from "@/components/ui/ParallaxStar";
import { FooterGame } from "@/components/layout/FooterGame";

export const metadata = {
  title: "Terms of Use — candrynks",
};

export default function TermsPage() {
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
          color="#f15b40"
          filled
          yDistance={-36}
          rotation={-30}
          delay={0.12}
        />
        <RainbowHeading
          text="Terms of Use"
          as="h1"
          triggerOnScroll={false}
          className="h2-display text-[#0e0e0e]"
        />
        <p className="text-[14px] uppercase tracking-wider text-[#0e0e0e]/60">
          Last updated: December 2026
        </p>
        <div className="space-y-4 text-[16px] leading-relaxed text-[#0e0e0e]/85">
          <p>
            Welcome to candrynks! By browsing or placing an order through this
            storefront, you agree to these terms and conditions.
          </p>
          <p>
            All pricing, promotions (including free shipping on orders of $35 or
            more and 10% off 24-pack subscriptions), and product availability are
            subject to change without prior notice.
          </p>
          <p>
            This storefront operates as a brand showcase and interactive shopping
            demo. Orders placed through the cart drawer do not process real
            payment cards.
          </p>
        </div>
      </section>
      <FooterGame />
    </div>
  );
}
