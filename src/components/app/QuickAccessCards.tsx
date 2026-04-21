"use client";

import { ArrowRight, BookOpen, Calculator, Eye, Flame } from "lucide-react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";

const QUICK_ITEMS = [
  {
    title: "Margin Calculator",
    description: "Calculate SPAN + exposure margin for F&O",
    href: "/tools/margin-calculator",
    icon: Calculator,
  },
  {
    title: "OI Heatmap",
    description: "Visualize option chain open interest",
    href: "/tools/oi-heatmap",
    icon: Flame,
  },
  {
    title: "Price Action Course",
    description: "Learn candlestick patterns & price action",
    href: "/learn",
    icon: BookOpen,
  },
  {
    title: "My Watchlist",
    description: "Track your favourite F&O stocks",
    href: "/watchlist",
    icon: Eye,
  },
] as const;

export function QuickAccessCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
      {QUICK_ITEMS.map((item) => (
        <Link key={item.href} href={item.href}>
          <Card interactive glow className="h-full">
            <CardContent className="flex items-start gap-3 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft">
                <item.icon className="h-5 w-5 text-accent-gold" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-text">{item.title}</h3>
                <p className="mt-0.5 text-xs text-text-muted">{item.description}</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-text-subtle transition-transform group-hover/card:translate-x-0.5" />
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
