"use client";

import { Lock } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Plan } from "@/types/database";

interface ScannerTab {
  label: string;
  href: string;
  locked?: boolean;
}

const TABS: ScannerTab[] = [
  { label: "Gainers", href: "/scanners/gainers" },
  { label: "Losers", href: "/scanners/losers" },
  { label: "High Volume", href: "/scanners/high-volume" },
  { label: "Swing Signals", href: "/scanners/swing-signals", locked: true },
  { label: "Sector Rotation", href: "/scanners/sector-rotation", locked: true },
];

export function ScannerTabs({ plan }: { plan: Plan }) {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      {TABS.map((tab) => {
        const isActive = pathname === tab.href;
        const isLocked = tab.locked && plan === "free";
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive ? "text-text" : "text-text-muted hover:text-text"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="scanner-tab-pill"
                className="absolute inset-0 rounded-full bg-surface-3 ring-1 ring-border"
                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {tab.label}
              {isLocked && <Lock className="h-3 w-3 text-text-subtle" />}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
