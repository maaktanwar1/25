"use client";

import { Play } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { Button } from "@/components/ui/button";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { gsap, splitTextLines, useGSAP } from "@/lib/motion/gsap";

const STATS = [
  { value: 200, prefix: "", suffix: "+", label: "F&O Stocks" },
  { value: 5, prefix: "", suffix: "", label: "Live Scanners" },
  { value: 0, prefix: "₹", suffix: "", label: "To Start" },
  { value: 1, prefix: "<", suffix: "s", label: "Data Refresh" },
] as const;

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true });

  useGSAP(
    () => {
      if (!line1Ref.current) return;
      gsap.set(line1Ref.current, { autoAlpha: 1 });
      const { chars } = splitTextLines(line1Ref.current);
      gsap.from(chars, {
        y: "100%",
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        stagger: 0.025,
      });
    },
    { scope: containerRef },
  );

  return (
    <Spotlight className="flex min-h-[calc(100dvh-64px)] items-center justify-center pt-16">
      <DotPattern className="opacity-20" />

      <div ref={containerRef} className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        {/* Badge pills */}
        <motion.div
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="rounded-full border border-border-gold bg-accent-soft px-3 py-1 text-xs font-medium text-accent-gold">
            Built for Indian F&amp;O Traders
          </span>
          <span className="rounded-full border border-border-gold bg-accent-soft px-3 py-1 text-xs font-medium text-accent-gold">
            100% Free to Start
          </span>
        </motion.div>

        {/* H1 */}
        <h1 className="mb-6 text-4xl font-medium tracking-tight md:text-6xl lg:text-[72px] lg:leading-[1.05] lg:tracking-[-0.03em]">
          <span ref={line1Ref} className="block overflow-hidden" style={{ visibility: "hidden" }}>
            Your Intelligent F&amp;O
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="inline-block bg-gradient-to-r from-accent-gold via-[#F5F5F7] to-accent-gold bg-clip-text text-transparent"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.35,
              }}
            >
              Trading Companion
            </motion.span>
          </span>
        </h1>

        {/* Subheading */}
        <div className="mx-auto max-w-xl">
          <TextGenerateEffect
            words="Real-time scanners, margin calculator, options tools, and AI-powered insights — everything you need to trade Nifty & BankNifty options smarter."
            delay={0.6}
          />
        </div>

        {/* CTAs */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.8,
          }}
        >
          <ShimmerButton href="/signup">Start Trading Smarter</ShimmerButton>
          <Button variant="ghost-gold" size="xl">
            <Play className="size-4" />
            Explore Demo
          </Button>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          ref={statsRef}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12"
          initial={{ opacity: 0, y: 24 }}
          animate={statsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-data-xl text-accent-gold">
                {stat.prefix}
                <AnimatedNumber value={statsInView ? stat.value : 0} decimals={0} />
                {stat.suffix}
              </div>
              <div className="text-micro mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </Spotlight>
  );
}
