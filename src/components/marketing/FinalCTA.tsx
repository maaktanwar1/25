"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { DotPattern } from "@/components/ui/dot-pattern";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgOpacity = useTransform(scrollYProgress, [0, 0.5], [0, 0.12]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24 md:py-32">
      <DotPattern className="opacity-20" />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.15),transparent_70%)]"
        style={{ opacity: bgOpacity }}
      />

      <div className="relative z-10 mx-auto max-w-2xl px-4 text-center md:px-6">
        <h2 className="text-display mb-4">Ready to Trade Smarter?</h2>
        <p className="text-body mx-auto mb-8 max-w-lg text-text-muted">
          Join thousands of Indian F&amp;O traders using Money Saarthi. Free to start, powerful
          enough for pros.
        </p>
        <ShimmerButton href="/signup">Start Free Today</ShimmerButton>
      </div>
    </section>
  );
}
