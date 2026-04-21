"use client";

import NumberFlow, { type Format } from "@number-flow/react";
import { motion, useAnimationControls } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { priceTick } from "@/lib/motion/variants";

const SIZE_CLASSES = {
  sm: { main: "text-[13px]", change: "text-[11px]" },
  md: { main: "text-[15px]", change: "text-[13px]" },
  lg: { main: "text-[20px]", change: "text-[13px]" },
  xl: { main: "text-[32px] tracking-[-0.02em]", change: "text-[15px]" },
} as const;

interface AnimatedPriceProps {
  value: number;
  change?: number;
  changePercent?: number;
  size?: "sm" | "md" | "lg" | "xl";
  currency?: "INR" | null;
  compact?: boolean;
}

export function AnimatedPrice({
  value,
  change,
  changePercent,
  size = "md",
  currency = "INR",
  compact = false,
}: AnimatedPriceProps) {
  const controls = useAnimationControls();
  const prevValueRef = useRef(value);
  const [flashDirection, setFlashDirection] = useState<"bull" | "bear" | null>(null);
  const flashTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const sizeClasses = SIZE_CLASSES[size];

  const isBull =
    change !== undefined ? change >= 0 : changePercent !== undefined ? changePercent >= 0 : null;

  useEffect(() => {
    if (prevValueRef.current !== value) {
      const dir = value > prevValueRef.current ? "bull" : "bear";
      prevValueRef.current = value;

      setFlashDirection(dir);
      controls.start("tick");

      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      flashTimeoutRef.current = setTimeout(() => setFlashDirection(null), 600);
    }
  }, [value, controls]);

  useEffect(() => {
    return () => {
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
    };
  }, []);

  const formatOptions: Format = currency
    ? {
        style: "currency",
        currency: "INR",
        ...(compact
          ? { notation: "compact", compactDisplay: "short" }
          : { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      }
    : {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        ...(compact ? { notation: "compact", compactDisplay: "short" } : {}),
      };

  const flashBg =
    flashDirection === "bull"
      ? "rgba(0,200,83,0.08)"
      : flashDirection === "bear"
        ? "rgba(255,59,48,0.08)"
        : "transparent";

  return (
    <motion.div
      variants={priceTick}
      initial="idle"
      animate={controls}
      className="inline-flex flex-col rounded-md px-1.5 py-0.5 transition-colors duration-300"
      style={{
        backgroundColor: flashBg,
        fontFamily: "var(--font-mono)",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      <NumberFlow
        value={value}
        format={formatOptions}
        locales="en-IN"
        className={sizeClasses.main}
        trend={1}
        respectMotionPreference
      />
      {(change !== undefined || changePercent !== undefined) && (
        <span
          className={`${sizeClasses.change} mt-0.5`}
          style={{
            color: isBull ? "#00C853" : "#FF3B30",
            fontFamily: "var(--font-mono)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {isBull ? "↑" : "↓"}{" "}
          {change !== undefined && (
            <NumberFlow
              value={Math.abs(change)}
              format={
                currency
                  ? { style: "currency", currency: "INR", minimumFractionDigits: 2 }
                  : { minimumFractionDigits: 2 }
              }
              locales="en-IN"
              className="inline"
              respectMotionPreference
            />
          )}
          {changePercent !== undefined && (
            <>
              {" ("}
              <NumberFlow
                value={Math.abs(changePercent)}
                format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                prefix={isBull ? "+" : "-"}
                suffix="%"
                className="inline"
                respectMotionPreference
              />
              {")"}
            </>
          )}
        </span>
      )}
    </motion.div>
  );
}
