"use client";

import NumberFlow from "@number-flow/react";

interface AnimatedNumberProps {
  value: number;
  suffix?: "L" | "Cr" | "K" | "%" | string;
  decimals?: number;
  className?: string;
}

export function AnimatedNumber({ value, suffix, decimals = 2, className }: AnimatedNumberProps) {
  return (
    <span
      className={className}
      style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
    >
      <NumberFlow
        value={value}
        format={{
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }}
        locales="en-IN"
        suffix={suffix ? ` ${suffix}` : undefined}
        respectMotionPreference
      />
    </span>
  );
}
