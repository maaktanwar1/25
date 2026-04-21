"use client";

import { motion } from "motion/react";
import { GainersLosersCards } from "@/components/app/GainersLosersCard";
import { IndexTiles } from "@/components/app/IndexTile";
import { MarketMoodCard } from "@/components/app/MarketMoodCard";
import { MarketSnapshotCard } from "@/components/app/MarketSnapshotCard";
import { QuickAccessCards } from "@/components/app/QuickAccessCards";
import { SectorPerformance } from "@/components/app/SectorPerformance";
import { WelcomeStrip } from "@/components/app/WelcomeStrip";
import { WidgetBoundary } from "@/components/app/WidgetBoundary";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";
import { easeOutCubic } from "@/lib/motion/easings";
import type { Plan } from "@/types/database";

interface DashboardContentProps {
  email: string;
  fullName: string | null;
  plan: Plan;
  userId: string;
}

export function DashboardContent({ email, fullName, plan }: DashboardContentProps) {
  const shouldAnimate = useEntranceAnimation();
  const firstName = fullName?.split(" ")[0] ?? email.split("@")[0] ?? "Trader";

  return (
    <div className="space-y-6">
      {/* ROW 1: Welcome strip */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <WelcomeStrip firstName={firstName} />
      </motion.div>

      {/* ROW 2: Index tiles */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0.2 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <WidgetBoundary name="Index Tiles">
          <IndexTiles />
        </WidgetBoundary>
      </motion.div>

      {/* ROW 3: Market Snapshot + Market Mood */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0.4 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <WidgetBoundary name="Market Snapshot">
              <MarketSnapshotCard />
            </WidgetBoundary>
          </div>
          <div>
            <WidgetBoundary name="Market Mood">
              <MarketMoodCard plan={plan} />
            </WidgetBoundary>
          </div>
        </div>
      </motion.div>

      {/* ROW 4: Top Gainers + Top Losers */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0.6 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <WidgetBoundary name="Gainers & Losers">
          <GainersLosersCards />
        </WidgetBoundary>
      </motion.div>

      {/* ROW 5: Sector Performance */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0.8 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <WidgetBoundary name="Sector Performance">
          <SectorPerformance />
        </WidgetBoundary>
      </motion.div>

      {/* ROW 6: Quick Access */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 24 } : undefined}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: shouldAnimate ? 0.9 : 0, duration: 0.5, ease: easeOutCubic }}
      >
        <WidgetBoundary name="Quick Access">
          <QuickAccessCards />
        </WidgetBoundary>
      </motion.div>
    </div>
  );
}
