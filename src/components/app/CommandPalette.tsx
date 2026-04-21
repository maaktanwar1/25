"use client";

import {
  BarChart3,
  BookOpen,
  Calculator,
  Eye,
  Flame,
  LayoutDashboard,
  List,
  Radar,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router],
  );

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setOpen(true)}
        className="hidden gap-2 text-text-muted md:flex"
      >
        <Search className="h-4 w-4" />
        <span className="text-xs">Search...</span>
        <kbd className="pointer-events-none rounded border border-border-default bg-surface-2 px-1.5 py-0.5 text-[10px] font-medium text-text-subtle">
          ⌘K
        </kbd>
      </Button>

      <Button variant="ghost" size="icon" onClick={() => setOpen(true)} className="md:hidden">
        <Search className="h-4 w-4 text-text-muted" />
        <span className="sr-only">Search</span>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Search commands, navigate, tools..." />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>

            <CommandGroup heading="Quick Actions">
              <CommandItem onSelect={() => navigate("/dashboard")}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Go to Dashboard
              </CommandItem>
              <CommandItem onSelect={() => navigate("/tools/margin-calculator")}>
                <Calculator className="mr-2 h-4 w-4" />
                Open Margin Calculator
              </CommandItem>
              <CommandItem onSelect={() => navigate("/watchlist")}>
                <Eye className="mr-2 h-4 w-4" />
                Add to Watchlist
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Navigate">
              <CommandItem onSelect={() => navigate("/dashboard")}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
              </CommandItem>
              <CommandItem onSelect={() => navigate("/scanners")}>
                <Radar className="mr-2 h-4 w-4" />
                Scanners
              </CommandItem>
              <CommandItem onSelect={() => navigate("/tools")}>
                <Calculator className="mr-2 h-4 w-4" />
                Tools
              </CommandItem>
              <CommandItem onSelect={() => navigate("/learn")}>
                <BookOpen className="mr-2 h-4 w-4" />
                Learn
              </CommandItem>
              <CommandItem onSelect={() => navigate("/watchlist")}>
                <List className="mr-2 h-4 w-4" />
                Watchlist
              </CommandItem>
              <CommandItem onSelect={() => navigate("/settings")}>
                <BarChart3 className="mr-2 h-4 w-4" />
                Settings
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Scanners">
              <CommandItem onSelect={() => navigate("/scanners/gainers")}>
                <TrendingUp className="mr-2 h-4 w-4 text-bull" />
                Top Gainers
              </CommandItem>
              <CommandItem onSelect={() => navigate("/scanners/losers")}>
                <TrendingUp className="mr-2 h-4 w-4 rotate-180 text-bear" />
                Top Losers
              </CommandItem>
              <CommandItem onSelect={() => navigate("/scanners/high-volume")}>
                <BarChart3 className="mr-2 h-4 w-4" />
                High Volume
              </CommandItem>
              <CommandItem onSelect={() => navigate("/scanners/swing-signals")}>
                <Radar className="mr-2 h-4 w-4" />
                Swing Signals
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="Tools">
              <CommandItem onSelect={() => navigate("/tools/margin-calculator")}>
                <Calculator className="mr-2 h-4 w-4" />
                Margin Calculator
              </CommandItem>
              <CommandItem onSelect={() => navigate("/tools/oi-heatmap")}>
                <Flame className="mr-2 h-4 w-4" />
                OI Heatmap
              </CommandItem>
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading="AI">
              <CommandItem onSelect={() => navigate("/tools/market-mood")}>
                <Sparkles className="mr-2 h-4 w-4 text-accent-gold" />
                Ask Market Mood
              </CommandItem>
              <CommandItem onSelect={() => navigate("/tools/strategy-recommender")}>
                <Sparkles className="mr-2 h-4 w-4 text-accent-gold" />
                Recommend Strategy
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
