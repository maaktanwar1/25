"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { InView } from "@/components/motion/InView";
import { buttonVariants } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  href: string;
  featured?: boolean;
}

const TIERS: PricingTier[] = [
  {
    name: "Free",
    price: "₹0",
    period: "forever",
    features: [
      "50 tokens/day",
      "3 scanners",
      "Dashboard",
      "Watchlist (5 stocks)",
      "1 course (Price Action)",
    ],
    cta: "Get Started",
    href: "/signup",
  },
  {
    name: "Pro",
    price: "₹499",
    period: "/ month",
    features: [
      "500 tokens/day",
      "All 5 scanners",
      "Dashboard",
      "Watchlist (30 stocks)",
      "All courses",
      "AI Market Mood",
      "Strategy Builder",
      "OI Heatmap",
    ],
    cta: "Subscribe",
    href: "/signup?plan=pro",
    featured: true,
  },
  {
    name: "Premium",
    price: "₹999",
    period: "/ month",
    features: [
      "2000 tokens/day",
      "All 5 scanners",
      "Unlimited watchlist",
      "All courses",
      "AI Strategy Recommender",
      "AI Scanner Intelligence",
      "Priority Support",
      "API Access",
    ],
    cta: "Subscribe",
    href: "/signup?plan=premium",
  },
];

function PricingCard({ tier }: { tier: PricingTier }) {
  return (
    <motion.div
      className={cn(
        "relative flex flex-col rounded-2xl border bg-surface-1 p-6",
        tier.featured
          ? "scale-[1.02] border-border-gold shadow-[0_0_24px_rgba(212,175,55,0.15)] animate-breathe"
          : "border-border-default",
      )}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: tier.featured ? 1.02 : 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      {/* Popular ribbon */}
      {tier.featured && (
        <div className="absolute -top-3 right-4 rounded-full bg-accent-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-text-inverse">
          MOST POPULAR
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-h3 text-text">{tier.name}</h3>
        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-data-xl text-text">{tier.price}</span>
          <span className="text-caption">{tier.period}</span>
        </div>
      </div>

      {/* Features */}
      <ul className="mb-8 flex-1 space-y-3">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-bull" />
            <span className="text-text-muted">{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      {tier.featured ? (
        <ShimmerButton href={tier.href} className="w-full justify-center">
          {tier.cta}
        </ShimmerButton>
      ) : (
        <Link
          href={tier.href}
          className={cn(
            buttonVariants({
              variant: tier.name === "Premium" ? "gold" : "ghost",
              size: "xl",
            }),
            "w-full justify-center",
          )}
        >
          {tier.cta}
        </Link>
      )}
    </motion.div>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <InView className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="text-display">Simple, Fair Pricing</h2>
          <p className="text-body mt-4 text-text-muted">
            Start free. Upgrade when you&apos;re ready. No hidden fees.
          </p>
        </InView>

        <div className="grid gap-6 md:grid-cols-3">
          {TIERS.map((tier) => (
            <PricingCard key={tier.name} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}
