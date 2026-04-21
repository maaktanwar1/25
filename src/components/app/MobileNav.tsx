"use client";

import {
  BookOpen,
  LayoutDashboard,
  List,
  LogOut,
  Menu,
  Radar,
  Settings,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { MarketStatusPill } from "@/components/app/MarketStatusPill";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types/database";

interface MobileNavProps {
  email: string;
  fullName: string | null;
  plan: Plan;
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Scanners", href: "/scanners", icon: Radar },
  { label: "Tools", href: "/tools", icon: Wrench },
  { label: "Learn", href: "/learn", icon: BookOpen },
  { label: "Watchlist", href: "/watchlist", icon: List },
] as const;

const PLAN_BADGE: Record<Plan, string> = {
  free: "bg-surface-3 text-text-muted",
  pro: "bg-accent-soft text-accent-gold",
  premium: "bg-accent-soft text-accent-gold",
};

export function MobileMenuButton({ email, fullName, plan }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  function isActive(href: string): boolean {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
        <Menu className="h-5 w-5 text-text-muted" />
        <span className="sr-only">Menu</span>
      </SheetTrigger>
      <SheetContent side="right" className="w-72 bg-surface-1 p-0">
        <SheetHeader className="border-b border-border-default px-4 py-4">
          <SheetTitle className="text-left text-sm font-medium text-text">
            {fullName ?? email.split("@")[0]}
          </SheetTitle>
          <p className="truncate text-xs text-text-muted">{email}</p>
          <span
            className={cn(
              "mt-1 inline-block w-fit rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              PLAN_BADGE[plan],
            )}
          >
            {plan}
          </span>
        </SheetHeader>

        <div className="px-2 py-2">
          <MarketStatusPill className="mx-2 mb-2" />
        </div>

        <nav className="flex flex-col gap-0.5 px-2">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-accent-soft text-accent-gold"
                    : "text-text-muted hover:bg-surface-2 hover:text-text",
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Separator className="my-2" />

        <div className="flex flex-col gap-0.5 px-2">
          <Link
            href="/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-text-muted hover:bg-surface-2 hover:text-text"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-bear hover:bg-bear-soft"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function MobileBottomBar() {
  const pathname = usePathname();

  function isActive(href: string): boolean {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex h-14 items-center justify-around border-t border-border-default bg-surface-1/95 backdrop-blur-lg md:hidden">
      {NAV_ITEMS.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-medium transition-colors",
              active ? "text-accent-gold" : "text-text-subtle",
            )}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
            {active && (
              <span className="absolute -top-px left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-accent-gold" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
