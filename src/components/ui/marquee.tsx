"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  pauseOnHover?: boolean;
  reverse?: boolean;
}

export function Marquee({
  children,
  className,
  duration = 40,
  pauseOnHover = false,
  reverse = false,
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        pauseOnHover && "[&:hover>div]:![animation-play-state:paused]",
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 gap-8",
          reverse ? "animate-marquee [animation-direction:reverse]" : "animate-marquee",
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {children}
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "flex shrink-0 gap-8",
          reverse ? "animate-marquee [animation-direction:reverse]" : "animate-marquee",
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {children}
      </div>
    </div>
  );
}
