"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { CommandPalette } from "@/components/app/CommandPalette";
import { MarketStatusPill } from "@/components/app/MarketStatusPill";
import { NavTabs } from "@/components/app/NavTabs";
import { NotificationBell } from "@/components/app/NotificationBell";
import { TokenQuotaPill } from "@/components/app/TokenQuotaPill";
import { UserMenu } from "@/components/app/UserMenu";
import { easeOutCubic } from "@/lib/motion/easings";
import type { Plan } from "@/types/database";

interface TopBarProps {
  email: string;
  fullName: string | null;
  plan: Plan;
}

const SESSION_KEY = "ms-topbar-mounted";

export function TopBar({ email, fullName, plan }: TopBarProps) {
  const shouldAnimate = useRef(false);

  useEffect(() => {
    if (!sessionStorage.getItem(SESSION_KEY)) {
      shouldAnimate.current = true;
      sessionStorage.setItem(SESSION_KEY, "1");
    }
  }, []);

  return (
    <motion.header
      className="sticky top-0 z-40 flex h-16 items-center border-b border-border-default bg-surface-1/80 px-4 backdrop-blur-xl md:px-6"
      initial={shouldAnimate.current ? { y: -64 } : undefined}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: easeOutCubic }}
    >
      {/* Left cluster */}
      <div className="flex items-center gap-3">
        <Link href="/dashboard" className="flex items-center gap-1 text-lg font-semibold">
          <span className="text-text-muted">Money</span>
          <span className="text-accent-gold">Saarthi</span>
        </Link>
        <MarketStatusPill className="hidden lg:flex" />
      </div>

      {/* Center nav (md+) */}
      <div className="mx-auto hidden md:block">
        <NavTabs />
      </div>

      {/* Right cluster */}
      <div className="ml-auto flex items-center gap-1">
        <CommandPalette />
        <TokenQuotaPill />
        <NotificationBell className="hidden md:flex" />
        <UserMenu email={email} fullName={fullName} plan={plan} className="hidden md:flex" />
      </div>
    </motion.header>
  );
}
