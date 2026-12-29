"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { PRODUCTS, Product } from "@/data/products";
import { ProductThumbCard } from "@/components/ui/ProductThumbCard";

interface ProductSliderProps {
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  products?: Product[];
}

export function ProductSlider({
  title = "Recommended products",
  ctaLabel = "See all our products",
  ctaHref = "/shop",
  products = PRODUCTS,
}: ProductSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="c-productsSlider relative bg-[#fef7e6]">
      {/* Header Row */}
      <div className="px-[var(--gutter)] py-6 md:py-9 flex flex-wrap items-center justify-between gap-4">
        <Link href={ctaHref} className="elBounceNoir">
          {ctaLabel}
        </Link>
        <h3 className="text-[clamp(22px,2vw,32px)] font-normal text-[#0e0e0e] md:absolute md:left-1/2 md:-translate-x-1/2">
          {title}
        </h3>
        <div className="hidden md:block w-[180px]" aria-hidden="true" />
      </div>

      {/* Full-bleed Horizontal Swiper Track */}
      <div className="relative border-t border-b border-[#0e0e0e]">
        <Swiper
          modules={[Navigation]}
          speed={300}
          onSwiper={(s) => {
            swiperRef.current = s;
          }}
          spaceBetween={0}
          slidesPerView={1.15}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {products.map((product) => (
            <SwiperSlide key={product.slug} className="h-auto">
              <ProductThumbCard product={product} useIllustratedBg />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Floating circular prev/next arrows centered vertically so they never overlap hover CTAs */}
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous products"
          className="btnRond2 bounce absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-20"
        >
          <ArrowLeft className="w-5 h-5" strokeWidth={1.6} />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next products"
          className="btnRond2 bounce absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-20"
        >
          <ArrowRight className="w-5 h-5" strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
}
