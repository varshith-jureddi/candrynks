"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { FREE_SHIPPING_THRESHOLD, getProductBySlug } from "@/data/products";
import { useCart } from "@/store/cartStore";
import { OffsetButton } from "@/components/ui/Buttons";

export function CartDrawer() {
  const {
    items,
    subtotal,
    totalItems,
    isCartOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
  } = useCart();

  const [checkoutDone, setCheckoutDone] = useState(false);

  const backdropRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const fondRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const overlay = overlayRef.current;
    const fond = fondRef.current;
    const inner = innerRef.current;
    if (!backdrop || !overlay || !fond || !inner) return;

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        backdrop.classList.remove("on");
        backdrop.style.pointerEvents = "none";
        overlay.style.visibility = "hidden";
      },
    });

    tl.to(overlay, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(fond, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(inner, { autoAlpha: 1, duration: 0.5, ease: "power4.inOut" }, "-=0.2");

    tlRef.current = tl;
    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, []);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const tl = tlRef.current;
    if (!backdrop || !tl) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isCartOpen) {
      backdrop.classList.add("on");
      backdrop.style.pointerEvents = "auto";
      if (prefersReduced) {
        tl.progress(1);
      } else {
        tl.timeScale(1).play();
      }
    } else if (tl.progress() > 0) {
      if (prefersReduced) {
        tl.progress(0);
        backdrop.classList.remove("on");
        backdrop.style.pointerEvents = "none";
      } else {
        tl.timeScale(1.5).reverse();
      }
    }
  }, [isCartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckout = () => {
    setCheckoutDone(true);
    setTimeout(() => {
      clearCart();
    }, 300);
  };

  const handleClose = () => {
    setCheckoutDone(false);
    closeCart();
  };

  return (
    <div
      ref={backdropRef}
      className="fondTransparent fixed inset-0 z-[60] pointer-events-none"
      onClick={handleClose}
      role="dialog"
      aria-modal={isCartOpen}
      aria-hidden={!isCartOpen}
      aria-label="Shopping cart"
    >
      {/* Signature pink overlay (.overlay.rose #f6b1cf) */}
      <div
        ref={overlayRef}
        className="overlay rose fixed inset-0"
        style={{ opacity: 0, visibility: "hidden" }}
      />

      {/* Top-right cart panel (.oCart) */}
      <div
        className="oCart r no-scrollbar fixed top-[5px] right-[5px] z-[61] w-[calc(100vw-10px)] md:w-[34.25vw] md:min-w-[492px] h-[calc(100vh-10px)] rounded-[25px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        <div
          ref={fondRef}
          className="fondC absolute inset-0 rounded-[25px] border border-[#0e0e0e]"
        />

        <div
          ref={innerRef}
          className="innerCart relative z-10 h-full flex flex-col"
          style={{ opacity: 0, visibility: "hidden" }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#0e0e0e]">
            <h2 className="text-[20px] uppercase tracking-tight font-medium">
              Your Fridge ({totalItems})
            </h2>
            <button
              type="button"
              onClick={handleClose}
              className="closeCartCredits btnRond4 bounce !w-10 !h-10 !bg-[#f1f1f1] !border-[#0e0e0e]/15"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" strokeWidth={1.7} />
            </button>
          </div>

          {/* Free shipping progress */}
          {!checkoutDone && (
            <div className="px-6 py-3.5 bg-[#fef7e6] border-b border-[#0e0e0e]/15">
              <p className="text-[13px] font-medium uppercase tracking-wide text-center mb-2">
                {remaining <= 0
                  ? "Unlocked! Free shipping on your order"
                  : `Add $${remaining.toFixed(2)} more for free shipping`}
              </p>
              <div className="w-full h-2.5 bg-white border border-[#0e0e0e] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#195e1c] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5">
            {checkoutDone ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#acd084] border border-[#0e0e0e] flex items-center justify-center">
                  <Check className="w-8 h-8 text-[#195e1c]" strokeWidth={2.5} />
                </div>
                <h3 className="text-[28px] uppercase font-medium leading-tight">
                  Sweet order placed!
                </h3>
                <p className="text-[15px] leading-relaxed text-[#0e0e0e]/75 max-w-[300px]">
                  This is a demo storefront checkout. No card was charged—your
                  virtual candrynks stash is chilled and ready!
                </p>
                <OffsetButton
                  onClick={handleClose}
                  bgColor="#f15b40"
                  className="mt-2"
                >
                  Keep exploring
                </OffsetButton>
              </div>
            ) : items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#ffd372] border border-[#0e0e0e] flex items-center justify-center">
                  <ShoppingBag className="w-7 h-7" strokeWidth={1.6} />
                </div>
                <h3 className="text-[22px] uppercase font-medium">
                  Your cart is currently empty.
                </h3>
                <p className="text-[15px] text-[#0e0e0e]/70 max-w-[260px]">
                  Pick a candy-soda flavor or grab the Candy Box variety pack to
                  try all 4.
                </p>
                <OffsetButton
                  href="/shop"
                  onClick={handleClose}
                  bgColor="#f15b40"
                  className="mt-2"
                >
                  Shop flavors
                </OffsetButton>
              </div>
            ) : (
              <ul className="space-y-4">
                {items.map((item) => {
                  const product = getProductBySlug(item.slug);
                  if (!product) return null;
                  return (
                    <li
                      key={item.key}
                      className="flex gap-4 pb-4 border-b border-[#0e0e0e]/15"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={handleClose}
                        className="w-20 h-20 shrink-0 rounded-full border border-[#0e0e0e] overflow-hidden"
                        style={{ backgroundColor: product.backdrop }}
                      >
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={handleClose}
                            className="text-[16px] font-medium uppercase leading-tight hover:text-[#f15b40]"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${product.name}`}
                            className="text-[#0e0e0e]/45 hover:text-[#e72f63] cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[12px]">
                          <span className="px-2 py-0.5 rounded-full bg-[#fef7e6] border border-[#0e0e0e]/25 font-medium">
                            {item.pack} &times; 355ml
                          </span>
                          {item.orderType === "subscription" && (
                            <span className="px-2 py-0.5 rounded-full bg-[#acd084] border border-[#195e1c]/40 text-[#195e1c] font-medium">
                              Sub &amp; Save 10%
                            </span>
                          )}
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#0e0e0e] rounded-full overflow-hidden">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              className="w-8 h-7 flex items-center justify-center hover:bg-[#fef7e6] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-[13px] font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              className="w-8 h-7 flex items-center justify-center hover:bg-[#fef7e6] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-[16px] font-medium">
                            ${(item.unitPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Footer */}
          {!checkoutDone && items.length > 0 && (
            <div className="px-6 py-5 border-t border-[#0e0e0e] bg-[#fef7e6]">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[15px] uppercase tracking-wide">Subtotal</span>
                <span className="text-[20px] font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[12px] text-[#0e0e0e]/60 mb-4">
                {remaining <= 0
                  ? "Free shipping applied at checkout."
                  : "Shipping & taxes calculated at checkout."}
              </p>
              <OffsetButton
                onClick={handleCheckout}
                bgColor="#ffd372"
                textColor="#0e0e0e"
                borderColor="#0e0e0e"
                shadowColor="#0e0e0e"
                fullWidth
              >
                Payment &mdash; ${subtotal.toFixed(2)}
              </OffsetButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
