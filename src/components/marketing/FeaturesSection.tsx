"use client";

import { Calculator, Flame, GraduationCap, Radar, Shield, Sparkles } from "lucide-react";
import { InView } from "@/components/motion/InView";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

const FEATURES = [
  {
    icon: <Radar className="size-6 text-accent-gold" />,
    title: "Live Scanners",
    description:
      "5 real-time scanners — gainers, losers, high volume, swing signals, sector rotation. Auto-refresh every 30s.",
  },
  {
    icon: <Calculator className="size-6 text-accent-gold" />,
    title: "Margin Calculator",
    description:
      "Instant SPAN + exposure margin for futures and options. All 200+ F&O stocks, accurate lot sizes.",
  },
  {
    icon: <GraduationCap className="size-6 text-accent-gold" />,
    title: "Trading Courses",
    description:
      "Price Action, Options Strategies, Smart Money Concepts — structured with real Nifty/BankNifty examples.",
  },
  {
    icon: <Sparkles className="size-6 text-accent-gold" />,
    title: "AI Market Mood",
    description:
      "PCR + VIX + FII + Breadth → single Bullish/Neutral/Bearish score. Powered by Claude.",
    featured: true,
  },
  {
    icon: <Flame className="size-6 text-accent-gold" />,
    title: "OI Heatmap",
    description:
      "Option chain OI visualization. Find support, resistance, max pain. See where the money is.",
  },
  {
    icon: <Shield className="size-6 text-accent-gold" />,
    title: "Risk-First",
    description:
      "Position sizing, max loss calc, breakeven on every tool. Built for capital preservation.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <InView className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-display">Everything You Need. Nothing You Don&apos;t.</h2>
          <p className="text-body mt-4 text-text-muted">
            Built specifically for Indian retail F&amp;O traders. No bloat, no complexity — just the
            tools that matter.
          </p>
        </InView>

        <InView>
          <BentoGrid>
            {FEATURES.map((feature) => (
              <BentoGridItem
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                className={feature.featured ? "md:col-span-2" : ""}
              />
            ))}
          </BentoGrid>
        </InView>
      </div>
    </section>
  );
}
