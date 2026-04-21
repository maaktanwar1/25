"use client";

import { DisclaimerStrip } from "@/components/app/DisclaimerStrip";
import { MarketStatusPill } from "@/components/app/MarketStatusPill";
import { MobileBottomBar, MobileMenuButton } from "@/components/app/MobileNav";
import { TopBar } from "@/components/app/TopBar";
import type { Plan } from "@/types/database";

interface AppShellProps {
  email: string;
  fullName: string | null;
  plan: Plan;
  children: React.ReactNode;
}

export function AppShell({ email, fullName, plan, children }: AppShellProps) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr_auto]">
      <div>
        <TopBar email={email} fullName={fullName} plan={plan} />

        {/* Mobile: market status row + menu button in topbar */}
        <div className="flex items-center justify-between border-b border-border-default bg-surface-1/60 px-4 py-1.5 backdrop-blur-md md:hidden">
          <MarketStatusPill />
          <MobileMenuButton email={email} fullName={fullName} plan={plan} />
        </div>
      </div>

      <main className="container mx-auto max-w-[1440px] px-4 py-6 pb-20 md:px-6 md:pb-6">
        {children}
      </main>

      <div className="hidden md:block">
        <DisclaimerStrip />
      </div>

      {/* Mobile bottom bar */}
      <MobileBottomBar />
    </div>
  );
}
