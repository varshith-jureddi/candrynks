"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Instagram, Mail, Share2 } from "lucide-react";
import { OffsetButton } from "@/components/ui/Buttons";
import { useCart } from "@/store/cartStore";

type RunnerState = "walk" | "jump" | "happy" | "sad";

const OBSTACLE_COLORS = ["#acd084", "#f6b1cf", "#88c1f8", "#ffd372"];
const OBSTACLE_ACCENTS = ["#195e1c", "#e72f63", "#2b3d73", "#f15b40"];
const POP_COLORS = ["#f15b40", "#ffd372", "#acd084", "#88c1f8", "#f6b1cf", "#e72f63"];

export function FooterGame() {
  const { openCredits } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const runnerRef = useRef<HTMLDivElement>(null);
  const obstacleRef = useRef<HTMLDivElement>(null);
  const cloudsRef = useRef<HTMLDivElement>(null);
  const startBtnRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const backLegRef = useRef<SVGGElement>(null);
  const frontLegRef = useRef<SVGGElement>(null);
  const backArmRef = useRef<SVGGElement>(null);
  const frontArmRef = useRef<SVGGElement>(null);

  const [runnerState, setRunnerState] = useState<RunnerState>("walk");
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [obstacleIdx, setObstacleIdx] = useState(0);
  const [feedbackWord, setFeedbackWord] = useState<"BOOST!" | "ARK!" | null>(null);

  const triggerFeedback = useCallback((word: "BOOST!" | "ARK!") => {
    setFeedbackWord(word);
    const el = feedbackRef.current;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!el || prefersReduced) return;

    requestAnimationFrame(() => {
      const letters = el.querySelectorAll("span");
      if (!letters.length) return;
      gsap.killTweensOf(letters);
      gsap.fromTo(
        letters,
        { scale: 0.4, autoAlpha: 0, color: (i: number) => POP_COLORS[i % POP_COLORS.length] },
        {
          scale: 1,
          autoAlpha: 1,
          color: "#0e0e0e",
          duration: 0.6,
          stagger: 0.07,
          ease: "elastic.out(2, 0.5)",
          onComplete: () => {
            gsap.to(letters, {
              autoAlpha: 0,
              scale: 0.85,
              duration: 0.3,
              delay: 0.9,
              ease: "power2.in",
            });
          },
        }
      );
    });

    if (word === "ARK!" && cloudsRef.current) {
      gsap.killTweensOf(cloudsRef.current);
      gsap
        .timeline()
        .to(cloudsRef.current, { y: "38%", duration: 1, ease: "elastic.inOut(1, 1)" })
        .to(cloudsRef.current, { y: "0%", duration: 1, delay: 1.1, ease: "elastic.inOut(1, 1)" });
    }
  }, []);

  // Pure ref physics state — zero React re-renders per frame!
  const legPhaseRef = useRef(0);
  const jumpYRef = useRef(0);
  const jumpVelRef = useRef(0);
  const jumpingRef = useRef(false);
  const scoredThisPassRef = useRef(false);
  const playingRef = useRef(false);
  const runnerStateRef = useRef<RunnerState>("walk");
  const obstacleXRef = useRef(115);
  const speedRef = useRef(0.58);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    runnerStateRef.current = runnerState;
  }, [runnerState]);

  const triggerJump = useCallback(() => {
    if (!playingRef.current) {
      setIsPlaying(true);
      playingRef.current = true;
      setScore(0);
      obstacleXRef.current = 112;
      scoredThisPassRef.current = false;
      speedRef.current = 0.62;
      if (startBtnRef.current) {
        gsap.to(startBtnRef.current, {
          y: window.innerHeight * 0.08,
          autoAlpha: 0,
          duration: 0.75,
          ease: "elastic.inOut(1.3, 1)",
        });
      }
    }

    if (jumpingRef.current) return;
    jumpingRef.current = true;
    jumpVelRef.current = 13.8; // Crisp upward impulse (parabolic gravity arc)
    setRunnerState("jump");
    runnerStateRef.current = "jump";
  }, []);

  // Butter-smooth 60fps direct-DOM animation loop (zero setState calls inside RAF)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const tick = (now: number) => {
      const dt = Math.min(34, now - lastTime);
      lastTime = now;
      const step = dt / 16.666;

      // Walking stride phase
      if (!prefersReduced) {
        legPhaseRef.current = (legPhaseRef.current + dt * 0.009) % (Math.PI * 2);
      }
      const stride = Math.sin(legPhaseRef.current);

      // Parabolic jump physics
      if (jumpingRef.current) {
        jumpYRef.current += jumpVelRef.current * step;
        jumpVelRef.current -= 0.72 * step; // gravity
        if (jumpYRef.current <= 0) {
          jumpYRef.current = 0;
          jumpVelRef.current = 0;
          jumpingRef.current = false;
          if (runnerStateRef.current !== "sad") {
            setRunnerState("walk");
            runnerStateRef.current = "walk";
          }
        }
      }

      const isJumping = jumpingRef.current;
      const isSad = runnerStateRef.current === "sad";

      // Update runner wrapper directly on GPU compositor
      if (runnerRef.current) {
        const tilt = isSad ? -10 : isJumping ? Math.max(-6, Math.min(9, jumpVelRef.current * 0.55)) : stride * 1.6;
        runnerRef.current.style.transform = `translate3d(-50%, ${-jumpYRef.current}px, 0) rotate(${tilt}deg)`;
      }

      // Articulated limbs directly via SVG transform attribute
      if (backLegRef.current) {
        backLegRef.current.setAttribute(
          "transform",
          `translate(116 168) rotate(${isJumping ? -28 : -stride * 22})`
        );
      }
      if (frontLegRef.current) {
        frontLegRef.current.setAttribute(
          "transform",
          `translate(138 168) rotate(${isJumping ? 30 : stride * 24})`
        );
      }
      if (backArmRef.current) {
        backArmRef.current.setAttribute(
          "transform",
          `translate(102 108) rotate(${isJumping ? -48 : stride * 20})`
        );
      }
      if (frontArmRef.current) {
        frontArmRef.current.setAttribute(
          "transform",
          `translate(148 106) rotate(${isJumping ? 52 : -stride * 22})`
        );
      }

      // Obstacle movement & collision checks
      if (playingRef.current) {
        let nextX = obstacleXRef.current - speedRef.current * step;

        if (nextX < 53.5 && nextX > 46.5 && jumpYRef.current < 48) {
          // Bonked the mini can
          setRunnerState("sad");
          runnerStateRef.current = "sad";
          setIsPlaying(false);
          playingRef.current = false;
          triggerFeedback("ARK!");
          if (startBtnRef.current) {
            gsap.to(startBtnRef.current, {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              delay: 0.5,
              ease: "elastic.out(1, 0.7)",
            });
          }
          setTimeout(() => {
            if (!playingRef.current && runnerStateRef.current === "sad") {
              setRunnerState("walk");
              runnerStateRef.current = "walk";
            }
          }, 1100);
          nextX = 112;
          scoredThisPassRef.current = false;
        } else if (nextX < 46.5 && !scoredThisPassRef.current) {
          scoredThisPassRef.current = true;
          triggerFeedback("BOOST!");
          setScore((prev) => {
            const next = prev + 1;
            setBestScore((b) => Math.max(b, next));
            return next;
          });
          speedRef.current = Math.min(1.25, speedRef.current + 0.045);
          setRunnerState("happy");
          runnerStateRef.current = "happy";
          setTimeout(() => {
            if (!jumpingRef.current && runnerStateRef.current === "happy") {
              setRunnerState("walk");
              runnerStateRef.current = "walk";
            }
          }, 420);
        }

        if (nextX < -10) {
          nextX = 112;
          scoredThisPassRef.current = false;
          setObstacleIdx((i) => (i + 1) % OBSTACLE_COLORS.length);
        }

        obstacleXRef.current = nextX;
        if (obstacleRef.current) {
          obstacleRef.current.style.left = `${nextX}%`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [triggerFeedback]);

  // Spacebar listener scoped to when footer is visible in viewport and not typing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || target?.isContentEditable) {
        return;
      }

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 60;
      if (isVisible || playingRef.current) {
        e.preventDefault();
        triggerJump();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [triggerJump]);

  return (
    <footer
      ref={sectionRef}
      className="relative bg-[#fef7e6] overflow-hidden pt-12 border-t border-[#0e0e0e]/10"
    >
      {/* Top-left yellow offset circular social icons */}
      <div className="relative z-20 px-[var(--gutter)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="btnRondOffset"
            style={{ "--btn-bg": "#ffd372" } as React.CSSProperties}
          >
            <Instagram className="w-5 h-5" strokeWidth={1.7} />
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Share candrynks"
            className="btnRondOffset"
            style={{ "--btn-bg": "#ffd372" } as React.CSSProperties}
          >
            <Share2 className="w-5 h-5" strokeWidth={1.7} />
          </a>
          <Link
            href="/contact"
            aria-label="Contact us"
            className="btnRondOffset"
            style={{ "--btn-bg": "#ffd372" } as React.CSSProperties}
          >
            <Mail className="w-5 h-5" strokeWidth={1.7} />
          </Link>
        </div>

        {/* Score Pill */}
        {(isPlaying || bestScore > 0) && (
          <div className="px-4 py-1.5 rounded-full bg-white border border-[#0e0e0e] text-[13px] font-medium uppercase tracking-wide flex items-center gap-3">
            <span>Score: {score}</span>
            {bestScore > 0 && (
              <span className="text-[#0e0e0e]/55">Best: {bestScore}</span>
            )}
          </div>
        )}
      </div>

      {/* Illustrated Landscape & Mini-Game Stage */}
      <div className="relative w-full h-[460px] md:h-[540px] mt-4 select-none">
        {/* Drifting halftone clouds spanning full width seamlessly (.nuage) */}
        <div
          ref={cloudsRef}
          className="nuage pointer-events-none absolute top-4 left-0 right-0 h-32 md:h-36 overflow-hidden will-change-transform"
        >
          <div
            className="flex w-[200%] h-full items-start will-change-transform"
            style={{ animation: "cloudDrift 36s linear infinite" }}
          >
            {[0, 1].map((dup) => (
              <img
                key={dup}
                src="/assets/illustrations/footer-clouds.svg"
                alt=""
                aria-hidden="true"
                className="w-1/2 h-full object-cover object-top select-none opacity-95"
              />
            ))}
          </div>
        </div>

        {/* Scrolling single-line editorial hills */}
        <div className="pointer-events-none absolute left-0 right-0 bottom-[134px] h-28 overflow-hidden">
          <div
            className="flex w-[200%] h-full will-change-transform"
            style={{
              animation: isPlaying
                ? "cloudDrift 8.5s linear infinite"
                : "cloudDrift 22s linear infinite",
            }}
          >
            {[0, 1].map((dup) => (
              <img
                key={dup}
                src="/assets/illustrations/footer-hills.svg"
                alt=""
                aria-hidden="true"
                className="w-1/2 h-full object-fill select-none"
              />
            ))}
          </div>
        </div>

        {/* Ground Horizon Line */}
        <div className="absolute left-0 right-0 bottom-[134px] h-px bg-[#0e0e0e]" />

        {/* Incoming Mini Candy Can Obstacle */}
        {isPlaying && (
          <div
            ref={obstacleRef}
            className="absolute bottom-[134px] z-10 w-10 h-16 md:w-12 md:h-20 will-change-transform"
            style={{ left: "112%", transform: "translateX(-50%)" }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 80" className="w-full h-full drop-shadow-sm">
              <rect
                x="6"
                y="10"
                width="36"
                height="66"
                rx="6"
                fill={OBSTACLE_COLORS[obstacleIdx]}
                stroke="#0e0e0e"
                strokeWidth="2"
              />
              <rect
                x="6"
                y="10"
                width="36"
                height="12"
                rx="4"
                fill={OBSTACLE_ACCENTS[obstacleIdx]}
                stroke="#0e0e0e"
                strokeWidth="2"
              />
              <rect x="10" y="6" width="28" height="6" rx="3" fill="#e5e7eb" stroke="#0e0e0e" strokeWidth="1.8" />
              <circle cx="24" cy="46" r="8" fill="#fef7e6" stroke="#0e0e0e" strokeWidth="1.5" />
            </svg>
          </div>
        )}

        {/* Walking / Jumping Candy Runner Character (60fps ref-driven!) */}
        <div
          ref={runnerRef}
          onClick={triggerJump}
          className="absolute left-1/2 bottom-[130px] z-10 w-[230px] md:w-[270px] cursor-pointer will-change-transform"
          style={{ transform: "translate3d(-50%, 0, 0)" }}
          role="button"
          tabIndex={0}
          aria-label="Jump character"
          onKeyDown={(e) => {
            if (e.key === "Enter") triggerJump();
          }}
        >
          <svg viewBox="0 0 260 280" className="w-full h-auto overflow-visible" aria-hidden="true">
            {/* Back Leg */}
            <g ref={backLegRef} transform="translate(116 168) rotate(0)">
              <path
                d="M0 0 C -18 35, -34 72, -38 96"
                stroke="#f15b40"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M-54 102 L-16 102 C-16 90 -32 82 -48 88 Z"
                fill="#2b3d73"
              />
            </g>

            {/* Front Leg */}
            <g ref={frontLegRef} transform="translate(138 168) rotate(0)">
              <path
                d="M0 0 C 28 24, 34 62, 18 96"
                stroke="#f15b40"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M2 98 L44 114 C48 102 36 86 18 88 Z"
                fill="#2b3d73"
              />
            </g>

            {/* Back Arm */}
            <g ref={backArmRef} transform="translate(102 108) rotate(0)">
              <path
                d="M0 0 C -16 32, -20 62, -16 80"
                stroke="#88c1f8"
                strokeWidth="22"
                strokeLinecap="round"
                fill="none"
              />
            </g>

            {/* Rounded Shorts / Hip */}
            <path d="M78 134 C78 176, 178 176, 178 134 Z" fill="#f15b40" />

            {/* Navy Sweater Torso */}
            <path d="M74 134 C74 74, 182 74, 182 134 Z" fill="#2b3d73" />

            {/* Front Arm */}
            <g ref={frontArmRef} transform="translate(148 106) rotate(0)">
              <path
                d="M0 0 C 18 28, 30 56, 36 74"
                stroke="#88c1f8"
                strokeWidth="22"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="38" cy="78" r="14" fill="#88c1f8" />
            </g>

            {/* Cheerful Head */}
            <g transform={`translate(120 74) rotate(${runnerState === "happy" ? -6 : 0})`}>
              <ellipse cx="0" cy="0" rx="36" ry="30" fill="#88c1f8" />
              <circle cx="-30" cy="8" r="11" fill="#88c1f8" />
              <path d="M-34 4 L-26 12 M-26 4 L-34 12" stroke="#0e0e0e" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M-6 -20 C -10 -44, 6 -44, 6 -18" fill="#88c1f8" />
              {runnerState === "sad" ? (
                <>
                  <path d="M-12 -14 L-4 -6 M-4 -14 L-12 -6" stroke="#0e0e0e" strokeWidth="3" strokeLinecap="round" />
                  <path d="M8 -16 L16 -8 M16 -16 L8 -8" stroke="#0e0e0e" strokeWidth="3" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="-8" cy="-10" r="6" fill="#fef7e6" />
                  <circle cx="-7" cy="-10" r="3" fill="#0e0e0e" />
                  <circle cx="12" cy="-12" r="6.5" fill="#fef7e6" />
                  <circle cx="13" cy="-12" r="3" fill="#0e0e0e" />
                </>
              )}
              {runnerState === "sad" ? (
                <path
                  d="M-14 14 Q4 2 22 14"
                  fill="none"
                  stroke="#f6b1cf"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M-14 6 Q4 24 24 2"
                  fill="none"
                  stroke="#f6b1cf"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              )}
              {runnerState === "happy" && (
                <text x="28" y="-26" fontSize="22" fill="#f15b40">✦</text>
              )}
            </g>
          </svg>
        </div>

        {/* Rainbow-stagger #boost / #ark feedback word */}
        <div
          ref={feedbackRef}
          id={feedbackWord === "ARK!" ? "ark" : "boost"}
          className="pointer-events-none absolute left-1/2 top-[18%] -translate-x-1/2 z-20 flex items-center gap-0.5 text-[clamp(34px,5vw,68px)] font-bold uppercase tracking-tight select-none"
          aria-live="polite"
        >
          {(feedbackWord ?? "").split("").map((ch, i) => (
            <span key={`${feedbackWord}-${i}`} className="inline-block" style={{ opacity: 0 }}>
              {ch}
            </span>
          ))}
        </div>

        {/* Center "Press Space to jump" yellow square offset button (.startGame) */}
        <div
          ref={startBtnRef}
          className="startGame btnEspace absolute left-1/2 bottom-[66px] -translate-x-1/2 z-20"
        >
          <OffsetButton
            onClick={triggerJump}
            bgColor="#ffd372"
            textColor="#0e0e0e"
            borderColor="#0e0e0e"
            shadowColor="#2b3d73"
            square
            className="text-[15px] md:text-[17px]"
          >
            Press Space to jump
          </OffsetButton>
        </div>

        {/* Legal Bar */}
        <div className="absolute left-0 right-0 bottom-0 px-[var(--gutter)] py-6 flex flex-wrap items-center justify-between gap-4 text-[13px] md:text-[14px] text-[#0e0e0e]">
          <span>2026 &copy; candrynks</span>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/terms" className="hover:underline">
              Terms of use
            </Link>
            <Link href="/refund-policy" className="hover:underline">
              Refund policy
            </Link>
            <button
              type="button"
              onClick={openCredits}
              className="hover:underline cursor-pointer"
            >
              Credits
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
