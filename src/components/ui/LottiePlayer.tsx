"use client";

import React, { useEffect, useRef } from "react";
import type { AnimationItem } from "lottie-web";

interface LottiePlayerProps {
  animationData?: object;
  path?: string;
  loop?: boolean;
  autoplay?: boolean;
  className?: string;
  speed?: number;
  fallback?: React.ReactNode;
}

export function LottiePlayer({
  animationData,
  path,
  loop = true,
  autoplay = true,
  className = "",
  speed = 1,
  fallback = null,
}: LottiePlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || (!animationData && !path)) return;

    let anim: AnimationItem | null = null;
    let cancelled = false;

    import("lottie-web").then((lottie) => {
      if (cancelled || !containerRef.current) return;
      anim = lottie.default.loadAnimation({
        container: containerRef.current,
        renderer: "svg",
        loop,
        autoplay,
        ...(animationData ? { animationData } : { path }),
        rendererSettings: {
          preserveAspectRatio: "xMidYMid meet",
        },
      });
      anim.setSpeed(speed);
    });

    return () => {
      cancelled = true;
      if (anim) {
        anim.destroy();
      }
    };
  }, [animationData, path, loop, autoplay, speed]);

  if (!animationData && !path) return <>{fallback}</>;

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
