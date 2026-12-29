"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Instagram, Share2, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/store/cartStore";

export function NavDrawer() {
  const { isMenuOpen, closeMenu } = useCart();
  const [flavorsExpanded, setFlavorsExpanded] = useState(true);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    if (!backdrop || !panel) return;

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        backdrop.style.pointerEvents = "none";
        backdrop.style.visibility = "hidden";
      },
    });

    tl.to(backdrop, { autoAlpha: 1, duration: 0.35, ease: "power3.out" }, 0).fromTo(
      panel,
      { y: 24, scale: 0.97, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: "power4.out" },
      0.04
    );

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

    if (isMenuOpen) {
      backdrop.style.visibility = "visible";
      backdrop.style.pointerEvents = "auto";
      if (prefersReduced) {
        tl.progress(1);
      } else {
        tl.timeScale(1).play();
      }
    } else if (tl.progress() > 0) {
      if (prefersReduced) {
        tl.progress(0);
        backdrop.style.visibility = "hidden";
        backdrop.style.pointerEvents = "none";
      } else {
        tl.timeScale(1.6).reverse();
      }
    }
  }, [isMenuOpen]);

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-50 bg-[#0e0e0e]/40 backdrop-blur-[2px] flex justify-end p-3 md:p-5 pointer-events-none"
      style={{ opacity: 0, visibility: "hidden" }}
      onClick={closeMenu}
      role="dialog"
      aria-modal={isMenuOpen}
      aria-hidden={!isMenuOpen}
      aria-label="Site navigation"
    >
      <div
        ref={panelRef}
        className="menuMobile w-full max-w-[460px] h-full bg-white rounded-[20px] border border-[#0e0e0e] flex flex-col overflow-hidden"
        style={{ opacity: 0, visibility: "hidden" }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#0e0e0e]/15">
          <Link href="/" onClick={closeMenu} aria-label="candrynks home">
            <BrandMark color="#0e0e0e" className="w-32 h-auto" />
          </Link>
          <button
            type="button"
            onClick={closeMenu}
            className="btnRond4 bounce !w-11 !h-11 !bg-[#f1f1f1] !border-[#0e0e0e]/15"
            aria-label="Close navigation menu"
          >
            <X className="w-5 h-5" strokeWidth={1.7} />
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 overflow-y-auto px-6 py-2">
          <ul className="divide-y divide-[#0e0e0e]/15 text-[23px] leading-[52px]">
            <li>
              <Link
                href="/shop"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                Shop
              </Link>
            </li>
            <li className="py-1">
              <button
                type="button"
                onClick={() => setFlavorsExpanded((v) => !v)}
                className={`toSaveurs w-full flex items-center justify-between text-left hover:text-[#f15b40] transition-colors cursor-pointer leading-[48px] ${
                  flavorsExpanded ? "actif" : ""
                }`}
                aria-expanded={flavorsExpanded}
              >
                <span>Flavours</span>
                {/* Morphing + -> - SVG (hides .barrePlus per spec) */}
                <svg
                  viewBox="0 0 20 20"
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="2" y="9" width="16" height="2" rx="1" fill="currentColor" />
                  <rect
                    className="barrePlus"
                    x="9"
                    y="2"
                    width="2"
                    height="16"
                    rx="1"
                    fill="currentColor"
                  />
                </svg>
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  flavorsExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="saveurs flexSb on grid grid-cols-2 gap-3 pb-4 pt-2">
                    {PRODUCTS.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        onClick={closeMenu}
                        className="bounce2 block rounded-[14px] overflow-hidden border border-[#0e0e0e]/15"
                        style={{ backgroundColor: p.backdrop }}
                      >
                        <span className="block">
                          <span className="block aspect-[5/4] overflow-hidden">
                            <img
                              src={p.thumbnail}
                              alt={p.name}
                              className="w-full h-full object-cover object-center"
                            />
                          </span>
                          <span className="block px-2.5 py-2 bg-white text-[13px] leading-tight font-medium uppercase tracking-wide text-[#0e0e0e]">
                            {p.shortName}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>
            <li>
              <Link
                href="/subscribe"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                Subscription
              </Link>
            </li>
            <li>
              <Link
                href="/stockists"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                Stockists
              </Link>
            </li>
            <li>
              <Link
                href="/story"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                Candy Soda Story
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                FAQ
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                onClick={closeMenu}
                className="block hover:text-[#f15b40] transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Social footer with yellow offset circles */}
        <div className="px-6 py-5 border-t border-[#0e0e0e]/15 flex items-center justify-between bg-[#fef7e6]">
          <span className="text-[12px] uppercase tracking-[0.12em] font-medium text-[#0e0e0e]/70">
            @CANDRYNKS
          </span>
          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="btnRondOffset !w-11 !h-11"
              style={{ "--btn-bg": "#ffd372", "--btn-shadow": "#0e0e0e" } as React.CSSProperties}
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="btnRondOffset !w-11 !h-11 text-[11px] font-bold"
              style={{ "--btn-bg": "#ffd372", "--btn-shadow": "#0e0e0e" } as React.CSSProperties}
            >
              TT
            </a>
            <button
              type="button"
              onClick={() => {
                if (typeof navigator !== "undefined" && navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.href).catch(() => {});
                }
              }}
              aria-label="Copy link"
              className="btnRondOffset !w-11 !h-11"
              style={{ "--btn-bg": "#ffd372", "--btn-shadow": "#0e0e0e" } as React.CSSProperties}
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
