import React from "react";
import { Hero3DStage } from "@/components/home/Hero3DStage";
import { BenefitWheel } from "@/components/home/BenefitWheel";
import { LifestyleDuo } from "@/components/home/LifestyleDuo";
import { FlavorsWord } from "@/components/home/FlavorsWord";
import { ProductSlider } from "@/components/home/ProductSlider";
import { SubscribePromo } from "@/components/home/SubscribePromo";
import { InstagramBand } from "@/components/home/InstagramBand";
import { FooterGame } from "@/components/layout/FooterGame";

export default function HomePage() {
  return (
    <div className="bg-[#fef7e6]">
      <Hero3DStage />
      <BenefitWheel />
      <LifestyleDuo />
      <FlavorsWord />
      <ProductSlider />
      <SubscribePromo />
      <InstagramBand />
      <FooterGame />
    </div>
  );
}
