"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ChevronDown, Menu, ShoppingCart, User, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { OffsetButton } from "@/components/ui/Buttons";
import { PRODUCTS } from "@/data/products";
import { useCart } from "@/store/cartStore";

type MegaMenuType = "shop" | "learn" | null;

const LEARN_ITEMS = [
  {
    href: "/stockists",
    label: "Points of sale",
    subtitle: "Find a chilled fridge near you",
    bg: "#ffd372",
    image: "/assets/images/banner-fridge.jpg",
  },
  {
    href: "/story",
    label: "Candy Soda Story",
    subtitle: "Real fruit, crisp bubbles",
    bg: "#acd084",
    image: "/assets/images/duo-left.jpg",
  },
  {
    href: "/faq",
    label: "FAQ",
    subtitle: "Sugar, caffeine & shipping",
    bg: "#f6b1cf",
    image: "/assets/images/duo-right.jpg",
  },
  {
    href: "/contact",
    label: "Contact",
    subtitle: "Say hey or stock us",
    bg: "#88c1f8",
    image: "/assets/images/ig-3.jpg",
  },
];

export function Header() {
  const pathname = usePathname();
  const {
    totalItems,
    openCart,
    toggleMenu,
    isMenuOpen,
    headerTheme,
    announcementDismissed,
  } = useCart();

  const [activeMenu, setActiveMenu] = useState<MegaMenuType>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const shopFondRef = useRef<HTMLDivElement>(null);
  const shopListRef = useRef<HTMLUListElement>(null);
  const learnFondRef = useRef<HTMLDivElement>(null);
  const learnListRef = useRef<HTMLUListElement>(null);
  const tlShopRef = useRef<gsap.core.Timeline | null>(null);
  const tlLearnRef = useRef<gsap.core.Timeline | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollRef = useRef(0);
  const logoHiddenRef = useRef(false);

  const isHome = pathname === "/";
  const panneauOn = activeMenu !== null;
  const logoColor =
    isHome && headerTheme === "light" && !isMenuOpen && !panneauOn
      ? "#ffffff"
      : "#0e0e0e";

  // Toggle .panneauOn on body so nav pills tint to #f1f1f1 per spec
  useEffect(() => {
    document.body.classList.toggle("panneauOn", panneauOn);
    return () => {
      document.body.classList.remove("panneauOn");
    };
  }, [panneauOn]);

  // Close mega-menu on route change
  useEffect(() => {
    setActiveMenu(null);
  }, [pathname]);

  // Build Shop & Learn GSAP timelines
  useEffect(() => {
    const overlay = overlayRef.current;
    const shopFond = shopFondRef.current;
    const shopItems = shopListRef.current?.querySelectorAll("li");
    const learnFond = learnFondRef.current;
    const learnItems = learnListRef.current?.querySelectorAll("li");

    if (!overlay || !shopFond || !learnFond) return;

    const tlShop = gsap.timeline({ paused: true });
    tlShop
      .to(overlay, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(shopFond, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0);
    if (shopItems?.length) {
      tlShop.fromTo(
        shopItems,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.07, ease: "power4.out" },
        0.35
      );
    }

    const tlLearn = gsap.timeline({ paused: true });
    tlLearn
      .to(overlay, { autoAlpha: 0.9, duration: 0.8, ease: "power4.inOut" }, 0)
      .to(learnFond, { scaleY: 1, duration: 0.8, ease: "power4.inOut" }, 0);
    if (learnItems?.length) {
      tlLearn.fromTo(
        learnItems,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.07, ease: "power4.out" },
        0.35
      );
    }

    tlShopRef.current = tlShop;
    tlLearnRef.current = tlLearn;

    return () => {
      tlShop.kill();
      tlLearn.kill();
      tlShopRef.current = null;
      tlLearnRef.current = null;
    };
  }, []);

  // Drive timelines when activeMenu changes (reverse at 2× speed per spec)
  useEffect(() => {
    const tlShop = tlShopRef.current;
    const tlLearn = tlLearnRef.current;
    const overlay = overlayRef.current;
    if (!tlShop || !tlLearn || !overlay) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (activeMenu === "shop") {
      overlay.classList.remove("bleu");
      overlay.classList.add("jaune");
      tlLearn.timeScale(2).reverse();
      if (prefersReduced) {
        tlShop.progress(1);
      } else {
        tlShop.timeScale(1).play();
      }
    } else if (activeMenu === "learn") {
      overlay.classList.remove("jaune");
      overlay.classList.add("bleu");
      tlShop.timeScale(2).reverse();
      if (prefersReduced) {
        tlLearn.progress(1);
      } else {
        tlLearn.timeScale(1).play();
      }
    } else {
      if (prefersReduced) {
        tlShop.progress(0);
        tlLearn.progress(0);
      } else {
        tlShop.timeScale(2).reverse();
        tlLearn.timeScale(2).reverse();
      }
    }
  }, [activeMenu]);

  // Scroll-direction logo hide (y: -100px, 0.3s power3.in / y: 0px, 0.3s power3.out)
  useEffect(() => {
    const logoWrap = logoWrapRef.current;
    if (!logoWrap) return;

    const onScroll = () => {
      const y = window.scrollY || 0;
      const delta = y - lastScrollRef.current;
      lastScrollRef.current = y;

      if (panneauOn || isMenuOpen) {
        if (logoHiddenRef.current) {
          logoHiddenRef.current = false;
          gsap.to(logoWrap, { y: 0, duration: 0.3, ease: "power3.out" });
        }
        return;
      }

      if (delta > 6 && y > 80 && !logoHiddenRef.current) {
        logoHiddenRef.current = true;
        gsap.to(logoWrap, { y: -100, duration: 0.3, ease: "power3.in" });
      } else if ((delta < -6 || y <= 80) && logoHiddenRef.current) {
        logoHiddenRef.current = false;
        gsap.to(logoWrap, { y: 0, duration: 0.3, ease: "power3.out" });
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [panneauOn, isMenuOpen]);

  const handleOpenMenu = (menu: MegaMenuType) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActiveMenu(menu);
  };

  const handleScheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 120);
  };

  return (
    <>
      {!isHome && (
        <div
          className="pointer-events-none fixed top-0 left-0 right-0 z-30 h-32 bg-gradient-to-b from-[#fef7e6] via-[#fef7e6]/85 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Full-viewport Mega-Menu tinted overlay (.jaune / .bleu) */}
      <div
        ref={overlayRef}
        onClick={() => setActiveMenu(null)}
        className={`overlay fixed inset-0 z-[35] ${panneauOn ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{ opacity: 0, visibility: "hidden" }}
        aria-hidden="true"
      />

      <header
        onMouseLeave={handleScheduleClose}
        className={`header fixed left-0 right-0 z-40 px-[var(--gutter)] transition-[top] duration-300 pointer-events-none ${
          announcementDismissed ? "top-5" : "top-12 md:top-14"
        }`}
      >
        <div className="innerHeader f flex items-center justify-between gap-4">
          {/* Wordmark (.gauche) — hides on scroll down */}
          <div ref={logoWrapRef} className="gauche pointer-events-auto">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="candrynks home"
            >
              <BrandMark
                color={logoColor}
                className="logo w-[clamp(112px,10.5vw,182px)] h-auto"
              />
            </Link>
          </div>

          {/* Right Controls: Pill Nav on desktop + 3 circular icon buttons */}
          <div className="pointer-events-auto flex items-center gap-2 md:gap-2.5">
            <nav className="hidden lg:flex items-center gap-2" aria-label="Primary">
              <div onMouseEnter={() => handleOpenMenu("shop")}>
                <Link
                  href="/shop"
                  onClick={() => setActiveMenu(null)}
                  className="navPill elBounce"
                  aria-expanded={activeMenu === "shop"}
                >
                  Shop
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeMenu === "shop" ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                </Link>
              </div>
              <div onMouseEnter={() => handleOpenMenu("learn")}>
                <Link
                  href="/story"
                  onClick={() => setActiveMenu(null)}
                  className="navPill elBounce"
                  aria-expanded={activeMenu === "learn"}
                >
                  Learn
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeMenu === "learn" ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.8}
                  />
                </Link>
              </div>
              <Link
                href="/subscribe"
                onMouseEnter={() => setActiveMenu(null)}
                className="navPill elBounce"
              >
                Subscription
              </Link>
            </nav>

            <Link
              href="/account"
              onMouseEnter={() => setActiveMenu(null)}
              className="btnRond4 bounce elBounce"
              aria-label="Account"
            >
              <User className="w-5 h-5" strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              onClick={openCart}
              onMouseEnter={() => setActiveMenu(null)}
              className="btnRond4 bounce elBounce"
              aria-label={`Open cart (${totalItems} items)`}
            >
              <ShoppingCart className="w-5 h-5" strokeWidth={1.6} />
              {totalItems > 0 && (
                <span className="pastille absolute -top-0.5 -right-0.5 min-w-[20px] h-[20px] px-1 rounded-full bg-[#f15b40] border border-[#0e0e0e] text-white text-[11px] font-medium leading-none flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={toggleMenu}
              onMouseEnter={() => setActiveMenu(null)}
              className="btn openMenu btnRond4 bounce elBounce relative overflow-hidden"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
            >
              <span
                className="innerIcon innerIcon1 absolute inset-0 flex items-center justify-center"
                style={{ transform: isMenuOpen ? "translateY(-100%)" : "translateY(0%)" }}
              >
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              </span>
              <span
                className="innerIcon innerIcon2 absolute inset-0 flex items-center justify-center"
                style={{ transform: isMenuOpen ? "translateY(0%)" : "translateY(100%)" }}
              >
                <X className="w-5 h-5" strokeWidth={1.7} />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Shop Mega-Menu (.sousMenu) */}
        <div
          onMouseEnter={() => handleOpenMenu("shop")}
          onMouseLeave={handleScheduleClose}
          className={`sousMenu hidden lg:block absolute left-[var(--gutter)] right-[var(--gutter)] top-full mt-3 rounded-[25px] overflow-hidden ${
            activeMenu === "shop" ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={activeMenu !== "shop"}
        >
          <div
            ref={shopFondRef}
            className="fondM absolute inset-0 rounded-[25px] border border-[#0e0e0e]"
          />
          <div
            className={`relative z-10 p-6 transition-opacity duration-200 ${
              activeMenu === "shop" ? "opacity-100" : "opacity-0"
            }`}
          >
            <ul ref={shopListRef} className="itemsBoutique grid grid-cols-5 gap-4">
              {PRODUCTS.map((product) => (
                <li key={product.slug} style={{ opacity: 0, visibility: "hidden" }}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={() => setActiveMenu(null)}
                    className="bounce2 block group rounded-[18px] overflow-hidden border border-[#0e0e0e]/15"
                    style={{ backgroundColor: product.backdrop }}
                  >
                    <span className="block">
                      <span className="block aspect-[4/3] overflow-hidden">
                        <img
                          src={product.thumbnail}
                          alt={product.name}
                          className="w-full h-full object-cover scale-110 transition-transform duration-500 ease-out group-hover:scale-100"
                        />
                      </span>
                      <span className="block bg-white px-3.5 py-2.5 text-[14px] font-medium uppercase tracking-tight text-[#0e0e0e]">
                        {product.shortName}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-end">
              <OffsetButton
                href="/shop"
                onClick={() => setActiveMenu(null)}
                bgColor="#f15b40"
                shadowColor="#2b3d73"
              >
                All our products
              </OffsetButton>
            </div>
          </div>
        </div>

        {/* Desktop Learn Mega-Menu (.sousMenu) */}
        <div
          onMouseEnter={() => handleOpenMenu("learn")}
          onMouseLeave={handleScheduleClose}
          className={`sousMenu hidden lg:block absolute left-[var(--gutter)] right-[var(--gutter)] top-full mt-3 rounded-[25px] overflow-hidden ${
            activeMenu === "learn" ? "pointer-events-auto" : "pointer-events-none"
          }`}
          aria-hidden={activeMenu !== "learn"}
        >
          <div
            ref={learnFondRef}
            className="fondM absolute inset-0 rounded-[25px] border border-[#0e0e0e]"
          />
          <div
            className={`relative z-10 p-6 transition-opacity duration-200 ${
              activeMenu === "learn" ? "opacity-100" : "opacity-0"
            }`}
          >
            <ul ref={learnListRef} className="itemsApprendre grid grid-cols-4 gap-4">
              {LEARN_ITEMS.map((item) => (
                <li key={item.href} style={{ opacity: 0, visibility: "hidden" }}>
                  <Link
                    href={item.href}
                    onClick={() => setActiveMenu(null)}
                    className="bounce2 block group rounded-[18px] overflow-hidden border border-[#0e0e0e]/15"
                    style={{ backgroundColor: item.bg }}
                  >
                    <span className="block">
                      <span className="block aspect-[16/10] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="w-full h-full object-cover scale-110 transition-transform duration-500 ease-out group-hover:scale-100"
                        />
                      </span>
                      <span className="block bg-white px-4 py-3 text-[#0e0e0e]">
                        <span className="block text-[15px] font-medium uppercase tracking-tight">
                          {item.label}
                        </span>
                        <span className="block text-[12px] text-[#0e0e0e]/65 mt-0.5">
                          {item.subtitle}
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
