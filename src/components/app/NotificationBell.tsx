"use client";

import { Bell } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function NotificationBell({ className }: { className?: string }) {
  const [hasUnread] = useState(false);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" className={cn("relative", className)} />}
      >
        <Bell className="h-4 w-4 text-text-muted" />
        {hasUnread && <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-bear" />}
        <span className="sr-only">Notifications</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <div className="px-3 py-4 text-center">
          <Bell className="mx-auto mb-2 h-8 w-8 text-text-subtle" />
          <p className="text-sm text-text-muted">No notifications yet</p>
          <p className="text-xs text-text-subtle mt-1">Alerts and updates will appear here</p>
        </div>
        <DropdownMenuItem disabled>
          <span className="text-xs text-text-subtle">Coming soon</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
