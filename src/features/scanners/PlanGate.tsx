"use client";

import { Lock } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { easeOutCubic } from "@/lib/motion/easings";

interface PlanGateProps {
  feature: string;
}

export function PlanGate({ feature }: PlanGateProps) {
  return (
    <div className="relative min-h-[400px] overflow-hidden rounded-xl">
      {/* Blurred placeholder rows */}
      <div className="pointer-events-none select-none blur-sm">
        <div className="space-y-1 px-4 py-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={`gate-${
                // biome-ignore lint/suspicious/noArrayIndexKey: placeholder
                i
              }`}
              className="flex items-center gap-4 rounded py-3"
            >
              <div className="h-4 w-8 rounded bg-surface-3" />
              <div className="h-4 w-24 rounded bg-surface-3" />
              <div className="h-4 w-16 rounded bg-surface-3" />
              <div className="h-4 w-20 rounded bg-surface-3" />
              <div className="h-4 w-14 rounded bg-surface-3" />
              <div className="h-4 w-16 rounded bg-surface-3" />
            </div>
          ))}
        </div>
      </div>

      {/* Overlay CTA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: easeOutCubic }}
        className="absolute inset-0 flex items-center justify-center bg-bg/60 backdrop-blur-sm"
      >
        <Card className="max-w-sm border-border-gold">
          <CardContent className="flex flex-col items-center gap-4 pt-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft">
              <Lock className="h-5 w-5 text-accent-gold" />
            </div>
            <div>
              <h3 className="text-h3 text-text">Unlock {feature}</h3>
              <p className="text-caption mt-1">
                Upgrade to Pro for advanced signals, sector rotation analytics, and more.
              </p>
            </div>
            <Link href="/pricing">
              <Button variant="gold" size="sm">
                Upgrade to Pro
              </Button>
            </Link>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
