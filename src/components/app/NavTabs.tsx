"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Scanners", href: "/scanners" },
  { label: "Tools", href: "/tools" },
  { label: "Learn", href: "/learn" },
  { label: "Watchlist", href: "/watchlist" },
] as const;

export function NavTabs({ className }: { className?: string }) {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  return (
    <nav className={cn("flex items-center gap-1", className)}>
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative px-3 py-2 text-sm font-medium transition-colors hover:-translate-y-px",
              active ? "text-text" : "text-text-muted hover:text-text",
            )}
          >
            {item.label}
            {active && (
              <motion.span
                layoutId="active-nav-indicator"
                className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-accent-gold"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

export { NAV_ITEMS };
