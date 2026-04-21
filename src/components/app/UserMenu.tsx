"use client";

import { CreditCard, HelpCircle, Key, LogOut, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types/database";

interface UserMenuProps {
  email: string;
  fullName: string | null;
  plan: Plan;
  className?: string;
}

const PLAN_BADGE: Record<Plan, string> = {
  free: "bg-surface-3 text-text-muted",
  pro: "bg-accent-soft text-accent-gold border border-border-gold",
  premium: "bg-accent-soft text-accent-gold border border-border-gold",
};

function getInitials(name: string | null, email: string): string {
  if (name) {
    const parts = name.split(" ");
    return parts
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase();
  }
  return email[0]?.toUpperCase() ?? "U";
}

export function UserMenu({ email, fullName, plan, className }: UserMenuProps) {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className={cn("rounded-full", className)} />}
      >
        <Avatar size="sm">
          <AvatarFallback className="bg-surface-3 text-xs text-text-muted">
            {getInitials(fullName, email)}
          </AvatarFallback>
        </Avatar>
        <span className="sr-only">User menu</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-3 py-2">
          <p className="truncate text-sm font-medium text-text">
            {fullName ?? email.split("@")[0]}
          </p>
          <p className="truncate text-xs text-text-muted">{email}</p>
          <span
            className={cn(
              "mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
              PLAN_BADGE[plan],
            )}
          >
            {plan}
          </span>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/settings")}>
          <Settings className="mr-2 h-4 w-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push("/settings")}>
          <CreditCard className="mr-2 h-4 w-4" />
          Billing
        </DropdownMenuItem>
        {plan === "premium" && (
          <DropdownMenuItem onClick={() => router.push("/settings")}>
            <Key className="mr-2 h-4 w-4" />
            API Keys
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => router.push("/settings")}>
          <HelpCircle className="mr-2 h-4 w-4" />
          Help
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-bear focus:text-bear">
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
