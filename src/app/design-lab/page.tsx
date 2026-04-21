"use client";

import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { FadeInUp } from "@/components/motion/FadeInUp";
import { InView } from "@/components/motion/InView";
import { StaggerChildren } from "@/components/motion/StaggerChildren";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { AnimatedPrice } from "@/components/ui/AnimatedPrice";
import { gsap, splitTextLines, useGSAP } from "@/lib/motion/gsap";
import { fadeInUp, scaleIn, slideInRight } from "@/lib/motion/variants";

function randomPrice(base: number) {
  const delta = (Math.random() - 0.5) * base * 0.04;
  return +(base + delta).toFixed(2);
}

export default function DesignLabPage() {
  const [price1, setPrice1] = useState(24350.75);
  const [price2, setPrice2] = useState(51234.6);
  const [price3, setPrice3] = useState(18.42);
  const [price4, setPrice4] = useState(1247500);

  const [oi, setOi] = useState(12450000);
  const [vix, setVix] = useState(14.32);
  const [pcr, setPcr] = useState(1.23);

  const gsapHeadlineRef = useRef<HTMLHeadingElement>(null);

  const randomizeAll = useCallback(() => {
    setPrice1(randomPrice(24350));
    setPrice2(randomPrice(51234));
    setPrice3(randomPrice(18.4));
    setPrice4(randomPrice(1247500));
    setOi((prev) => prev + Math.round((Math.random() - 0.5) * 500000));
    setVix((prev) => +(prev + (Math.random() - 0.5) * 2).toFixed(2));
    setPcr((prev) => +(prev + (Math.random() - 0.5) * 0.1).toFixed(2));
  }, []);

  useGSAP(
    () => {
      if (!gsapHeadlineRef.current) return;
      const { chars, revert } = splitTextLines(gsapHeadlineRef.current);
      gsap.from(chars, {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.03,
        ease: "power3.out",
        delay: 0.5,
      });
      return revert;
    },
    { scope: gsapHeadlineRef },
  );

  return (
    <div className="min-h-[300vh] px-6 py-16 max-w-4xl mx-auto">
      {/* Header */}
      <FadeIn>
        <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-4">
          Design Lab — Internal
        </p>
      </FadeIn>

      {/* GSAP Split Text Demo */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          GSAP Split Text
        </h2>
        <h1
          ref={gsapHeadlineRef}
          className="text-[56px] font-medium leading-[1.1] tracking-[-0.025em]"
          style={{ color: "#F5F5F7" }}
        >
          Money Saarthi
        </h1>
      </section>

      {/* Typography Ladder */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          Typography Scale
        </h2>
        <StaggerChildren className="space-y-4">
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              display-xl — 72px
            </span>
            <p className="text-[72px] font-medium leading-[1.05] tracking-[-0.03em]">₹24,350</p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              display — 56px
            </span>
            <p className="text-[56px] font-medium leading-[1.1] tracking-[-0.025em]">Nifty 50</p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              h1 — 40px
            </span>
            <p className="text-[40px] font-medium leading-[1.15] tracking-[-0.02em]">
              Portfolio Overview
            </p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              h2 — 28px
            </span>
            <p className="text-[28px] font-medium leading-[1.25] tracking-[-0.015em]">
              Top Gainers Today
            </p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              h3 — 20px
            </span>
            <p className="text-[20px] font-medium leading-[1.3]">Open Interest Buildup</p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              body — 15px
            </span>
            <p className="text-[15px] font-normal leading-[1.55]">
              Nifty closed at 24,350.75 today with a gain of 1.26%. Bank Nifty outperformed with
              strong buying in HDFC Bank and ICICI Bank.
            </p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              data-xl — 32px mono
            </span>
            <p
              className="text-[32px] leading-[1.1] tracking-[-0.02em]"
              style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
            >
              ₹24,350.75
            </p>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <span className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93]">
              data — 15px mono
            </span>
            <p
              className="text-[15px] leading-[1.4]"
              style={{ fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}
            >
              ₹1,247.50 &nbsp;
              <span style={{ color: "#00C853" }}>+12.30 (+1.26%)</span>
              &nbsp;
              <span style={{ color: "#FF3B30" }}>-8.75 (-0.87%)</span>
            </p>
          </motion.div>
        </StaggerChildren>
      </section>

      {/* AnimatedPrice — 4 sizes */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-2">
          AnimatedPrice
        </h2>
        <button
          type="button"
          onClick={randomizeAll}
          className="mb-6 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          style={{
            backgroundColor: "rgba(212,175,55,0.08)",
            color: "#D4AF37",
            border: "1px solid rgba(212,175,55,0.25)",
          }}
        >
          Randomize Prices
        </button>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-2">
              XL — Nifty 50
            </p>
            <AnimatedPrice
              value={price1}
              change={price1 - 24350}
              changePercent={((price1 - 24350) / 24350) * 100}
              size="xl"
            />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-2">
              LG — Bank Nifty
            </p>
            <AnimatedPrice
              value={price2}
              change={price2 - 51234}
              changePercent={((price2 - 51234) / 51234) * 100}
              size="lg"
            />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-2">
              MD — VIX (no currency)
            </p>
            <AnimatedPrice
              value={price3}
              change={price3 - 18.4}
              changePercent={((price3 - 18.4) / 18.4) * 100}
              size="md"
              currency={null}
            />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-2">
              SM — Compact (Lakh/Crore)
            </p>
            <AnimatedPrice value={price4} size="sm" compact />
          </div>
        </div>
      </section>

      {/* AnimatedNumber */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          AnimatedNumber
        </h2>
        <div className="flex gap-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-1">
              Open Interest
            </p>
            <AnimatedNumber value={oi / 100000} suffix="L" decimals={1} className="text-xl" />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-1">
              India VIX
            </p>
            <AnimatedNumber value={vix} decimals={2} className="text-xl" />
          </div>
          <div>
            <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-1">
              PCR
            </p>
            <AnimatedNumber value={pcr} decimals={2} className="text-xl" />
          </div>
        </div>
      </section>

      {/* FadeInUp Demo */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          FadeInUp
        </h2>
        <FadeInUp>
          <div
            className="rounded-xl p-6"
            style={{ backgroundColor: "#111113", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-[15px]">This card fades in and slides up on mount.</p>
          </div>
        </FadeInUp>
      </section>

      {/* StaggerChildren Demo */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          StaggerChildren
        </h2>
        <StaggerChildren className="grid grid-cols-3 gap-4">
          {["RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", "SBIN"].map((ticker) => (
            <motion.div
              key={ticker}
              variants={scaleIn}
              className="rounded-xl p-4 text-center"
              style={{ backgroundColor: "#111113", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <p className="text-sm font-medium" style={{ fontFamily: "var(--font-mono)" }}>
                {ticker}
              </p>
            </motion.div>
          ))}
        </StaggerChildren>
      </section>

      {/* InView Demo */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          InView (scroll to trigger)
        </h2>
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <InView key={i} variants={slideInRight}>
              <div
                className="rounded-xl p-6"
                style={{ backgroundColor: "#111113", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <p className="text-[15px]">
                  Card {i} — slides in from right when scrolled into view
                </p>
              </div>
            </InView>
          ))}
        </div>
      </section>

      {/* Lenis Scroll Test (spacer) */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          Lenis Smooth Scroll Test
        </h2>
        <p className="text-[15px] text-[#8E8E93] leading-[1.55]">
          Scroll up and down — the page uses Lenis for buttery smooth scrolling with lerp-based
          interpolation. If you have &quot;prefers-reduced-motion&quot; enabled in your OS settings,
          Lenis is disabled and native scroll is used.
        </p>
      </section>

      {/* Color Swatches */}
      <section className="mb-20">
        <h2 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#8E8E93] mb-6">
          Color System
        </h2>
        <InView>
          <div className="flex gap-3 flex-wrap">
            {[
              { name: "Bull", color: "#00C853", bg: "rgba(0,200,83,0.08)" },
              { name: "Bear", color: "#FF3B30", bg: "rgba(255,59,48,0.08)" },
              { name: "Accent", color: "#D4AF37", bg: "rgba(212,175,55,0.08)" },
              { name: "Surface 1", color: "#F5F5F7", bg: "#111113" },
              { name: "Surface 2", color: "#F5F5F7", bg: "#1A1A1E" },
              { name: "Surface 3", color: "#F5F5F7", bg: "#24242A" },
              { name: "Surface 4", color: "#F5F5F7", bg: "#2E2E36" },
            ].map((swatch) => (
              <div
                key={swatch.name}
                className="rounded-lg px-4 py-3 text-center text-xs font-medium min-w-[100px]"
                style={{
                  backgroundColor: swatch.bg,
                  color: swatch.color,
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                {swatch.name}
              </div>
            ))}
          </div>
        </InView>
      </section>
    </div>
  );
}
