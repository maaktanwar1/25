"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ShimmerButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
}

export function ShimmerButton({ children, className, href, onClick }: ShimmerButtonProps) {
  const classes = cn(
    "group relative inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent-gold px-5 text-base font-semibold text-text-inverse transition-all hover:bg-accent-hover active:scale-[0.98] shadow-[0_0_24px_rgba(212,175,55,0.15)]",
    className,
  );

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {inner}
    </button>
  );
}
