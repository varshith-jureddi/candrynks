"use client";

import React from "react";
import Link from "next/link";

interface OffsetButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  shadowColor?: string;
  className?: string;
  type?: "button" | "submit";
  square?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
}

export function OffsetButton({
  children,
  href,
  onClick,
  bgColor = "#f15b40",
  textColor = "#ffffff",
  borderColor = "#0e0e0e",
  shadowColor = "#0e0e0e",
  className = "",
  type = "button",
  square = false,
  fullWidth = false,
  disabled = false,
  ariaLabel,
}: OffsetButtonProps) {
  const style = {
    "--btn-bg": bgColor,
    "--btn-color": textColor,
    "--btn-border": borderColor,
    "--btn-shadow": shadowColor,
  } as React.CSSProperties;

  const classes = `btnOmbre ${square ? "btnEspace" : ""} ${fullWidth ? "w-full" : ""} ${
    disabled ? "opacity-50 pointer-events-none" : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} style={style} aria-label={ariaLabel} onClick={onClick}>
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      style={style}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      <span>{children}</span>
    </button>
  );
}

interface CircleButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "hero" | "slider" | "header" | "social" | "offset";
  bgColor?: string;
  className?: string;
  ariaLabel: string;
  href?: string;
  external?: boolean;
}

export function CircleButton({
  children,
  onClick,
  variant = "hero",
  bgColor,
  className = "",
  ariaLabel,
  href,
  external = false,
}: CircleButtonProps) {
  const baseClass =
    variant === "slider"
      ? "btnRond2 bounce"
      : variant === "header"
      ? "btnRond4 bounce"
      : variant === "social"
      ? "btnRond3 btnOmbre"
      : variant === "offset"
      ? "btnRondOffset"
      : "btnRond bounce";

  const style = bgColor
    ? ({ "--btn-bg": bgColor, backgroundColor: bgColor } as React.CSSProperties)
    : undefined;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClass} ${className}`}
          style={style}
          aria-label={ariaLabel}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={`${baseClass} ${className}`} style={style} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClass} ${className}`}
      style={style}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
